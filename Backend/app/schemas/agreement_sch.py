from marshmallow import Schema, fields, validate


class AgreementInputSchema(Schema):
    booking_id = fields.Int(required=True, data_key="bookingId")
    agreed = fields.Bool(
        required=True,
        validate=validate.Equal(True, error="You must accept the terms to continue"),
    )
    signature = fields.Str(
        required=True,
        validate=validate.Length(min=3, max=120, error="Enter your full name"),
    )


class AgreementSchema(Schema):
    id = fields.Int(dump_only=True)
    booking_id = fields.Int(dump_only=True, data_key="bookingId")
    signature = fields.Str(dump_only=True)
    terms_version = fields.Str(dump_only=True, data_key="termsVersion")
    signed_at = fields.DateTime(dump_only=True, data_key="signedAt")