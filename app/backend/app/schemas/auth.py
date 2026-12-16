from uuid import UUID

from pydantic import BaseModel, EmailStr, Field

from app.models.user import UserRole


class SignupRequest(BaseModel):
    roll_number: str = Field(min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    name: str = Field(default="", max_length=255)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshRequest(BaseModel):
    refresh_token: str


class InviteFacultyRequest(BaseModel):
    email: EmailStr
    name: str = Field(min_length=1, max_length=255)
    designation: str = Field(default="Lecturer", max_length=100)


class UserResponse(BaseModel):
    id: UUID
    name: str
    email: str
    role: UserRole
    email_verified: bool

    model_config = {"from_attributes": True}
