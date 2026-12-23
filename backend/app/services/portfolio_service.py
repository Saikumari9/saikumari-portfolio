from collections import OrderedDict
from app.models.achievement import Achievement, Education
from app.models.contact import ContactMessage
from app.models.experience import Experience
from app.models.profile import PortfolioProfile
from app.models.project import Project
from app.models.skill import Skill

CATEGORY_ORDER = [
    'Programming Languages',
    'Backend and APIs',
    'Infrastructure and Tools',
    'Engineering Practices',
    'Databases',
    'Frontend',
    'AI and Machine Learning',
]


def get_grouped_skills() -> tuple[list[dict], list[dict]]:
    skills = Skill.query.order_by(Skill.display_order.asc(), Skill.id.asc()).all()
    grouped: OrderedDict[str, list[dict]] = OrderedDict()

    for category in CATEGORY_ORDER:
        grouped[category] = []

    for skill in skills:
        grouped.setdefault(skill.category, []).append(skill.to_dict())

    categories = [
        {'name': cat, 'skills': items}
        for cat, items in grouped.items()
        if items
    ]
    return [s.to_dict() for s in skills], categories


def get_full_portfolio() -> dict:
    profile = PortfolioProfile.query.first()
    projects = Project.query.order_by(Project.display_order.asc(), Project.id.asc()).all()
    skills_list, skill_categories = get_grouped_skills()
    experiences = Experience.query.order_by(Experience.display_order.asc(), Experience.id.asc()).all()
    achievements = Achievement.query.order_by(Achievement.display_order.asc(), Achievement.id.asc()).all()
    education = Education.query.order_by(Education.display_order.asc(), Education.id.asc()).all()

    return {
        'profile': profile.to_dict() if profile else None,
        'projects': [p.to_dict() for p in projects],
        'skills': skills_list,
        'skill_categories': skill_categories,
        'experiences': [e.to_dict() for e in experiences],
        'achievements': [a.to_dict() for a in achievements],
        'education': [ed.to_dict() for ed in education],
    }


def get_dashboard_overview() -> dict:
    total_projects = Project.query.count()
    total_skills = Skill.query.count()
    total_experiences = Experience.query.count()
    total_messages = ContactMessage.query.count()
    unread_messages = ContactMessage.query.filter_by(is_read=False).count()
    recent_messages = (
        ContactMessage.query
        .order_by(ContactMessage.created_at.desc())
        .limit(5)
        .all()
    )

    return {
        'counts': {
            'projects': total_projects,
            'skills': total_skills,
            'experiences': total_experiences,
            'messages': total_messages,
            'unread_messages': unread_messages,
        },
        'recent_messages': [m.to_dict() for m in recent_messages],
    }
