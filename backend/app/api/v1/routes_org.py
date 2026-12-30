from datetime import datetime

from beanie import PydanticObjectId
from fastapi import APIRouter, Depends, HTTPException

from app.api.deps import get_current_user, require_admin
from app.db.documents_org import Alert, DLPCustomPattern, Event, Organization, User
from app.schemas.ai_guard import DLPPatternCreate, OrgPoliciesUpdate, OrgSettingsUpdate
from app.api.v1.serializers_org import org_public
from app.utils.auth_security import generate_org_api_key

router = APIRouter()

DEFAULT_FEATURES = {
    "jit_training": False,
    "local_audit": False,
    "anonymization": False,
    "clipboard_lineage": False,
    "shadow_ai_detection": False,
    "policy_cache": True,
}


_SUBMIT_MODES = {"observe", "warn", "block"}
_BLOCK_THRESHOLDS = {"high", "critical"}
_DLP_SENSITIVITY = {"low", "medium", "high"}
_JIT_MODES = {"off", "log_only", "attest"}
_ANONYMIZE_MODES = {"off", "suggest"}
_MIN_RETENTION_DAYS = 7
_MAX_RETENTION_DAYS = 3650


def _require_org(org: Organization | None) -> Organization:
    if not org:
        raise HTTPException(status_code=404, detail={"error": {"code": "NOT_FOUND", "message": "Organization not found"}})
    return org


def _policy_bundle(org: Organization) -> dict:
    s = org.settings or {}
    submit_mode = s.get("submit_mode", "observe")
    if submit_mode not in _SUBMIT_MODES:
        submit_mode = "observe"
    block_threshold = s.get("block_threshold", "critical")
    if block_threshold not in _BLOCK_THRESHOLDS:
        block_threshold = "critical"
    return {
        "policy_version": s.get("policy_version", "pol_v1"),
        "dlp_sensitivity": s.get("dlp_sensitivity", "medium"),
        "jit_mode": s.get("jit_mode", "off"),
        "anonymize_mode": s.get("anonymize_mode", "off"),
        "submit_mode": submit_mode,
        "block_threshold": block_threshold,
        "notify_on_critical": bool(s.get("notify_on_critical", True)),
        "daily_digest": bool(s.get("daily_digest", False)),
        "shadow_ai_threshold": s.get("shadow_ai_threshold", 65),
        "sensitive_domains": s.get("sensitive_domains", []),
        "ai_allowlist": s.get("ai_allowlist", []),
        "features": {**DEFAULT_FEATURES, **(s.get("features") or {})},
    }


@router.get("")
async def get_org(current: User = Depends(get_current_user)):
    org = _require_org(await Organization.get(current.org_id))
    prompts_today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    prompts_today = await Event.find(
        Event.org_id == org.id,
        Event.captured_at >= prompts_today_start,
    ).count()
    total_users = await User.find(User.org_id == org.id).count()
    alerts_open = await Alert.find(Alert.org_id == org.id, Alert.status == "open").count()
    data = org_public(org, include_secrets=current.role == "admin")
    data["stats"] = {
        "total_users": total_users,
        "prompts_today": prompts_today,
        "alerts_open": alerts_open,
    }
    data["policies"] = _policy_bundle(org)
    return data


@router.patch("")
async def update_org(body: OrgSettingsUpdate, admin: User = Depends(require_admin)):
    org = _require_org(await Organization.get(admin.org_id))
    if body.name:
        org.name = body.name
    if body.settings:
        protected = {
            "submit_mode",
            "block_threshold",
            "alert_email",
            "notify_on_critical",
            "daily_digest",
            "last_digest_at",
            "stripe_event_ids",
            "policy_version",
            "dlp_sensitivity",
        }
        safe = {k: v for k, v in body.settings.items() if k not in protected}
        if "retention_days" in safe:
            try:
                days = int(safe["retention_days"])
            except (TypeError, ValueError) as exc:
                raise HTTPException(
                    status_code=400,
                    detail={"error": {"code": "VALIDATION_ERROR", "message": "retention_days must be an integer"}},
                ) from exc
            if days < _MIN_RETENTION_DAYS or days > _MAX_RETENTION_DAYS:
                raise HTTPException(
                    status_code=400,
                    detail={
                        "error": {
                            "code": "VALIDATION_ERROR",
                            "message": f"retention_days must be between {_MIN_RETENTION_DAYS} and {_MAX_RETENTION_DAYS}",
                        }
                    },
                )
            safe["retention_days"] = days
        org.settings = {**(org.settings or {}), **safe}
    org.updated_at = datetime.utcnow()
    await org.save()
    return org_public(org)


@router.get("/policies")
async def get_policies(current: User = Depends(get_current_user)):
    org = _require_org(await Organization.get(current.org_id))
    bundle = _policy_bundle(org)
    if current.role == "admin":
        bundle["alert_email"] = (org.settings or {}).get("alert_email") or ""
    return bundle


@router.put("/policies")
async def update_policies(body: OrgPoliciesUpdate, admin: User = Depends(require_admin)):
    org = _require_org(await Organization.get(admin.org_id))
    settings = dict(org.settings or {})
    if body.dlp_sensitivity is not None:
        if body.dlp_sensitivity not in _DLP_SENSITIVITY:
            raise HTTPException(
                status_code=400,
                detail={"error": {"code": "VALIDATION_ERROR", "message": "dlp_sensitivity must be low, medium, or high"}},
            )
        settings["dlp_sensitivity"] = body.dlp_sensitivity
    if body.jit_mode is not None:
        if body.jit_mode not in _JIT_MODES:
            raise HTTPException(
                status_code=400,
                detail={"error": {"code": "VALIDATION_ERROR", "message": "jit_mode must be off, log_only, or attest"}},
            )
        settings["jit_mode"] = body.jit_mode
    if body.anonymize_mode is not None:
        if body.anonymize_mode not in _ANONYMIZE_MODES:
            raise HTTPException(
                status_code=400,
                detail={"error": {"code": "VALIDATION_ERROR", "message": "anonymize_mode must be off or suggest"}},
            )
        settings["anonymize_mode"] = body.anonymize_mode
    if body.features is not None:
        settings["features"] = {**DEFAULT_FEATURES, **(settings.get("features") or {}), **body.features}
    if body.sensitive_domains is not None:
        settings["sensitive_domains"] = body.sensitive_domains
    if body.ai_allowlist is not None:
        settings["ai_allowlist"] = body.ai_allowlist
    if body.submit_mode is not None:
        if body.submit_mode not in _SUBMIT_MODES:
            raise HTTPException(status_code=400, detail={"error": {"code": "VALIDATION_ERROR", "message": "submit_mode must be observe, warn, or block"}})
        settings["submit_mode"] = body.submit_mode
    if body.block_threshold is not None:
        if body.block_threshold not in _BLOCK_THRESHOLDS:
            raise HTTPException(status_code=400, detail={"error": {"code": "VALIDATION_ERROR", "message": "block_threshold must be high or critical"}})
        settings["block_threshold"] = body.block_threshold
    if body.alert_email is not None:
        email = body.alert_email.strip()
        if email and ("@" not in email or "." not in email.split("@")[-1]):
            raise HTTPException(
                status_code=400,
                detail={"error": {"code": "VALIDATION_ERROR", "message": "alert_email must be a valid email address"}},
            )
        settings["alert_email"] = email
    if body.notify_on_critical is not None:
        settings["notify_on_critical"] = body.notify_on_critical
    if body.daily_digest is not None:
        settings["daily_digest"] = body.daily_digest
    settings["policy_version"] = f"pol_{int(datetime.utcnow().timestamp())}"
    org.settings = settings
    org.updated_at = datetime.utcnow()
    await org.save()
    bundle = _policy_bundle(org)
    s = org.settings or {}
    bundle["alert_email"] = s.get("alert_email") or ""
    return bundle


@router.get("/dlp-patterns")
async def list_dlp_patterns(admin: User = Depends(require_admin)):
    patterns = await DLPCustomPattern.find(DLPCustomPattern.org_id == admin.org_id).to_list()
    return {
        "patterns": [
            {
                "id": str(p.id),
                "name": p.name,
                "pattern": p.pattern,
                "severity": p.severity,
                "description": p.description,
                "is_active": p.is_active,
            }
            for p in patterns
        ]
    }


@router.post("/dlp-patterns", status_code=201)
async def create_dlp_pattern(body: DLPPatternCreate, admin: User = Depends(require_admin)):
    import re

    try:
        re.compile(body.pattern)
    except re.error as e:
        raise HTTPException(
            status_code=400,
            detail={"error": {"code": "INVALID_PATTERN", "message": str(e)}},
        )
    p = DLPCustomPattern(
        org_id=admin.org_id,
        name=body.name,
        pattern=body.pattern,
        severity=body.severity,
        description=body.description,
        created_by=admin.id,
    )
    await p.insert()
    return {"id": str(p.id), "name": p.name, "pattern": p.pattern, "severity": p.severity}


@router.delete("/dlp-patterns/{pattern_id}")
async def delete_dlp_pattern(pattern_id: str, admin: User = Depends(require_admin)):
    try:
        p = await DLPCustomPattern.get(PydanticObjectId(pattern_id))
    except Exception:
        raise HTTPException(status_code=404, detail={"error": {"code": "NOT_FOUND", "message": "Pattern not found"}})
    if not p or p.org_id != admin.org_id:
        raise HTTPException(status_code=404, detail={"error": {"code": "NOT_FOUND", "message": "Pattern not found"}})
    await p.delete()
    return {"deleted": True}


@router.put("/sensitive-domains")
async def update_sensitive_domains(body: dict, admin: User = Depends(require_admin)):
    org = _require_org(await Organization.get(admin.org_id))
    settings = dict(org.settings or {})
    settings["sensitive_domains"] = body.get("domains", [])
    org.settings = settings
    org.updated_at = datetime.utcnow()
    await org.save()
    return {"domains": settings["sensitive_domains"]}


@router.post("/regenerate-key")
async def regenerate_key(admin: User = Depends(require_admin)):
    org = _require_org(await Organization.get(admin.org_id))
    org.org_api_key = generate_org_api_key()
    org.updated_at = datetime.utcnow()
    await org.save()
    return {"org_api_key": org.org_api_key}
