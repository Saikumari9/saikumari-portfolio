from pathlib import Path
from flask import Blueprint, current_app, jsonify, send_from_directory
from sqlalchemy import text
from app.extensions import db
from app.models.experience import Experience
from app.services.portfolio_service import get_full_portfolio, get_grouped_skills

portfolio_bp = Blueprint('portfolio', __name__, url_prefix='/api')

ALLOWED_SERVED_EXTS = {'png', 'jpg', 'jpeg', 'webp', 'pdf'}


@portfolio_bp.route('/health', methods=['GET'])
def health_check():
    try:
        db.session.execute(text('SELECT 1'))
        db_status = 'connected'
    except Exception:
        current_app.logger.exception('Database health check failed.')
        return jsonify({
            'status': 'degraded',
            'service': 'saikumari-portfolio-api',
            'database': 'unavailable',
        }), 503

    return jsonify({
        'status': 'ok',
        'service': 'saikumari-portfolio-api',
        'database': db_status,
    }), 200


@portfolio_bp.route('/portfolio', methods=['GET'])
def get_portfolio():
    return jsonify(get_full_portfolio()), 200


@portfolio_bp.route('/skills', methods=['GET'])
def get_skills():
    skills_list, categories = get_grouped_skills()
    return jsonify({'skills': skills_list, 'categories': categories}), 200


@portfolio_bp.route('/experience', methods=['GET'])
def get_experience():
    items = Experience.query.order_by(Experience.display_order.asc(), Experience.id.asc()).all()
    return jsonify({'experiences': [item.to_dict() for item in items]}), 200


@portfolio_bp.route('/uploads/<path:filename>', methods=['GET'])
def serve_upload(filename: str):
    # Prevent traversal, absolute paths, and non-allowlisted extensions
    if not filename or '..' in filename or '\\' in filename or filename.startswith('/'):
        return jsonify({'error': 'File not found.'}), 404

    if '.' not in filename or filename.rsplit('.', 1)[1].lower() not in ALLOWED_SERVED_EXTS:
        return jsonify({'error': 'File not found.'}), 404

    upload_dir = Path(current_app.config['UPLOAD_FOLDER']).resolve()
    target = (upload_dir / filename).resolve()
    if not target.is_relative_to(upload_dir) or not target.is_file():
        return jsonify({'error': 'File not found.'}), 404

    response = send_from_directory(str(upload_dir), target.name, as_attachment=False)
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Cache-Control'] = 'public, max-age=86400'
    return response
