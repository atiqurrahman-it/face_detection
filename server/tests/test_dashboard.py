from datetime import datetime

from app.models import Criminal, CriminalStatus, Role, Station, User
from app.security import hash_password


def _make_user(db_session, username, password, role, station_id=None):
    user = User(
        name=username.title(),
        username=username,
        password_hash=hash_password(password),
        role=role,
        station_id=station_id,
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


def _make_station(db_session, division, district, thana, code):
    station = Station(name=f"{thana} Thana", division=division, district=district, thana=thana, code=code)
    db_session.add(station)
    db_session.commit()
    db_session.refresh(station)
    return station


def _make_criminal(db_session, station_id, added_by, code, created_at=None):
    criminal = Criminal(
        criminal_code=code,
        full_name="John Doe",
        gender="Male",
        crime_type="Theft",
        status=CriminalStatus.WANTED,
        station_id=station_id,
        added_by=added_by,
        created_at=created_at or datetime.utcnow(),
    )
    db_session.add(criminal)
    db_session.commit()
    db_session.refresh(criminal)
    return criminal


def _login(client, username, password):
    return client.post("/auth/login", json={"username": username, "password": password}).json()["access_token"]


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def test_super_admin_gets_dashboard_stats(client, db_session):
    root = _make_user(db_session, "root", "s3cret", Role.SUPER_ADMIN)
    token = _login(client, "root", "s3cret")

    dhaka_station = _make_station(db_session, "Dhaka", "Dhaka", "Gulshan", "DHK-01")
    ctg_station = _make_station(db_session, "Chattogram", "Chattogram", "Kotwali", "CTG-01")

    _make_criminal(db_session, dhaka_station.id, root.id, "CR-000001")
    _make_criminal(db_session, dhaka_station.id, root.id, "CR-000002")
    _make_criminal(db_session, ctg_station.id, root.id, "CR-000003")

    response = client.get("/dashboard/stats", headers=_auth(token))

    assert response.status_code == 200
    body = response.json()
    assert body["total_stations"] == 2
    assert body["total_criminals"] == 3

    by_division = {row["division"]: row for row in body["by_division"]}
    assert by_division["Dhaka"] == {"division": "Dhaka", "stations": 1, "criminals": 2}
    assert by_division["Chattogram"] == {"division": "Chattogram", "stations": 1, "criminals": 1}

    assert len(body["criminal_trend"]) == 6
    current_period = datetime.utcnow().strftime("%Y-%m")
    current_month = next(row for row in body["criminal_trend"] if row["period"] == current_period)
    assert current_month["count"] == 3


def test_division_with_no_criminals_reports_zero(client, db_session):
    root = _make_user(db_session, "root", "s3cret", Role.SUPER_ADMIN)
    token = _login(client, "root", "s3cret")

    _make_station(db_session, "Sylhet", "Sylhet", "Kotwali Model (Sylhet)", "SYL-01")

    response = client.get("/dashboard/stats", headers=_auth(token))

    assert response.status_code == 200
    by_division = {row["division"]: row for row in response.json()["by_division"]}
    assert by_division["Sylhet"] == {"division": "Sylhet", "stations": 1, "criminals": 0}


def test_non_super_admin_cannot_view_dashboard_stats(client, db_session):
    _make_user(db_session, "dhk01admin", "adminpass1", Role.ADMIN, station_id=None)
    token = _login(client, "dhk01admin", "adminpass1")

    response = client.get("/dashboard/stats", headers=_auth(token))

    assert response.status_code == 403


def _make_station_criminal(db_session, station_id, added_by, code, status, crime_type="Theft", repeat=False):
    criminal = Criminal(
        criminal_code=code,
        full_name=f"Person {code}",
        gender="Male",
        crime_type=crime_type,
        status=status,
        station_id=station_id,
        added_by=added_by,
        repeat_offender=repeat,
    )
    db_session.add(criminal)
    db_session.commit()
    db_session.refresh(criminal)
    return criminal


def test_station_user_gets_stats_scoped_to_own_station(client, db_session):
    gulshan = _make_station(db_session, "Dhaka", "Dhaka", "Gulshan", "DHK-01")
    kotwali = _make_station(db_session, "Chattogram", "Chattogram", "Kotwali", "CTG-01")
    admin = _make_user(db_session, "dhk01admin", "adminpass1", Role.ADMIN, station_id=gulshan.id)
    _make_user(db_session, "officer1", "officerpass", Role.USER, station_id=gulshan.id)
    other_admin = _make_user(db_session, "ctg01admin", "adminpass2", Role.ADMIN, station_id=kotwali.id)

    _make_station_criminal(db_session, gulshan.id, admin.id, "CR-1", CriminalStatus.WANTED, "Theft", repeat=True)
    _make_station_criminal(db_session, gulshan.id, admin.id, "CR-2", CriminalStatus.WANTED, "Robbery")
    _make_station_criminal(db_session, gulshan.id, admin.id, "CR-3", CriminalStatus.ARRESTED, "Theft")
    _make_station_criminal(db_session, kotwali.id, other_admin.id, "CR-4", CriminalStatus.WANTED, "Murder")

    token = _login(client, "officer1", "officerpass")
    response = client.get("/dashboard/station-stats", headers=_auth(token))

    assert response.status_code == 200
    body = response.json()
    assert body["station"]["code"] == "DHK-01"
    assert body["station"]["name"] == "Gulshan Thana"
    assert body["total_criminals"] == 3
    assert body["wanted"] == 2
    assert body["repeat_offenders"] == 1
    assert body["officers"] == 2

    by_status = {row["status"]: row["count"] for row in body["by_status"]}
    assert by_status["Wanted"] == 2
    assert by_status["Arrested"] == 1
    assert by_status["Convicted"] == 0
    assert len(by_status) == 6

    assert body["top_crime_types"][0] == {"crime_type": "Theft", "count": 2}

    assert len(body["criminal_trend"]) == 6
    current_period = datetime.utcnow().strftime("%Y-%m")
    current = next(row for row in body["criminal_trend"] if row["period"] == current_period)
    assert current["count"] == 3

    recent_codes = [row["criminal_code"] for row in body["recent_criminals"]]
    assert "CR-4" not in recent_codes
    assert len(recent_codes) == 3


def test_recent_criminals_are_newest_first_and_capped_at_five(client, db_session):
    station = _make_station(db_session, "Dhaka", "Dhaka", "Gulshan", "DHK-01")
    admin = _make_user(db_session, "dhk01admin", "adminpass1", Role.ADMIN, station_id=station.id)
    for i in range(7):
        _make_criminal(db_session, station.id, admin.id, f"CR-{i}", created_at=datetime(2026, 1, i + 1))

    token = _login(client, "dhk01admin", "adminpass1")
    body = client.get("/dashboard/station-stats", headers=_auth(token)).json()

    assert [row["criminal_code"] for row in body["recent_criminals"]] == ["CR-6", "CR-5", "CR-4", "CR-3", "CR-2"]


def test_super_admin_cannot_view_station_stats(client, db_session):
    _make_user(db_session, "root", "s3cret", Role.SUPER_ADMIN)
    token = _login(client, "root", "s3cret")

    response = client.get("/dashboard/station-stats", headers=_auth(token))

    assert response.status_code == 403
