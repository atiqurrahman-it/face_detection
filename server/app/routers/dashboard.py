from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session, selectinload

from ..database import get_db
from ..deps import require_roles
from ..models import Criminal, CriminalStatus, Role, Station, User
from ..schemas import (
    CrimeTypeCountOut,
    DashboardStatsOut,
    DivisionStatOut,
    MonthlyTrendOut,
    RecentCriminalOut,
    StationDashboardStatsOut,
    StationSummaryOut,
    StatusCountOut,
)

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

TREND_MONTHS = 6
TOP_CRIME_TYPES = 5
RECENT_CRIMINALS = 5


def _last_n_month_keys(n: int) -> list[str]:
    now = datetime.utcnow()
    year, month = now.year, now.month
    keys = []
    for _ in range(n):
        keys.append(f"{year:04d}-{month:02d}")
        month -= 1
        if month == 0:
            month = 12
            year -= 1
    return list(reversed(keys))


def _criminal_trend(db: Session, station_id: int | None = None) -> list[MonthlyTrendOut]:
    month = func.strftime("%Y-%m", Criminal.created_at)
    query = db.query(month, func.count(Criminal.id))
    if station_id is not None:
        query = query.filter(Criminal.station_id == station_id)
    trend_map = dict(query.group_by(month).all())
    return [MonthlyTrendOut(period=key, count=trend_map.get(key, 0)) for key in _last_n_month_keys(TREND_MONTHS)]


@router.get("/stats", response_model=DashboardStatsOut)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles(Role.SUPER_ADMIN)),
):
    total_stations = db.query(func.count(Station.id)).scalar()
    total_criminals = db.query(func.count(Criminal.id)).scalar()

    division_rows = (
        db.query(
            Station.division,
            func.count(func.distinct(Station.id)),
            func.count(Criminal.id),
        )
        .outerjoin(Criminal, Criminal.station_id == Station.id)
        .group_by(Station.division)
        .order_by(Station.division)
        .all()
    )
    by_division = [
        DivisionStatOut(division=division, stations=stations, criminals=criminals)
        for division, stations, criminals in division_rows
    ]

    criminal_trend = _criminal_trend(db)

    return DashboardStatsOut(
        total_stations=total_stations,
        total_criminals=total_criminals,
        by_division=by_division,
        criminal_trend=criminal_trend,
    )


@router.get("/station-stats", response_model=StationDashboardStatsOut)
def get_station_dashboard_stats(
    db: Session = Depends(get_db),
    user: User = Depends(require_roles(Role.ADMIN, Role.USER)),
):
    station = db.get(Station, user.station_id) if user.station_id else None
    if station is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="You are not assigned to a station")

    in_station = Criminal.station_id == station.id

    status_counts = dict(
        db.query(Criminal.status, func.count(Criminal.id)).filter(in_station).group_by(Criminal.status).all()
    )
    by_status = [StatusCountOut(status=s.value, count=status_counts.get(s, 0)) for s in CriminalStatus]

    crime_rows = (
        db.query(Criminal.crime_type, func.count(Criminal.id))
        .filter(in_station)
        .group_by(Criminal.crime_type)
        .order_by(func.count(Criminal.id).desc(), Criminal.crime_type)
        .limit(TOP_CRIME_TYPES)
        .all()
    )

    recent = (
        db.query(Criminal)
        .options(selectinload(Criminal.photos))
        .filter(in_station)
        .order_by(Criminal.created_at.desc(), Criminal.id.desc())
        .limit(RECENT_CRIMINALS)
        .all()
    )

    return StationDashboardStatsOut(
        station=StationSummaryOut(
            id=station.id,
            name=station.name,
            code=station.code,
            division=station.division,
            district=station.district,
            thana=station.thana,
        ),
        total_criminals=sum(status_counts.values()),
        wanted=status_counts.get(CriminalStatus.WANTED, 0),
        repeat_offenders=db.query(func.count(Criminal.id))
        .filter(in_station, Criminal.repeat_offender.is_(True))
        .scalar(),
        officers=db.query(func.count(User.id))
        .filter(User.station_id == station.id, User.is_active.is_(True))
        .scalar(),
        by_status=by_status,
        top_crime_types=[CrimeTypeCountOut(crime_type=c, count=n) for c, n in crime_rows],
        criminal_trend=_criminal_trend(db, station.id),
        recent_criminals=[
            RecentCriminalOut(
                id=c.id,
                criminal_code=c.criminal_code,
                full_name=c.full_name,
                crime_type=c.crime_type,
                status=c.status.value,
                created_at=c.created_at,
                photo_url=min(c.photos, key=lambda p: p.id).url if c.photos else None,
            )
            for c in recent
        ],
    )
