from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class FacultyResponse(BaseModel):
    id: UUID
    name: str
    email: EmailStr
    designation: str
    specialization: str
    subjects: list[str] | None
    office_hours: str
    research_interests: str
    photo_url: str

    model_config = {"from_attributes": True}


class FacultyUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=255)
    designation: str | None = Field(default=None, max_length=100)
    specialization: str | None = Field(default=None, max_length=255)
    subjects: list[str] | None = None
    office_hours: str | None = Field(default=None, max_length=255)
    research_interests: str | None = None
    photo_url: str | None = Field(default=None, max_length=500)
