"""Seed database with admin accounts and sample student registry."""

from app.database import Base, SessionLocal, engine
from app.models.student_registry import StudentRegistry
from app.models.user import Batch, User, UserRole
from app.utils.security import hash_password

DEFAULT_PASSWORD = "ChangeMe123!"

ADMINS = [
    {"name": "Yousuf Ali", "email": "b62125458@gmail.com"},
    {"name": "Shahzad Fatima", "email": "shahzadfatima030@gmail.com"},
]

SAMPLE_STUDENTS = [
    ("BS-CP-24-M-01", 1, Batch.morning),
    ("BS-CP-24-M-02", 1, Batch.morning),
    ("BS-CP-24-E-01", 1, Batch.evening),
    ("BS-CP-23-M-01", 3, Batch.morning),
    ("BS-CP-23-E-01", 3, Batch.evening),
    ("1123 BE", 2, Batch.evening),
    ("0123 BM", 2, Batch.morning),
]


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        for admin_data in ADMINS:
            existing = db.query(User).filter(User.email == admin_data["email"]).first()
            if not existing:
                db.add(
                    User(
                        name=admin_data["name"],
                        email=admin_data["email"],
                        password_hash=hash_password(DEFAULT_PASSWORD),
                        role=UserRole.admin,
                        email_verified=True,
                    )
                )
                print(f"Created admin: {admin_data['email']}")

        for roll, semester, batch in SAMPLE_STUDENTS:
            existing = db.query(StudentRegistry).filter(StudentRegistry.roll_number == roll).first()
            if not existing:
                db.add(
                    StudentRegistry(
                        roll_number=roll,
                        semester=semester,
                        batch=batch,
                    )
                )

        db.commit()
        print("Seed complete.")
        print(f"Default admin password: {DEFAULT_PASSWORD}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
