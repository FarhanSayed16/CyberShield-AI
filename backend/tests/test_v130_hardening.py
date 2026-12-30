"""Hardening checks for the v1.3.0 board, ingest, and org secrets."""

from __future__ import annotations

from datetime import datetime, timezone

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_employee_cannot_read_org_api_key(client: AsyncClient, org_admin):
    import uuid

    email = f"emp-{uuid.uuid4().hex[:8]}@example.com"
    invite = await client.post(
        "/api/users/invite",
        json={"email": email, "name": "Emp", "role": "employee"},
        headers=org_admin["auth"],
    )
    assert invite.status_code in (200, 201), invite.text
    token = invite.json()["invite_token"]
    accepted = await client.post(
        "/api/auth/accept-invite",
        json={"token": token, "password": "password123", "name": "Emp"},
    )
    assert accepted.status_code == 200, accepted.text
    emp_auth = {"Authorization": f"Bearer {accepted.json()['access_token']}"}
    org = await client.get("/api/org", headers=emp_auth)
    assert org.status_code == 200
    body = org.json()
    assert "org_api_key" not in body
    assert "stripe_customer_id" not in body
    settings = body.get("settings") or {}
    assert "alert_email" not in settings
    assert "stripe_event_ids" not in settings
    assert "last_digest_at" not in settings
    policies = await client.get("/api/org/policies", headers=emp_auth)
    assert policies.status_code == 200
    assert "alert_email" not in policies.json()


@pytest.mark.asyncio
async def test_policy_cache_hides_alert_email(client: AsyncClient, org_admin):
    saved = await client.put(
        "/api/org/policies",
        json={"alert_email": "alerts@example.com", "submit_mode": "block"},
        headers=org_admin["auth"],
    )
    assert saved.status_code == 200, saved.text
    assert saved.json()["alert_email"] == "alerts@example.com"
    cache = await client.get("/api/policies/cache", headers={"X-Org-Token": org_admin["org_api_key"]})
    assert cache.status_code == 200
    assert cache.json()["submit_mode"] == "block"
    assert "alert_email" not in cache.json()


@pytest.mark.asyncio
async def test_suspended_user_cannot_ingest(client: AsyncClient, org_admin):
    from app.db.documents_org import User

    user = await User.get(org_admin["user_id"])
    user.status = "suspended"
    await user.save()
    body = {
        "user_token": org_admin["user_token"],
        "platform": "chatgpt",
        "prompt_text": "hello after suspension",
        "prompt_length": 22,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "client_submit_id": "suspended-1",
    }
    try:
        r = await client.post("/api/events", json=body, headers={"X-Org-Token": org_admin["org_api_key"]})
        assert r.status_code == 403, r.text
    finally:
        user.status = "active"
        await user.save()


@pytest.mark.asyncio
async def test_response_patch_requires_owner(client: AsyncClient, org_admin):
    import uuid

    email = f"owner-{uuid.uuid4().hex[:8]}@example.com"
    invite = await client.post(
        "/api/users/invite",
        json={"email": email, "name": "Owner", "role": "employee"},
        headers=org_admin["auth"],
    )
    token = invite.json()["invite_token"]
    accepted = await client.post(
        "/api/auth/accept-invite",
        json={"token": token, "password": "password123", "name": "Owner"},
    )
    owner_token = accepted.json()["user"]["user_token"] if "user" in accepted.json() else None
    if not owner_token:
        me = await client.get(
            "/api/auth/me",
            headers={"Authorization": f"Bearer {accepted.json()['access_token']}"},
        )
        owner_token = me.json()["user_token"]

    body = {
        "user_token": owner_token,
        "platform": "chatgpt",
        "prompt_text": "owner prompt for response patch",
        "prompt_length": 32,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "client_submit_id": "owner-response-1",
    }
    ingested = await client.post("/api/events", json=body, headers={"X-Org-Token": org_admin["org_api_key"]})
    assert ingested.status_code == 201, ingested.text
    event_id = ingested.json()["event_id"]
    stolen = await client.patch(
        f"/api/events/{event_id}/response",
        json={"user_token": org_admin["user_token"], "response_text": "tampered"},
        headers={"X-Org-Token": org_admin["org_api_key"]},
    )
    assert stolen.status_code == 403, stolen.text


