from marshmallow import Schema, fields, validate


class PaymentInputSchema(Schema):
    booking_id = fields.Int(required=True, data_key="bookingId")
    phone = fields.Str(
        required=True,
        validate=validate.Regexp(
            r"^(07|01)\d{8}$", error="Enter a valid number, e.g. 0712345678"
        ),
    )


class PaymentSchema(Schema):
    id = fields.Int(dump_only=True)
    booking_id = fields.Int(dump_only=True, data_key="bookingId")
    amount = fields.Int(dump_only=True)
    status = fields.Str(dump_only=True)
    mpesa_receipt = fields.Str(dump_only=True, data_key="mpesaReceipt")
    created_at = fields.DateTime(dump_only=True, data_key="createdAt")
    paid_at = fields.DateTime(dump_only=True, data_key="paidAt")