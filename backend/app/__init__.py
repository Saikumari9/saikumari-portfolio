import logging
import os
from flask import Flask, jsonify
from werkzeug.exceptions import HTTPException
from app.config import CONFIG_MAP, validate_production_config
from app.extensions import cors, db, jwt, limiter, migrate
from app.routes.admin_routes import admin_bp
from app.routes.auth_routes import auth_bp
from app.routes.contact_routes import contact_bp
from app.routes.portfolio_routes import portfolio_bp
from app.routes.project_routes import project_bp
from app.services.seed_service import seed_database
from app.utils.security import apply_security_headers


def create_app(config_name: str | None = None) -> Flask:
    env = (config_name or os.getenv('FLASK_ENV', 'development')).strip().lower()
    if env not in CONFIG_MAP:
        raise ValueError(f"Unsupported FLASK_ENV '{env}'. Expected one of: {', '.join(CONFIG_MAP)}")
    config_cls = CONFIG_MAP[env]

    app = Flask(__name__)
    app.config.from_object(config_cls)

    if env == 'production':
        validate_production_config(app.config)

    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

    logging.basicConfig(
        level=logging.INFO if not app.config.get('TESTING') else logging.WARNING,
        format='%(asctime)s [%(levelname)s] %(name)s: %(message)s',
    )

    # Initialize extensions
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(
        app,
        resources={
            r'/api/*': {
                'origins': app.config['CORS_ORIGINS'],
                'methods': ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
                'allow_headers': ['Content-Type', 'Authorization'],
            }
        },
        supports_credentials=True,
    )
    limiter.init_app(app)

    # Security headers
    app.after_request(apply_security_headers)

    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(portfolio_bp)
    app.register_blueprint(project_bp)
    app.register_blueprint(contact_bp)
    app.register_blueprint(admin_bp)

    # JWT error handlers
    @jwt.unauthorized_loader
    def missing_token_callback(reason):
        return jsonify({'error': 'Authentication required.'}), 401

    @jwt.invalid_token_loader
    def invalid_token_callback(reason):
        return jsonify({'error': 'Invalid authentication token.'}), 401

    @jwt.expired_token_loader
    def expired_token_callback(jwt_header, jwt_payload):
        return jsonify({'error': 'Session expired. Please log in again.'}), 401

    # Centralized error handling
    @app.errorhandler(413)
    def file_too_large(err):
        max_mb = app.config['MAX_CONTENT_LENGTH'] // (1024 * 1024)
        return jsonify({'error': f'Uploaded file exceeds maximum allowed size ({max_mb} MB).'}), 413

    @app.errorhandler(429)
    def rate_limit_exceeded(err):
        return jsonify({'error': 'Too many requests. Please slow down and try again.'}), 429

    @app.errorhandler(HTTPException)
    def handle_http_exception(err):
        return jsonify({'error': err.description or err.name}), err.code

    @app.errorhandler(Exception)
    def handle_unexpected_error(err):
        db.session.rollback()
        app.logger.exception('Unhandled server error: %s', err)
        return jsonify({'error': 'An unexpected server error occurred.'}), 500

    # Ensure tables (dev/testing or opt-in) and idempotent seed data exist on startup
    with app.app_context():
        from app import models  # noqa: F401
        if app.config.get('AUTO_CREATE_TABLES', False):
            db.create_all()
            seed_database()

    return app
