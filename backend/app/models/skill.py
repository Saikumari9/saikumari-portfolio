from datetime import datetime, timezone
from app.extensions import db


class Skill(db.Model):
    __tablename__ = 'skills'
    __table_args__ = (
        db.UniqueConstraint('name', 'category', name='uq_skill_name_category'),
    )

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False, index=True)
    category = db.Column(db.String(100), nullable=False, index=True)
    icon_key = db.Column(db.String(60), nullable=False, default='code')
    display_order = db.Column(db.Integer, default=0, nullable=False, index=True)
    created_at = db.Column(
        db.DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    def to_dict(self) -> dict:
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'icon_key': self.icon_key,
            'display_order': self.display_order,
        }
