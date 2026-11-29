from sqlalchemy.orm import Session

from .models import Role, User
from .security import hash_password


def create_super_admin(db: Session, username: str, password: str, name: str = "Super Admin") -> User:
    existing = db.query(User).filter(User.role == Role.SUPER_ADMIN).first()
    if existing:
        return existing

    user = User(
        name=name,
        username=username,
        password_hash=hash_password(password),
        role=Role.SUPER_ADMIN,
        station_id=None,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user



# The one and only super admin, created on backend startup (first deploy) when the
# database has no super admin yet. Once it exists it is never re-created or
# overwritten: update it via PATCH /auth/me.
# DEFAULT_SUPER_ADMIN_PASSWORD is for local development only. A deployed server
# (APP_ENV=production) must set the SUPER_ADMIN_PASSWORD secret instead.
DEFAULT_SUPER_ADMIN_USERNAME = "superadmin"
DEFAULT_SUPER_ADMIN_PASSWORD = "admin@123"
DEFAULT_SUPER_ADMIN_NAME = "Super Admin"


def seed_default_super_admin(
    db: Session,
    username: str = DEFAULT_SUPER_ADMIN_USERNAME,
    password: str = DEFAULT_SUPER_ADMIN_PASSWORD,
    name: str = DEFAULT_SUPER_ADMIN_NAME,
) -> User:
    existing = db.query(User).filter(User.role == Role.SUPER_ADMIN).first()
    if existing:
        return existing

    user = User(
        name=name,
        username=username,
        password_hash=hash_password(password),
        role=Role.SUPER_ADMIN,
        station_id=None,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def super_admin_password(env) -> str:
    password = env.get("SUPER_ADMIN_PASSWORD")
    if password:
        return password
    if env.get("APP_ENV") == "production":
        raise RuntimeError("SUPER_ADMIN_PASSWORD must be set when APP_ENV=production")
    return DEFAULT_SUPER_ADMIN_PASSWORD
