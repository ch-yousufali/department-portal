from uuid import UUID

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.student_registry import StudentRegistry
from app.models.user import FacultyProfile, StudentProfile, User, UserRole
from app.schemas.auth import (
    InviteFacultyRequest,
    LoginRequest,
    RefreshRequest,
    SignupRequest,
    TokenResponse,
    UserResponse,
)
from app.services.email import send_email
from app.utils.deps import get_current_user, require_roles
from app.utils.security import (
    create_access_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def signup(data: SignupRequest, db: Session = Depends(get_db)):
    roll = data.roll_number.strip().upper()
    registry = db.query(StudentRegistry).filter(StudentRegistry.roll_number == roll).first()
    if not registry:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Roll number not found. Contact department office.",
        )

    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already registered")

    user = User(
        name=data.name or roll,
        email=data.email,
        password_hash=hash_password(data.password),
        role=UserRole.student,
        email_verified=True,  # MVP: skip email verification; enable in production
    )
    db.add(user)
    db.flush()

    profile = StudentProfile(
        user_id=user.id,
        roll_number=roll,
        semester=registry.semester,
        batch=registry.batch,
        program=registry.program,
    )
    db.add(profile)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=TokenResponse)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account deactivated")

    return TokenResponse(
        access_token=create_access_token(user.id, user.role.value),
        refresh_token=create_refresh_token(user.id),
    )


@router.post("/refresh", response_model=TokenResponse)
def refresh(data: RefreshRequest, db: Session = Depends(get_db)):
    payload = decode_token(data.refresh_token)
    if not payload or payload.get("type") != "refresh":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    user = db.query(User).filter(User.id == UUID(payload["sub"])).first()
    if not user or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

    return TokenResponse(
        access_token=create_access_token(user.id, user.role.value),
        refresh_token=create_refresh_token(user.id),
    )


@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)):
    return user


@router.post("/invite-faculty", status_code=status.HTTP_201_CREATED)
async def invite_faculty(
    data: InviteFacultyRequest,
    background_tasks: BackgroundTasks,
    admin: User = Depends(require_roles(UserRole.admin)),
    db: Session = Depends(get_db),
):
    if db.query(User).filter(User.email == data.email).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already exists")

    temp_password = "SetPasswordOnFirstLogin!"
    user = User(
        name=data.name,
        email=data.email,
        password_hash=hash_password(temp_password),
        role=UserRole.faculty,
        email_verified=True,
    )
    db.add(user)
    db.flush()
    db.add(FacultyProfile(user_id=user.id, designation=data.designation))
    db.commit()

    invite_body = (
        f"Hello {data.name},\n\n"
        f"You have been invited to the CHEP Department Portal as {data.designation}.\n"
        f"Login at the portal with this email and temporary password: {temp_password}\n"
        f"Please change your password after first login."
    )
    background_tasks.add_task(send_email, data.email, "CHEP Portal — Faculty Invitation", invite_body)

    return {"message": "Faculty invited", "email": data.email}
