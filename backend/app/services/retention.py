"""Delete organization events and related records after the configured retention window."""

from __future__ import annotations

import asyncio
from datetime import datetime, timedelta

from loguru import logger

DEFAULT_RETENTION_DAYS = 90
_MIN_RETENTION_DAYS = 7
_MAX_RETENTION_DAYS = 3650


def retention_days_for(org) -> int:
    raw = (org.settings or {}).get("retention_days", DEFAULT_RETENTION_DAYS)
    try:
        days = int(raw)
    except (TypeError, ValueError):
        days = DEFAULT_RETENTION_DAYS
    return max(_MIN_RETENTION_DAYS, min(_MAX_RETENTION_DAYS, days))


async def purge_expired_records() -> dict[str, int]:
    from app.db.documents_org import Alert, DLPFinding, EnforcementAction, Event, Organization

    deleted = {"events": 0, "findings": 0, "alerts": 0, "enforcement": 0}
    orgs = await Organization.find_all().to_list()
    for org in orgs:
        cutoff = datetime.utcnow() - timedelta(days=retention_days_for(org))
        events = await Event.find(Event.org_id == org.id, Event.captured_at < cutoff).to_list()
        for event in events:
            findings = await DLPFinding.find(DLPFinding.event_id == event.id).to_list()
            for finding in findings:
                await finding.delete()
            deleted["findings"] += len(findings)
            await event.delete()
            deleted["events"] += 1
        alerts = await Alert.find(Alert.org_id == org.id, Alert.created_at < cutoff).to_list()
        for alert in alerts:
            await alert.delete()
        deleted["alerts"] += len(alerts)
        actions = await EnforcementAction.find(
            EnforcementAction.org_id == org.id,
            EnforcementAction.created_at < cutoff,
        ).to_list()
        for action in actions:
            await action.delete()
        deleted["enforcement"] += len(actions)
    if any(deleted.values()):
        logger.info(f"Retention cleanup removed {deleted}")
    return deleted


async def retention_loop() -> None:
    await asyncio.sleep(20)
    while True:
        try:
            await purge_expired_records()
        except Exception as exc:
            logger.warning(f"retention loop failed: {exc}")
        await asyncio.sleep(3600)
