from datetime import datetime, timezone
from app.extensions import db


class Experience(db.Model):
    __tablename__ = 'experiences'

    id = db.Column(db.Integer, primary_key=True)
    company = db.Column(db.String(180), nullable=False)
    position = db.Column(db.String(180), nullable=False)
    duration = db.Column(db.String(100), nullable=False)
    employment_type = db.Column(db.String(60), nullable=False, default='Full-Time')
    location = db.Column(db.String(120), nullable=True, default='')
    summary = db.Column(db.Text, nullable=True, default='')
    sub_projects = db.Column(db.JSON, nullable=False, default=list)
    additional_responsibilities = db.Column(db.JSON, nullable=False, default=list)
    technologies = db.Column(db.JSON, nullable=False, default=list)
    is_current = db.Column(db.Boolean, default=False, nullable=False, index=True)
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
            'company': self.company,
            'position': self.position,
            'duration': self.duration,
            'employment_type': self.employment_type,
            'location': self.location or '',
            'summary': self.summary or '',
            'sub_projects': self.sub_projects or [],
            'additional_responsibilities': self.additional_responsibilities or [],
            'technologies': self.technologies or [],
            'is_current': self.is_current,
            'display_order': self.display_order,
        }
