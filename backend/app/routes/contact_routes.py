import logging
from flask import Blueprint, jsonify, request
from marshmallow import ValidationError
from app.extensions import db, limiter
from app.models.contact import ContactMessage
from app.schemas.contact_schema import ContactMessageSchema
from app.services.email_service import send_contact_notification
from app.utils.validators import sanitize_text

logger = logging.getLogger(__name__)
contact_bp = Blueprint('contact', __name__, url_prefix='/api/contact')
contact_schema = ContactMessageSchema()


@contact_bp.route('', methods=['POST'])
@limiter.limit('5 per minute; 20 per hour')
def submit_contact():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = contact_schema.load(payload)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    # Honeypot spam check: silently accept bots without storing spam
    if (validated.get('website') or '').strip():
        logger.info('Spam honeypot triggered from IP %s', request.remote_addr)
        return jsonify({
            'message': 'Thank you for reaching out! Your message has been received.',
        }), 201

    entry = ContactMessage(
        full_name=sanitize_text(validated['full_name'], 120),
        email=sanitize_text(validated['email'], 160).lower(),
        subject=sanitize_text(validated['subject'], 200),
        message=sanitize_text(validated['message'], 4000),
        ip_address=(request.headers.get('X-Forwarded-For', request.remote_addr or '')).split(',')[0].strip()[:64],
        user_agent=sanitize_text(request.headers.get('User-Agent', ''), 300),
    )

    db.session.add(entry)
    db.session.commit()

    send_contact_notification(
        full_name=entry.full_name,
        sender_email=entry.email,
        subject=entry.subject,
        message=entry.message,
    )

    return jsonify({
        'message': 'Thank you for reaching out! Your message has been saved.',
        'data': entry.to_dict(),
    }), 201
