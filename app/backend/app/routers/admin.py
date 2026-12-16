from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import StudentProfile, User, UserRole
from app.schemas.auth import UserResponse
from app.utils.deps import require_roles

router = APIRouter(prefix="/admin", tags=["admin"])


class UserUpdateRequest(BaseModel):
    role: UserRole | None = None
    is_active: bool | None = None


class StudentListItem(BaseModel):
    id: UUID
    name: str
    email: str
    roll_number: str
    semester: int
    batch: str

    model_config = {"from_attributes": True}


@router.get("/users", response_model=list[UserResponse])
def list_users(admin: User = Depends(require_roles(UserRole.admin)), db: Session = Depends(get_db)):
    return db.query(User).order_by(User.created_at.desc()).all()


@router.patch("/users/{user_id}", response_model=UserResponse)
def update_user(
    user_id: UUID,
    data: UserUpdateRequest,
    admin: User = Depends(require_roles(UserRole.admin)),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if data.role == UserRole.admin:
        admin_count = db.query(User).filter(User.role == UserRole.admin, User.is_active == True).count()
        if admin_count >= 2 and user.role != UserRole.admin:
            raise HTTPException(status_code=400, detail="Maximum 2 admin accounts allowed")

    if data.role is not None:
        user.role = data.role
    if data.is_active is not None:
        user.is_active = data.is_active

    db.commit()
    db.refresh(user)
    return user


@router.get("/students", response_model=list[StudentListItem])
def list_students(admin: User = Depends(require_roles(UserRole.admin)), db: Session = Depends(get_db)):
    rows = (
        db.query(User, StudentProfile)
        .join(StudentProfile)
        .filter(User.role == UserRole.student)
        .order_by(StudentProfile.semester, StudentProfile.roll_number)
        .all()
    )
    return [
        StudentListItem(
            id=user.id,
            name=user.name,
            email=user.email,
            roll_number=profile.roll_number,
            semester=profile.semester,
            batch=profile.batch.value,
        )
        for user, profile in rows
    ]
