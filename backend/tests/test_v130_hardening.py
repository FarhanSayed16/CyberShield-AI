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
    assert "org_api_key" not in org.json()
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
