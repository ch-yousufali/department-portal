from datetime import date, datetime, time
from uuid import UUID

from pydantic import BaseModel, Field

from app.models.announcement import TargetBatch


class EventCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str = Field(min_length=1)
    speaker: str = ""
    date: date
    start_time: time
    end_time: time
    venue: str
    target_semesters: list[int] | None = None
    target_batch: TargetBatch = TargetBatch.all
    rsvp_enabled: bool = True


class EventResponse(BaseModel):
    id: UUID
    title: str
    description: str
    speaker: str
    date: date
    start_time: time
    end_time: time
    venue: str
    created_by: UUID
    target_semesters: list[int] | None
    target_batch: TargetBatch
    rsvp_enabled: bool
    created_at: datetime
    rsvp_count: int = 0

    model_config = {"from_attributes": True}
