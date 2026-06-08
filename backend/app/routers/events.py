from datetime import date
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.event import Event, EventRsvp
from app.models.user import User, UserRole
from app.schemas.event import EventCreate, EventResponse
from app.utils.deps import get_current_user, require_roles

router = APIRouter(prefix="/events", tags=["events"])


def _event_response(event: Event, rsvp_count: int = 0) -> EventResponse:
    return EventResponse(
        id=event.id,
        title=event.title,
        description=event.description,
        speaker=event.speaker,
        date=event.date,
        start_time=event.start_time,
        end_time=event.end_time,
        venue=event.venue,
        created_by=event.created_by,
        target_semesters=event.target_semesters,
        target_batch=event.target_batch,
        rsvp_enabled=event.rsvp_enabled,
        created_at=event.created_at,
        rsvp_count=rsvp_count,
    )


@router.get("", response_model=list[EventResponse])
def list_events(
    upcoming_only: bool = True,
    db: Session = Depends(get_db),
):
    query = db.query(Event)
    if upcoming_only:
        query = query.filter(Event.date >= date.today())
    events = query.order_by(Event.date.asc()).all()

    result = []
    for event in events:
        count = db.query(func.count(EventRsvp.id)).filter(EventRsvp.event_id == event.id).scalar()
        result.append(_event_response(event, count or 0))
    return result


@router.post("", response_model=EventResponse, status_code=201)
def create_event(
    data: EventCreate,
    user: User = Depends(require_roles(UserRole.admin, UserRole.faculty)),
    db: Session = Depends(get_db),
):
    event = Event(
        title=data.title,
        description=data.description,
        speaker=data.speaker,
        date=data.date,
        start_time=data.start_time,
        end_time=data.end_time,
        venue=data.venue,
        created_by=user.id,
        target_semesters=data.target_semesters,
        target_batch=data.target_batch,
        rsvp_enabled=data.rsvp_enabled,
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return _event_response(event)


@router.post("/{event_id}/rsvp", status_code=201)
def rsvp_event(
    event_id: UUID,
    user: User = Depends(require_roles(UserRole.student)),
    db: Session = Depends(get_db),
):
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    if not event.rsvp_enabled:
        raise HTTPException(status_code=400, detail="RSVP not enabled for this event")

    existing = (
        db.query(EventRsvp)
        .filter(EventRsvp.event_id == event_id, EventRsvp.user_id == user.id)
        .first()
    )
    if existing:
        return {"message": "Already RSVP'd"}

    db.add(EventRsvp(event_id=event_id, user_id=user.id))
    db.commit()
    return {"message": "RSVP confirmed"}


@router.patch("/{event_id}/attend/{student_id}")
def mark_attendance(
    event_id: UUID,
    student_id: UUID,
    attended: bool = True,
    admin: User = Depends(require_roles(UserRole.admin)),
    db: Session = Depends(get_db),
):
    rsvp = (
        db.query(EventRsvp)
        .filter(EventRsvp.event_id == event_id, EventRsvp.user_id == student_id)
        .first()
    )
    if not rsvp:
        raise HTTPException(status_code=404, detail="RSVP not found")

    rsvp.attended = attended
    db.commit()
    return {"message": "Attendance updated", "attended": attended}
