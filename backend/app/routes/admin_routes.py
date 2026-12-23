import os
import uuid
from pathlib import Path
from flask import Blueprint, current_app, jsonify, request
from marshmallow import ValidationError
from sqlalchemy.exc import IntegrityError
from app.extensions import db
from app.models.contact import ContactMessage
from app.models.experience import Experience
from app.models.profile import PortfolioProfile
from app.models.project import Project
from app.models.skill import Skill
from app.schemas.experience_schema import ExperienceSchema, SkillSchema
from app.schemas.profile_schema import ProfileUpdateSchema
from app.schemas.project_schema import ProjectSchema
from app.services.portfolio_service import get_dashboard_overview
from app.utils.security import admin_required
from app.utils.validators import slugify, validate_uploaded_media

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

project_schema = ProjectSchema()
skill_schema = SkillSchema()
experience_schema = ExperienceSchema()
profile_schema = ProfileUpdateSchema()

VALID_MEDIA_TYPES = {'photo', 'resume'}


def _json_dict() -> dict | None:
    payload = request.get_json(silent=True)
    return payload if isinstance(payload, dict) else None


def _unique_slug(base_slug: str, exclude_id: int | None = None) -> str:
    slug = slugify(base_slug)
    candidate = slug
    counter = 2
    while True:
        query = Project.query.filter_by(slug=candidate)
        if exclude_id is not None:
            query = query.filter(Project.id != exclude_id)
        if not query.first():
            return candidate
        candidate = f'{slug}-{counter}'
        counter += 1


def _assign_fields(model, validated: dict, skip: set[str] | None = None) -> None:
    skip = skip or set()
    for key, value in validated.items():
        if key in skip:
            continue
        if value is None:
            col = model.__table__.columns.get(key)
            if col is not None and not col.nullable:
                continue
            setattr(model, key, '' if (col is not None and str(col.type).startswith(('VARCHAR', 'TEXT', 'String'))) else None)
        else:
            setattr(model, key, value)


# ---------- Overview ----------
@admin_bp.route('/overview', methods=['GET'])
@admin_required
def overview():
    return jsonify(get_dashboard_overview()), 200


# ---------- Profile ----------
@admin_bp.route('/profile', methods=['GET'])
@admin_required
def get_profile():
    profile = PortfolioProfile.query.first()
    if not profile:
        return jsonify({'error': 'Profile not found.'}), 404
    return jsonify({'profile': profile.to_dict()}), 200


@admin_bp.route('/profile', methods=['PUT'])
@admin_required
def update_profile():
    profile = PortfolioProfile.query.first()
    if not profile:
        return jsonify({'error': 'Profile not found.'}), 404

    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = profile_schema.load(payload)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    _assign_fields(profile, validated)
    db.session.commit()
    return jsonify({'message': 'Profile updated successfully.', 'profile': profile.to_dict()}), 200


@admin_bp.route('/upload-media', methods=['POST'])
@admin_required
def upload_media():
    media_type = (request.form.get('type') or 'photo').strip().lower()
    if media_type not in VALID_MEDIA_TYPES:
        return jsonify({'error': "Invalid media type. Must be 'photo' or 'resume'."}), 400

    if 'file' not in request.files:
        return jsonify({'error': 'No file part provided.'}), 400

    file = request.files['file']
    if not file or not file.filename:
        return jsonify({'error': 'No file selected.'}), 400

    allowed_exts = (
        current_app.config['ALLOWED_RESUME_EXTENSIONS']
        if media_type == 'resume'
        else current_app.config['ALLOWED_IMAGE_EXTENSIONS']
    )
    allowed_mimes = (
        current_app.config['ALLOWED_RESUME_MIMES']
        if media_type == 'resume'
        else current_app.config['ALLOWED_IMAGE_MIMES']
    )

    result, error = validate_uploaded_media(
        file=file,
        media_type=media_type,
        allowed_extensions=allowed_exts,
        allowed_mimes=allowed_mimes,
        max_bytes=current_app.config['MAX_CONTENT_LENGTH'],
    )
    if error or result is None:
        return jsonify({'error': error or 'Invalid file upload.'}), 400

    detected_ext, _detected_mime = result
    filename = f'{media_type}_{uuid.uuid4().hex}.{detected_ext}'
    upload_dir = Path(current_app.config['UPLOAD_FOLDER']).resolve()
    os.makedirs(upload_dir, exist_ok=True)
    target = (upload_dir / filename).resolve()
    if not target.is_relative_to(upload_dir):
        return jsonify({'error': 'Invalid upload destination.'}), 400

    file.save(str(target))
    public_url = f'/api/uploads/{filename}'

    profile = PortfolioProfile.query.first()
    if profile:
        if media_type == 'resume':
            profile.resume_url = public_url
        else:
            profile.profile_image_url = public_url
        db.session.commit()

    return jsonify({
        'message': 'File uploaded successfully.',
        'url': public_url,
        'profile': profile.to_dict() if profile else None,
    }), 201


# ---------- Messages ----------
@admin_bp.route('/messages', methods=['GET'])
@admin_required
def list_messages():
    page = max(request.args.get('page', default=1, type=int) or 1, 1)
    per_page = min(max(request.args.get('per_page', default=10, type=int) or 10, 1), 50)
    status = request.args.get('status', 'all').strip().lower()

    query = ContactMessage.query
    if status == 'unread':
        query = query.filter_by(is_read=False)
    elif status == 'read':
        query = query.filter_by(is_read=True)

    pagination = query.order_by(ContactMessage.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )

    return jsonify({
        'messages': [m.to_dict() for m in pagination.items],
        'pagination': {
            'page': pagination.page,
            'per_page': pagination.per_page,
            'total': pagination.total,
            'pages': pagination.pages,
        },
        'unread_count': ContactMessage.query.filter_by(is_read=False).count(),
    }), 200


@admin_bp.route('/messages/<int:message_id>/read', methods=['PATCH'])
@admin_required
def toggle_message_read(message_id: int):
    msg = db.session.get(ContactMessage, message_id)
    if not msg:
        return jsonify({'error': 'Message not found.'}), 404

    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    if 'is_read' in payload and not isinstance(payload['is_read'], bool):
        return jsonify({'error': "'is_read' must be a boolean."}), 400

    msg.is_read = payload.get('is_read', True)
    db.session.commit()
    return jsonify({'message': 'Message status updated.', 'data': msg.to_dict()}), 200


@admin_bp.route('/messages/<int:message_id>', methods=['DELETE'])
@admin_required
def delete_message(message_id: int):
    msg = db.session.get(ContactMessage, message_id)
    if not msg:
        return jsonify({'error': 'Message not found.'}), 404
    db.session.delete(msg)
    db.session.commit()
    return jsonify({'message': 'Message deleted.'}), 200


# ---------- Projects CRUD ----------
@admin_bp.route('/projects', methods=['POST'])
@admin_required
def create_project():
    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = project_schema.load(payload)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    raw_slug = validated.get('slug') or validated['title']
    project = Project(
        code=validated['code'],
        title=validated['title'],
        slug=_unique_slug(raw_slug),
        category=validated['category'],
        event_or_context=validated.get('event_or_context') or '',
        achievement_badge=validated.get('achievement_badge') or '',
        short_description=validated['short_description'],
        full_description=validated.get('full_description') or validated['short_description'],
        technologies=validated.get('technologies', []),
        contributions=validated.get('contributions', []),
        github_url=validated.get('github_url') or '',
        live_demo_url=validated.get('live_demo_url') or '',
        visual_theme=validated.get('visual_theme', 'backend'),
        is_featured=validated.get('is_featured', True),
        display_order=validated.get('display_order', Project.query.count()),
    )
    db.session.add(project)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({'error': 'A project with this slug already exists.'}), 409
    return jsonify({'message': 'Project created.', 'project': project.to_dict()}), 201


