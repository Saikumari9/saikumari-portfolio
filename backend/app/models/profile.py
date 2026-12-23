from datetime import datetime, timezone
from app.extensions import db


class PortfolioProfile(db.Model):
    __tablename__ = 'portfolio_profile'

    id = db.Column(db.Integer, primary_key=True)
    full_name = db.Column(db.String(120), nullable=False)
    hero_greeting = db.Column(db.String(160), nullable=False)
    professional_title = db.Column(db.String(220), nullable=False)
    hero_headline = db.Column(db.String(220), nullable=False)
    hero_subtitle = db.Column(db.Text, nullable=False)
    availability_status = db.Column(db.String(160), nullable=False, default='Available for Backend Engineering Opportunities')
    location = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(160), nullable=False)
    phone = db.Column(db.String(40), nullable=False)
    experience_years = db.Column(db.String(40), nullable=False)
    current_company = db.Column(db.String(120), nullable=False)
    current_role = db.Column(db.String(200), nullable=False)
    employment_period = db.Column(db.String(100), nullable=False)
    about_paragraphs = db.Column(db.JSON, nullable=False, default=list)
    focus_areas = db.Column(db.JSON, nullable=False, default=list)
    stats = db.Column(db.JSON, nullable=False, default=list)
    linkedin_url = db.Column(db.String(500), nullable=True, default='')
    github_url = db.Column(db.String(500), nullable=True, default='')
    resume_url = db.Column(db.String(500), nullable=True, default='')
    profile_image_url = db.Column(db.String(500), nullable=True, default='')
    updated_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'full_name': self.full_name,
            'hero_greeting': self.hero_greeting,
            'professional_title': self.professional_title,
            'hero_headline': self.hero_headline,
            'hero_subtitle': self.hero_subtitle,
            'availability_status': self.availability_status,
            'location': self.location,
            'email': self.email,
            'phone': self.phone,
            'experience_years': self.experience_years,
            'current_company': self.current_company,
            'current_role': self.current_role,
            'employment_period': self.employment_period,
            'about_paragraphs': self.about_paragraphs or [],
            'focus_areas': self.focus_areas or [],
            'stats': self.stats or [],
            'linkedin_url': self.linkedin_url or '',
            'github_url': self.github_url or '',
            'resume_url': self.resume_url or '',
            'profile_image_url': self.profile_image_url or '',
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }
