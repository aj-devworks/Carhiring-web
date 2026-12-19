import base64
from datetime import datetime
from zoneinfo import ZoneInfo

import requests
from flask import current_app
from app.utils.error_handlers import AppError

SANDBOX_URL = "https://sandbox.safaricom.co.ke"
LIVE_URL = "https://api.safaricom.co.ke"


def _base_url():
    return LIVE_URL if current_app.config["MPESA_ENV"] == "live" else SANDBOX_URL


def format_phone(phone):
    """0712345678 -> 254712345678 (the format M-Pesa needs)."""
    return "254" + phone[1:]


def get_access_token():
    cfg = current_app.config
    try:
        response = requests.get(
            f"{_base_url()}/oauth/v1/generate?grant_type=client_credentials",
            auth=(cfg["MPESA_CONSUMER_KEY"], cfg["MPESA_CONSUMER_SECRET"]),
            timeout=15,
        )
        response.raise_for_status()
        return response.json()["access_token"]
    except (requests.RequestException, KeyError, ValueError):
        raise AppError("Could not reach M-Pesa. Please try again.", 502)


def stk_push(phone, amount, reference, description="Car rental"):
    """Sends the payment prompt to the customer's phone."""
    cfg = current_app.config
    timestamp = datetime.now(ZoneInfo("Africa/Nairobi")).strftime("%Y%m%d%H%M%S")
    password = base64.b64encode(
        f"{cfg['MPESA_SHORTCODE']}{cfg['MPESA_PASSKEY']}{timestamp}".encode()
    ).decode()
    msisdn = format_phone(phone)

    payload = {
        "BusinessShortCode": cfg["MPESA_SHORTCODE"],
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": int(amount),
        "PartyA": msisdn,
        "PartyB": cfg["MPESA_SHORTCODE"],
        "PhoneNumber": msisdn,
        "CallBackURL": cfg["MPESA_CALLBACK_URL"],
        "AccountReference": reference,
        "TransactionDesc": description,
    }

    try:
        response = requests.post(
            f"{_base_url()}/mpesa/stkpush/v1/processrequest",
            json=payload,
            headers={"Authorization": f"Bearer {get_access_token()}"},
            timeout=30,
        )
        data = response.json()
    except (requests.RequestException, ValueError):
        raise AppError("Could not reach M-Pesa. Please try again.", 502)

    if data.get("ResponseCode") != "0":
        raise AppError(
            data.get("errorMessage") or data.get("ResponseDescription") or "M-Pesa rejected the request",
            502,
        )

    return {
        "merchant_request_id": data["MerchantRequestID"],
        "checkout_request_id": data["CheckoutRequestID"],
    }