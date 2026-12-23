from datetime import datetime, timezone
from app.extensions import db


class Achievement(db.Model):
    __tablename__ = 'achievements'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(180), nullable=False)
    description = db.Column(db.Text, nullable=False)
    date_label = db.Column(db.String(80), nullable=True, default='')
    badge_label = db.Column(db.String(80), nullable=True, default='')
    icon_key = db.Column(db.String(40), nullable=False, default='award')
    display_order = db.Column(db.Integer, default=0, nullable=False, index=True)
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'date_label': self.date_label or '',
            'badge_label': self.badge_label or '',
            'icon_key': self.icon_key,
            'display_order': self.display_order,
        }


class Education(db.Model):
    __tablename__ = 'education'

    id = db.Column(db.Integer, primary_key=True)
    degree = db.Column(db.String(180), nullable=False)
    institution = db.Column(db.String(220), nullable=False)
    score_label = db.Column(db.String(80), nullable=False)
    duration = db.Column(db.String(80), nullable=False)
    highlights = db.Column(db.JSON, nullable=False, default=list)
    display_order = db.Column(db.Integer, default=0, nullable=False, index=True)

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'degree': self.degree,
            'institution': self.institution,
            'score_label': self.score_label,
            'duration': self.duration,
            'highlights': self.highlights or [],
            'display_order': self.display_order,
        }
