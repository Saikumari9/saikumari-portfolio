from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models.project import Project

project_bp = Blueprint('projects', __name__, url_prefix='/api/projects')


@project_bp.route('', methods=['GET'])
def list_projects():
    category = request.args.get('category', '').strip()
    page = request.args.get('page', default=1, type=int)
    per_page = min(request.args.get('per_page', default=20, type=int), 50)

    query = Project.query
    if category and category.lower() != 'all':
        query = query.filter(Project.category.ilike(category))

    pagination = query.order_by(
        Project.display_order.asc(), Project.id.asc()
    ).paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'projects': [p.to_dict() for p in pagination.items],
        'pagination': {
            'page': pagination.page,
            'per_page': pagination.per_page,
            'total': pagination.total,
            'pages': pagination.pages,
        },
    }), 200


@project_bp.route('/<int:project_id>', methods=['GET'])
def get_project(project_id: int):
    project = db.session.get(Project, project_id)
    if not project:
        return jsonify({'error': 'Project not found.'}), 404
    return jsonify({'project': project.to_dict()}), 200
