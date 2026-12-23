from marshmallow import Schema, ValidationError, fields, validate, validates
from app.utils.validators import is_safe_url, is_valid_email


class ProfileStatSchema(Schema):
    value = fields.Str(required=True, validate=validate.Length(min=1, max=40))
    label = fields.Str(required=True, validate=validate.Length(min=2, max=120))
    accent = fields.Str(load_default='cyan', validate=validate.OneOf(['violet', 'blue', 'cyan', 'pink']))


class ProfileUpdateSchema(Schema):
    full_name = fields.Str(validate=validate.Length(min=2, max=120))
    hero_greeting = fields.Str(validate=validate.Length(min=2, max=160))
    professional_title = fields.Str(validate=validate.Length(min=2, max=220))
    hero_headline = fields.Str(validate=validate.Length(min=2, max=220))
    hero_subtitle = fields.Str(validate=validate.Length(min=5, max=600))
    availability_status = fields.Str(validate=validate.Length(min=2, max=160))
    location = fields.Str(validate=validate.Length(min=2, max=120))
    email = fields.Str(validate=validate.Length(min=5, max=160))
    phone = fields.Str(validate=validate.Length(min=5, max=40))
    experience_years = fields.Str(validate=validate.Length(min=1, max=40))
    current_company = fields.Str(validate=validate.Length(min=1, max=120))
    current_role = fields.Str(validate=validate.Length(min=2, max=200))
    employment_period = fields.Str(validate=validate.Length(min=2, max=100))
    about_paragraphs = fields.List(fields.Str(validate=validate.Length(min=1, max=1500)))
    focus_areas = fields.List(fields.Str(validate=validate.Length(min=1, max=120)))
    stats = fields.List(fields.Nested(ProfileStatSchema))
    linkedin_url = fields.Str(allow_none=True, validate=validate.Length(max=500))
    github_url = fields.Str(allow_none=True, validate=validate.Length(max=500))
    resume_url = fields.Str(allow_none=True, validate=validate.Length(max=500))
    profile_image_url = fields.Str(allow_none=True, validate=validate.Length(max=500))

    @validates('email')
    def check_email(self, value: str, **kwargs):
        if not is_valid_email(value):
            raise ValidationError('Invalid email address.')

    @validates('linkedin_url')
    def check_linkedin(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('LinkedIn URL must be a valid http(s) URL.')

    @validates('github_url')
    def check_github(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('GitHub URL must be a valid http(s) URL.')

    @validates('resume_url')
    def check_resume(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('Resume URL must be a valid http(s) URL or relative path.')

    @validates('profile_image_url')
    def check_photo(self, value: str, **kwargs):
        if value and not is_safe_url(value):
            raise ValidationError('Profile image URL must be a valid http(s) URL or relative path.')
