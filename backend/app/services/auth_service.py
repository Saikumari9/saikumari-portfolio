from datetime import datetime, timezone
from flask_jwt_extended import create_access_token
from app.extensions import db
from app.models.admin import AdminUser


def authenticate_admin(username_or_email: str, password: str) -> tuple[dict | None, str | None]:
    identifier = (username_or_email or '').strip()
    if not identifier or not password:
        return None, 'Username/email and password are required.'

    admin = AdminUser.query.filter(
        (AdminUser.username == identifier) | (AdminUser.email == identifier.lower())
    ).first()

    if not admin or not admin.is_active or not admin.check_password(password):
        return None, 'Invalid credentials.'

    admin.last_login_at = datetime.now(timezone.utc)
    db.session.commit()

    access_token = create_access_token(
        identity=str(admin.id),
        additional_claims={'role': admin.role, 'username': admin.username},
    )

    return {
        'access_token': access_token,
        'token_type': 'Bearer',
        'user': admin.to_dict(),
    }, None