@pytest.mark.asyncio
async def test_low_sensitivity_ignores_email_only(client: AsyncClient, org_admin):
    await client.put("/api/org/policies", json={"dlp_sensitivity": "low"}, headers=org_admin["auth"])
    body = {
        "user_token": org_admin["user_token"],
        "platform": "chatgpt",
        "prompt_text": "Please email the notes to pat.lee@realcompany.io today",
        "prompt_length": 54,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "client_submit_id": "sens-low-1",
    }
    r = await client.post("/api/events", json=body, headers={"X-Org-Token": org_admin["org_api_key"]})
    assert r.status_code == 201, r.text
    assert r.json()["risk_level"] in ("none", "low")


@pytest.mark.asyncio
async def test_pending_user_jwt_is_rejected(client: AsyncClient, org_admin):
    from app.db.documents_org import User

    user = await User.get(org_admin["user_id"])
    user.status = "pending"
    await user.save()
    try:
        me = await client.get("/api/auth/me", headers=org_admin["auth"])
        assert me.status_code == 403, me.text
        login = await client.post(
            "/api/auth/login",
            json={"email": org_admin["email"], "password": org_admin["password"]},
        )
        assert login.status_code == 403, login.text
    finally:
        user.status = "active"
        await user.save()


@pytest.mark.asyncio
async def test_retention_purges_expired_events(client: AsyncClient, org_admin):
    from datetime import timedelta

    from beanie import PydanticObjectId

    from app.db.documents_org import Event
    from app.services.retention import purge_expired_records

    body = {
        "user_token": org_admin["user_token"],
        "platform": "chatgpt",
        "prompt_text": "retention fixture prompt",
        "prompt_length": 24,
        "captured_at": datetime.now(timezone.utc).isoformat(),
        "client_submit_id": "retention-old-1",
    }
    ingested = await client.post("/api/events", json=body, headers={"X-Org-Token": org_admin["org_api_key"]})
    assert ingested.status_code == 201, ingested.text
    event = await Event.get(PydanticObjectId(ingested.json()["event_id"]))
    event.captured_at = datetime.utcnow() - timedelta(days=120)
    await event.save()
    deleted = await purge_expired_records()
    assert deleted["events"] >= 1
    gone = await Event.get(PydanticObjectId(ingested.json()["event_id"]))
    assert gone is None


@pytest.mark.asyncio
async def test_policy_values_are_validated(client: AsyncClient, org_admin):
    bad_dlp = await client.put(
        "/api/org/policies",
        json={"dlp_sensitivity": "extreme"},
        headers=org_admin["auth"],
    )
    assert bad_dlp.status_code == 400, bad_dlp.text
    bad_retention = await client.patch(
        "/api/org",
        json={"settings": {"retention_days": 1}},
        headers=org_admin["auth"],
    )
    assert bad_retention.status_code == 400, bad_retention.text
    ok_retention = await client.patch(
        "/api/org",
        json={"settings": {"retention_days": 120}},
        headers=org_admin["auth"],
    )
    assert ok_retention.status_code == 200, ok_retention.text
    assert ok_retention.json()["settings"]["retention_days"] == 120


@pytest.mark.asyncio
async def test_checkout_dev_mode_only_in_development(client: AsyncClient, org_admin):
    checkout = await client.post(
        "/api/billing/checkout",
        json={"plan": "starter"},
        headers=org_admin["auth"],
    )
    assert checkout.status_code == 200, checkout.text
    assert checkout.json()["mode"] == "dev"
