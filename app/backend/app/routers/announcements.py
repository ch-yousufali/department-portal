from uuid import UUID

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.announcement import Announcement, TargetBatch
from app.models.user import StudentProfile, User, UserRole
from app.schemas.announcement import AnnouncementCreate, AnnouncementResponse
from app.services.email import send_announcement_emails
from app.services.push import send_push_to_users
from app.services.targeting import get_targeted_students
from app.utils.deps import get_current_user, require_roles

router = APIRouter(prefix="/announcements", tags=["announcements"])


def _matches_student(announcement: Announcement, profile: StudentProfile) -> bool:
    if announcement.target_semesters and profile.semester not in announcement.target_semesters:
        return False
    if announcement.target_batch == TargetBatch.morning and profile.batch.value != "morning":
        return False
    if announcement.target_batch == TargetBatch.evening and profile.batch.value != "evening":
        return False
    return True


def _to_response(announcement: Announcement, author_name: str) -> AnnouncementResponse:
    return AnnouncementResponse(
        id=announcement.id,
        title=announcement.title,
        body=announcement.body,
        created_by=announcement.created_by,
        author_name=author_name,
        target_semesters=announcement.target_semesters,
        target_batch=announcement.target_batch,
        send_push=announcement.send_push,
        send_email=announcement.send_email,
        created_at=announcement.created_at,
    )


@router.get("", response_model=list[AnnouncementResponse])
def list_announcements(
    q: str | None = Query(default=None),
    semester: int | None = Query(default=None),
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(Announcement).order_by(Announcement.created_at.desc())

    if q:
        pattern = f"%{q}%"
        query = query.filter(Announcement.title.ilike(pattern) | Announcement.body.ilike(pattern))

    announcements = query.limit(100).all()
    author_ids = {a.created_by for a in announcements}
    authors = {u.id: u.name for u in db.query(User).filter(User.id.in_(author_ids)).all()}

    if user.role == UserRole.student and user.student_profile:
        profile = user.student_profile
        announcements = [a for a in announcements if _matches_student(a, profile)]
    elif semester:
        announcements = [a for a in announcements if not a.target_semesters or semester in a.target_semesters]

    return [_to_response(a, authors.get(a.created_by, "Unknown")) for a in announcements]


@router.get("/{announcement_id}", response_model=AnnouncementResponse)
def get_announcement(announcement_id: UUID, db: Session = Depends(get_db)):
    announcement = db.query(Announcement).filter(Announcement.id == announcement_id).first()
    if not announcement:
        raise HTTPException(status_code=404, detail="Announcement not found")
    author = db.query(User).filter(User.id == announcement.created_by).first()
    return _to_response(announcement, author.name if author else "Unknown")


@router.post("", response_model=AnnouncementResponse, status_code=201)
async def create_announcement(
    data: AnnouncementCreate,
    background_tasks: BackgroundTasks,
    user: User = Depends(require_roles(UserRole.admin, UserRole.faculty)),
    db: Session = Depends(get_db),
):
    announcement = Announcement(
        title=data.title,
        body=data.body,
        created_by=user.id,
        target_semesters=data.target_semesters,
        target_batch=data.target_batch,
        send_push=data.send_push,
        send_email=data.send_email,
    )
    db.add(announcement)
    db.commit()
    db.refresh(announcement)

    students = get_targeted_students(db, data.target_semesters, data.target_batch)

    if data.send_push:
        background_tasks.add_task(send_push_to_users, db, students, data.title, data.body)

    if data.send_email:
        emails = [s.email for s in students]
        background_tasks.add_task(send_announcement_emails, emails, data.title, data.body)

    return _to_response(announcement, user.name)