@admin_bp.route('/projects/<int:project_id>', methods=['PUT'])
@admin_required
def update_project(project_id: int):
    project = db.session.get(Project, project_id)
    if not project:
        return jsonify({'error': 'Project not found.'}), 404

    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = project_schema.load(payload, partial=True)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    if 'slug' in validated and validated['slug']:
        project.slug = _unique_slug(validated['slug'], exclude_id=project.id)
    elif 'title' in validated and not payload.get('slug'):
        project.slug = _unique_slug(validated['title'], exclude_id=project.id)

    _assign_fields(project, validated, skip={'slug'})
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({'error': 'Project update conflicts with an existing record.'}), 409
    return jsonify({'message': 'Project updated.', 'project': project.to_dict()}), 200


@admin_bp.route('/projects/<int:project_id>', methods=['DELETE'])
@admin_required
def delete_project(project_id: int):
    project = db.session.get(Project, project_id)
    if not project:
        return jsonify({'error': 'Project not found.'}), 404
    db.session.delete(project)
    db.session.commit()
    return jsonify({'message': 'Project deleted.'}), 200


# ---------- Skills CRUD ----------
@admin_bp.route('/skills', methods=['POST'])
@admin_required
def create_skill():
    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = skill_schema.load(payload)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    skill = Skill(
        name=validated['name'],
        category=validated['category'],
        icon_key=validated.get('icon_key', 'code'),
        display_order=validated.get('display_order', Skill.query.count()),
    )
    db.session.add(skill)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({'error': 'This skill already exists in the selected category.'}), 409
    return jsonify({'message': 'Skill created.', 'skill': skill.to_dict()}), 201


@admin_bp.route('/skills/<int:skill_id>', methods=['PUT'])
@admin_required
def update_skill(skill_id: int):
    skill = db.session.get(Skill, skill_id)
    if not skill:
        return jsonify({'error': 'Skill not found.'}), 404

    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = skill_schema.load(payload, partial=True)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    _assign_fields(skill, validated)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({'error': 'This skill already exists in the selected category.'}), 409
    return jsonify({'message': 'Skill updated.', 'skill': skill.to_dict()}), 200


@admin_bp.route('/skills/<int:skill_id>', methods=['DELETE'])
@admin_required
def delete_skill(skill_id: int):
    skill = db.session.get(Skill, skill_id)
    if not skill:
        return jsonify({'error': 'Skill not found.'}), 404
    db.session.delete(skill)
    db.session.commit()
    return jsonify({'message': 'Skill deleted.'}), 200


# ---------- Experience CRUD ----------
@admin_bp.route('/experience', methods=['POST'])
@admin_required
def create_experience():
    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = experience_schema.load(payload)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    exp = Experience(
        company=validated['company'],
        position=validated['position'],
        duration=validated['duration'],
        employment_type=validated.get('employment_type', 'Full-Time'),
        location=validated.get('location') or '',
        summary=validated.get('summary') or '',
        sub_projects=validated.get('sub_projects', []),
        additional_responsibilities=validated.get('additional_responsibilities', []),
        technologies=validated.get('technologies', []),
        is_current=validated.get('is_current', False),
        display_order=validated.get('display_order', Experience.query.count()),
    )
    db.session.add(exp)
    db.session.commit()
    return jsonify({'message': 'Experience created.', 'experience': exp.to_dict()}), 201


@admin_bp.route('/experience/<int:exp_id>', methods=['PUT'])
@admin_required
def update_experience(exp_id: int):
    exp = db.session.get(Experience, exp_id)
    if not exp:
        return jsonify({'error': 'Experience not found.'}), 404

    payload = _json_dict()
    if payload is None:
        return jsonify({'error': 'Invalid request body. JSON object expected.'}), 400

    try:
        validated = experience_schema.load(payload, partial=True)
    except ValidationError as err:
        return jsonify({'error': 'Validation failed.', 'details': err.messages}), 400

    _assign_fields(exp, validated)
    db.session.commit()
    return jsonify({'message': 'Experience updated.', 'experience': exp.to_dict()}), 200


@admin_bp.route('/experience/<int:exp_id>', methods=['DELETE'])
@admin_required
def delete_experience(exp_id: int):
    exp = db.session.get(Experience, exp_id)
    if not exp:
        return jsonify({'error': 'Experience not found.'}), 404
    db.session.delete(exp)
    db.session.commit()
    return jsonify({'message': 'Experience deleted.'}), 200
