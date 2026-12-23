from datetime import datetime, timezone
from app.extensions import db


class Project(db.Model):
    __tablename__ = 'projects'

    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(20), nullable=False, default='01')
    title = db.Column(db.String(180), nullable=False)
    slug = db.Column(db.String(180), unique=True, nullable=False, index=True)
    category = db.Column(db.String(80), nullable=False, default='Backend Engineering', index=True)
    event_or_context = db.Column(db.String(180), nullable=True, default='')
    achievement_badge = db.Column(db.String(120), nullable=True, default='')
    short_description = db.Column(db.Text, nullable=False)
    full_description = db.Column(db.Text, nullable=True, default='')
    technologies = db.Column(db.JSON, nullable=False, default=list)
    contributions = db.Column(db.JSON, nullable=False, default=list)
    github_url = db.Column(db.String(500), nullable=True, default='')
    live_demo_url = db.Column(db.String(500), nullable=True, default='')
    visual_theme = db.Column(db.String(40), nullable=False, default='backend')
    is_featured = db.Column(db.Boolean, default=True, nullable=False, index=True)
    display_order = db.Column(db.Integer, default=0, nullable=False, index=True)
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
    updated_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'code': self.code,
            'title': self.title,
            'slug': self.slug,
            'category': self.category,
            'event_or_context': self.event_or_context or '',
            'achievement_badge': self.achievement_badge or '',
            'short_description': self.short_description,
            'full_description': self.full_description or self.short_description,
            'technologies': self.technologies or [],
            'contributions': self.contributions or [],
            'github_url': self.github_url or '',
            'live_demo_url': self.live_demo_url or '',
            'visual_theme': self.visual_theme,
            'is_featured': self.is_featured,
            'display_order': self.display_order,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }
