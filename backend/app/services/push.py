import json
import logging

from pywebpush import webpush, WebPushException
from sqlalchemy.orm import Session

from app.config import settings
from app.models.push import PushSubscription
from app.models.user import User

logger = logging.getLogger(__name__)


def send_push_to_users(db: Session, users: list[User], title: str, body_preview: str) -> None:
    if not settings.vapid_private_key or not settings.vapid_public_key:
        logger.warning("VAPID keys not configured — skipping push notifications")
        return

    user_ids = [u.id for u in users]
    subscriptions = db.query(PushSubscription).filter(PushSubscription.user_id.in_(user_ids)).all()

    payload = json.dumps({"title": title, "body": body_preview[:100]})
    vapid_claims = {"sub": settings.vapid_subject}

    for sub in subscriptions:
        try:
            webpush(
                subscription_info=json.loads(sub.subscription_json),
                data=payload,
                vapid_private_key=settings.vapid_private_key,
                vapid_claims=vapid_claims,
            )
        except WebPushException:
            logger.exception("Push failed for subscription %s", sub.id)
