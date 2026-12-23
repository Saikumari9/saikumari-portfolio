from marshmallow import Schema, ValidationError, fields, validate, validates
from app.utils.validators import is_safe_url


class ProjectSchema(Schema):
    code = fields.Str(load_default='01', validate=validate.Length(min=1, max=20))
    title = fields.Str(required=True, validate=validate.Length(min=2, max=180))
    slug = fields.Str(load_default='', validate=validate.Length(max=180))
    category = fields.Str(load_default='Backend Engineering', validate=validate.Length(min=2, max=80))
    event_or_context = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=180))
    achievement_badge = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=120))
    short_description = fields.Str(required=True, validate=validate.Length(min=10, max=1200))
    full_description = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=5000))
    technologies = fields.List(fields.Str(validate=validate.Length(min=1, max=80)), load_default=list)
    contributions = fields.List(fields.Str(validate=validate.Length(min=1, max=400)), load_default=list)
    github_url = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=500))
    live_demo_url = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=500))
    visual_theme = fields.Str(
        load_default='backend',
        validate=validate.OneOf(['audio', 'video', 'scraper', 'hospital', 'backend', 'ai', 'cloud']),
    )
    is_featured = fields.Bool(load_default=True)
    display_order = fields.Int(load_default=0)

    @validates('github_url')
    def validate_github_url(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('GitHub URL must be a valid http(s) URL.')

    @validates('live_demo_url')
    def validate_live_demo_url(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('Live demo URL must be a valid http(s) URL.')
