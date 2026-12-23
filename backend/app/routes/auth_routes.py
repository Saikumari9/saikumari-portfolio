from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required
from app.extensions import db, limiter
from app.models.admin import AdminUser
from app.services.auth_service import authenticate_admin

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')


@auth_bp.route('/login', methods=['POST'])
@limiter.limit('10 per minute')
def login():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    username = str(data.get('username') or data.get('email') or '').strip()
    password = str(data.get('password') or '')

    if not username or not password:
        return jsonify({'error': 'Username/email and password are required.'}), 400

    payload, error = authenticate_admin(username, password)
    if error:
        return jsonify({'error': 'Invalid credentials.'}), 401

    return jsonify(payload), 200


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    identity = get_jwt_identity()
    try:
        admin_id = int(identity)
    except (TypeError, ValueError):
        return jsonify({'error': 'Invalid token.'}), 401

    admin = db.session.get(AdminUser, admin_id)
    if not admin or not admin.is_active:
        return jsonify({'error': 'User not found.'}), 404

    return jsonify({'user': admin.to_dict()}), 200
