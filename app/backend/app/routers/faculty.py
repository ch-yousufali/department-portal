from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import FacultyProfile, User, UserRole
from app.schemas.faculty import FacultyResponse, FacultyUpdate
from app.utils.deps import get_current_user, require_roles

router = APIRouter(prefix="/faculty", tags=["faculty"])


def _to_faculty_response(user: User, profile: FacultyProfile) -> FacultyResponse:
    return FacultyResponse(
        id=user.id,
        name=user.name,
        email=user.email,
        designation=profile.designation,
        specialization=profile.specialization,
        subjects=profile.subjects,
        office_hours=profile.office_hours,
        research_interests=profile.research_interests,
        photo_url=profile.photo_url,
    )


@router.get("", response_model=list[FacultyResponse])
def list_faculty(db: Session = Depends(get_db)):
    users = db.query(User).filter(User.role == UserRole.faculty, User.is_active == True).all()
    result = []
    for user in users:
        if user.faculty_profile:
            result.append(_to_faculty_response(user, user.faculty_profile))
    return result


@router.get("/{faculty_id}", response_model=FacultyResponse)
def get_faculty(faculty_id: UUID, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == faculty_id, User.role == UserRole.faculty).first()
    if not user or not user.faculty_profile:
        raise HTTPException(status_code=404, detail="Faculty not found")
    return _to_faculty_response(user, user.faculty_profile)


@router.patch("/{faculty_id}", response_model=FacultyResponse)
def update_faculty(
    faculty_id: UUID,
    data: FacultyUpdate,
    user: User = Depends(require_roles(UserRole.faculty, UserRole.admin)),
    db: Session = Depends(get_db),
):
    if user.role == UserRole.faculty and user.id != faculty_id:
        raise HTTPException(status_code=403, detail="Can only update own profile")

    target = db.query(User).filter(User.id == faculty_id, User.role == UserRole.faculty).first()
    if not target or not target.faculty_profile:
        raise HTTPException(status_code=404, detail="Faculty not found")

    profile = target.faculty_profile
    updates = data.model_dump(exclude_unset=True)

    if "name" in updates:
        target.name = updates.pop("name")

    for key, value in updates.items():
        setattr(profile, key, value)

    db.commit()
    db.refresh(target)
    return _to_faculty_response(target, profile)
