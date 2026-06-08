from sqlalchemy.orm import Session

from app.models.announcement import TargetBatch
from app.models.user import Batch, StudentProfile, User, UserRole


def get_targeted_students(
    db: Session,
    target_semesters: list[int] | None,
    target_batch: TargetBatch,
) -> list[User]:
    query = (
        db.query(User)
        .join(StudentProfile)
        .filter(User.role == UserRole.student, User.is_active == True, User.email_verified == True)
    )

    if target_semesters:
        query = query.filter(StudentProfile.semester.in_(target_semesters))

    if target_batch == TargetBatch.morning:
        query = query.filter(StudentProfile.batch == Batch.morning)
    elif target_batch == TargetBatch.evening:
        query = query.filter(StudentProfile.batch == Batch.evening)

    return query.all()
