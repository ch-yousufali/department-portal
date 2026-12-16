import json

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.models.push import PushSubscription
from app.models.user import User
from app.utils.deps import get_current_user

router = APIRouter(prefix="/push", tags=["push"])


class PushSubscribeRequest(BaseModel):
    subscription: dict


@router.get("/vapid-public-key")
def vapid_public_key():
    return {"publicKey": settings.vapid_public_key}


@router.post("/subscribe", status_code=201)
def subscribe(
    data: PushSubscribeRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    existing = db.query(PushSubscription).filter(PushSubscription.user_id == user.id).first()
    sub_json = json.dumps(data.subscription)

    if existing:
        existing.subscription_json = sub_json
    else:
        db.add(PushSubscription(user_id=user.id, subscription_json=sub_json))

    db.commit()
    return {"message": "Subscribed"}
