from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt, get_jwt_identity, verify_jwt_in_request
from app.extensions import db
from app.models.admin import AdminUser


def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        verify_jwt_in_request()
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({'error': 'Admin privileges required.'}), 403

        identity = get_jwt_identity()
        try:
            admin_id = int(identity)
        except (TypeError, ValueError):
            return jsonify({'error': 'Invalid authentication token.'}), 401

        admin = db.session.get(AdminUser, admin_id)
        if not admin or not admin.is_active:
            return jsonify({'error': 'Account inactive or not found.'}), 401

        return fn(*args, **kwargs)

    return wrapper


def apply_security_headers(response):
    response.headers.setdefault('X-Content-Type-Options', 'nosniff')
    response.headers.setdefault('X-Frame-Options', 'DENY')
    response.headers.setdefault('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.setdefault('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')
    return response
