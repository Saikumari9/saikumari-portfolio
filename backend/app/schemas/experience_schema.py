from marshmallow import Schema, fields, validate


class SkillSchema(Schema):
    name = fields.Str(required=True, validate=validate.Length(min=1, max=100))
    category = fields.Str(required=True, validate=validate.Length(min=2, max=100))
    icon_key = fields.Str(load_default='code', validate=validate.Length(min=1, max=60))
    display_order = fields.Int(load_default=0)


class SubProjectSchema(Schema):
    title = fields.Str(required=True, validate=validate.Length(min=2, max=180))
    technologies = fields.List(fields.Str(validate=validate.Length(max=80)), load_default=list)
    responsibilities = fields.List(fields.Str(validate=validate.Length(max=500)), load_default=list)


class ExperienceSchema(Schema):
    company = fields.Str(required=True, validate=validate.Length(min=2, max=180))
    position = fields.Str(required=True, validate=validate.Length(min=2, max=180))
    duration = fields.Str(required=True, validate=validate.Length(min=2, max=100))
    employment_type = fields.Str(load_default='Full-Time', validate=validate.Length(max=60))
    location = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=120))
    summary = fields.Str(load_default='', allow_none=True, validate=validate.Length(max=2000))
    sub_projects = fields.List(fields.Nested(SubProjectSchema), load_default=list)
    additional_responsibilities = fields.List(fields.Str(validate=validate.Length(max=500)), load_default=list)
    technologies = fields.List(fields.Str(validate=validate.Length(max=80)), load_default=list)
    is_current = fields.Bool(load_default=False)
    display_order = fields.Int(load_default=0)
