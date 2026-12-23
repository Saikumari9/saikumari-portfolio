import os
from datetime import timedelta
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / '.env')

_INSECURE_PLACEHOLDERS = {
    'change-this-flask-secret-key-in-production',
    'change-this-jwt-secret-key-in-production',
    'replace-with-a-strong-random-secret-key',
    'replace-with-a-strong-random-jwt-secret-key',
    'dev-secret-change-in-production-9f8e7d6c5b4a',
    'dev-jwt-secret-change-in-production-1a2b3c4d5e',
    'changeme@2026!',
    'password',
    'admin',
}


def _normalize_db_url(raw_url: str) -> str:
    if raw_url.startswith('postgres://'):
        return raw_url.replace('postgres://', 'postgresql+psycopg://', 1)
    if raw_url.startswith('postgresql://') and '+psycopg' not in raw_url:
        return raw_url.replace('postgresql://', 'postgresql+psycopg://', 1)
    return raw_url


def _parse_cors_origins(raw: str) -> list[str]:
    origins = [origin.strip() for origin in raw.split(',') if origin.strip()]
    return [o for o in origins if o != '*']


class BaseConfig:
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(
        hours=int(os.getenv('JWT_ACCESS_TOKEN_EXPIRES_HOURS', '12'))
    )
    JWT_DECODE_ALGORITHMS = ['HS256']
    JWT_TOKEN_LOCATION = ['headers']

    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        'pool_pre_ping': True,
    }

    RATELIMIT_STORAGE_URI = os.getenv('RATELIMIT_STORAGE_URI', 'memory://')
    RATELIMIT_DEFAULT = '200 per hour'

    ADMIN_USERNAME = os.getenv('ADMIN_USERNAME', 'admin').strip()
    ADMIN_EMAIL = os.getenv('ADMIN_EMAIL', 'saikumaripilli10@gmail.com').strip().lower()

    MAIL_ENABLED = os.getenv('MAIL_ENABLED', 'false').lower() == 'true'
    MAIL_SERVER = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    MAIL_PORT = int(os.getenv('MAIL_PORT', '587'))
    MAIL_USE_TLS = os.getenv('MAIL_USE_TLS', 'true').lower() == 'true'
    MAIL_USERNAME = os.getenv('MAIL_USERNAME', '')
    MAIL_PASSWORD = os.getenv('MAIL_PASSWORD', '')
    MAIL_DEFAULT_SENDER = os.getenv('MAIL_DEFAULT_SENDER', '')
    MAIL_RECIPIENT = os.getenv('MAIL_RECIPIENT', 'saikumaripilli10@gmail.com')

    UPLOAD_FOLDER = str(BASE_DIR / os.getenv('UPLOAD_FOLDER', 'uploads'))
    MAX_CONTENT_LENGTH = int(os.getenv('MAX_CONTENT_LENGTH_MB', '5')) * 1024 * 1024
    ALLOWED_IMAGE_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp'}
    ALLOWED_IMAGE_MIMES = {'image/png', 'image/jpeg', 'image/webp'}
    ALLOWED_RESUME_EXTENSIONS = {'pdf'}
    ALLOWED_RESUME_MIMES = {'application/pdf'}

    JSON_SORT_KEYS = False
    AUTO_CREATE_TABLES = False


class DevelopmentConfig(BaseConfig):
    DEBUG = True
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-change-in-production-9f8e7d6c5b4a')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'dev-jwt-secret-change-in-production-1a2b3c4d5e')
    ADMIN_PASSWORD = os.getenv('ADMIN_PASSWORD', 'ChangeMe@2026!')
    SQLALCHEMY_DATABASE_URI = _normalize_db_url(
        os.getenv('DATABASE_URL', f"sqlite:///{BASE_DIR / 'portfolio_dev.db'}")
    )
    CORS_ORIGINS = _parse_cors_origins(
        os.getenv('CORS_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000')
    )
    AUTO_CREATE_TABLES = os.getenv('AUTO_CREATE_TABLES', 'true').lower() == 'true'


class ProductionConfig(BaseConfig):
    DEBUG = False
    TESTING = False
    SECRET_KEY = os.getenv('SECRET_KEY', '')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', '')
    ADMIN_PASSWORD = os.getenv('ADMIN_PASSWORD', '')
    SQLALCHEMY_DATABASE_URI = _normalize_db_url(os.getenv('DATABASE_URL', ''))
    CORS_ORIGINS = _parse_cors_origins(os.getenv('CORS_ORIGINS', ''))
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    AUTO_CREATE_TABLES = os.getenv('AUTO_CREATE_TABLES', 'false').lower() == 'true'


class TestingConfig(BaseConfig):
    TESTING = True
    DEBUG = True
    SECRET_KEY = 'testing-secret-key-at-least-32-bytes-long!'
    JWT_SECRET_KEY = 'testing-jwt-secret-key-at-least-32-bytes!'
    ADMIN_PASSWORD = 'TestAdminPassword#2026'
    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    CORS_ORIGINS = ['http://localhost:5173']
    RATELIMIT_ENABLED = False
    AUTO_CREATE_TABLES = True


def validate_production_config(config) -> None:
    """Fail fast in production when required secrets or DB config are missing or weak."""
    errors: list[str] = []

    secret_key = (config.get('SECRET_KEY') or '').strip()
    if len(secret_key) < 32 or secret_key.lower() in _INSECURE_PLACEHOLDERS:
        errors.append('SECRET_KEY must be set to a strong random value (at least 32 characters).')

    jwt_secret = (config.get('JWT_SECRET_KEY') or '').strip()
    if len(jwt_secret) < 32 or jwt_secret.lower() in _INSECURE_PLACEHOLDERS:
        errors.append('JWT_SECRET_KEY must be set to a strong random value (at least 32 characters).')

    if secret_key and jwt_secret and secret_key == jwt_secret:
        errors.append('JWT_SECRET_KEY must be different from SECRET_KEY.')

    db_uri = (config.get('SQLALCHEMY_DATABASE_URI') or '').strip()
    if not db_uri:
        errors.append('DATABASE_URL must be configured in production (PostgreSQL recommended).')

    cors_origins = config.get('CORS_ORIGINS') or []
    if not cors_origins:
        errors.append('CORS_ORIGINS must explicitly list at least one allowed origin in production.')

    admin_password = (config.get('ADMIN_PASSWORD') or '').strip()
    if admin_password and (
        len(admin_password) < 12 or admin_password.lower() in _INSECURE_PLACEHOLDERS
    ):
        errors.append('ADMIN_PASSWORD must be at least 12 characters and not a default placeholder.')

    if errors:
        raise RuntimeError('Invalid production configuration:\n- ' + '\n- '.join(errors))


CONFIG_MAP = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
}
