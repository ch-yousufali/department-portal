from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field

from app.models.announcement import TargetBatch


class AnnouncementCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    body: str = Field(min_length=1)
    target_semesters: list[int] | None = None
    target_batch: TargetBatch = TargetBatch.all
    send_push: bool = True
    send_email: bool = True


class AnnouncementResponse(BaseModel):
    id: UUID
    title: str
    body: str
    created_by: UUID
    author_name: str = ""
    target_semesters: list[int] | None
    target_batch: TargetBatch
    send_push: bool
    send_email: bool
    created_at: datetime

    model_config = {"from_attributes": True}
