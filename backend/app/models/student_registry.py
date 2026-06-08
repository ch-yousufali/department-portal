import uuid

from sqlalchemy import Enum, Integer, String, Uuid
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base
from app.models.user import Batch


class StudentRegistry(Base):
    """Pre-loaded roll numbers for signup validation."""

    __tablename__ = "student_registry"

    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    roll_number: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    semester: Mapped[int] = mapped_column(Integer)
    batch: Mapped[Batch] = mapped_column(Enum(Batch))
    program: Mapped[str] = mapped_column(String(100), default="BS Computational Physics")
