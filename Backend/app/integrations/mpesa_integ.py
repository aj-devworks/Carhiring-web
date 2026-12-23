import base64
import time
from datetime import datetime
from zoneinfo import ZoneInfo

import requests
from flask import current_app
from app.utils.error_handlers import AppError

SANDBOX_URL = "https://sandbox.safaricom.co.ke"
LIVE_URL = "https://api.safaricom.co.ke"

STILL_PROCESSING = 4999

# The access token is valid for about an hour, so we reuse it.
_token = {"value": None, "expires_at": 0}


def _base_url():
    return LIVE_URL if current_app.config["MPESA_ENV"] == "live" else SANDBOX_URL


def format_phone(phone):
    """0712345678 -> 254712345678 (the format M-Pesa needs)."""
    return "254" + phone[1:]


def _timestamp_and_password():
    cfg = current_app.config
    timestamp = datetime.now(ZoneInfo("Africa/Nairobi")).strftime("%Y%m%d%H%M%S")
    password = base64.b64encode(
        f"{cfg['MPESA_SHORTCODE']}{cfg['MPESA_PASSKEY']}{timestamp}".encode()
    ).decode()
    return timestamp, password


def get_access_token():
    if _token["value"] and time.time() < _token["expires_at"]:
        return _token["value"]

    cfg = current_app.config
    try:
        response = requests.get(
            f"{_base_url()}/oauth/v1/generate?grant_type=client_credentials",
            auth=(cfg["MPESA_CONSUMER_KEY"], cfg["MPESA_CONSUMER_SECRET"]),
            timeout=15,
        )
        response.raise_for_status()
        data = response.json()
        _token["value"] = data["access_token"]
        _token["expires_at"] = time.time() + int(data.get("expires_in", 3599)) - 60
        return _token["value"]
    except (requests.RequestException, KeyError, ValueError) as e:
        current_app.logger.error("M-Pesa token error: %s", e)
        raise AppError("Could not reach M-Pesa. Please try again.", 502)


def stk_push(phone, amount, reference, description="Car rental"):
    """Sends the payment prompt to the customer's phone."""
    cfg = current_app.config
    timestamp, password = _timestamp_and_password()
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
    except (requests.RequestException, ValueError) as e:
        current_app.logger.error("M-Pesa STK error: %s", e)
        raise AppError("Could not reach M-Pesa. Please try again.", 502)

    current_app.logger.info("M-Pesa STK response: %s", data)

    if data.get("ResponseCode") != "0":
        raise AppError(
            data.get("errorMessage")
            or data.get("ResponseDescription")
            or "M-Pesa rejected the request",
            502,
        )

    return {
        "merchant_request_id": data["MerchantRequestID"],
        "checkout_request_id": data["CheckoutRequestID"],
    }


def stk_query(checkout_request_id):
    """Asks Safaricom for the result of a payment.

    Returns {"code": int, "description": str} once the payment has a final result,
    or None while it's still processing (or if the query itself failed).
    """
    cfg = current_app.config
    timestamp, password = _timestamp_and_password()

    payload = {
        "BusinessShortCode": cfg["MPESA_SHORTCODE"],
        "Password": password,
        "Timestamp": timestamp,
        "CheckoutRequestID": checkout_request_id,
    }

    try:
        response = requests.post(
            f"{_base_url()}/mpesa/stkpushquery/v1/query",
            json=payload,
            headers={"Authorization": f"Bearer {get_access_token()}"},
            timeout=20,
        )
        data = response.json()
    except (AppError, requests.RequestException, ValueError):
        return None

    current_app.logger.info("M-Pesa STK query response: %s", data)

    # No ResultCode means the query failed (for example, we were rate-limited).
    if "ResultCode" not in data:
        return None

    code = int(data["ResultCode"])

    # The customer hasn't finished yet. This is not a failure.
    if code == STILL_PROCESSING:
        return None

    return {"code": code, "description": data.get("ResultDesc", "")}