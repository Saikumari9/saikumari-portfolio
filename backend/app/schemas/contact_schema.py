from marshmallow import Schema, ValidationError, fields, validate, validates
from app.utils.validators import is_valid_email


class ContactMessageSchema(Schema):
    full_name = fields.Str(required=True, validate=validate.Length(min=2, max=120))
    email = fields.Str(required=True, validate=validate.Length(min=5, max=160))
    subject = fields.Str(required=True, validate=validate.Length(min=3, max=200))
    message = fields.Str(required=True, validate=validate.Length(min=10, max=4000))
    website = fields.Str(load_default='', allow_none=True)  # Honeypot spam field

    @validates('email')
    def validate_email_address(self, value: str, **kwargs):
        if not is_valid_email(value):
            raise ValidationError('Please provide a valid email address.')
