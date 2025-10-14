# models/user.py
from sqlalchemy import Column, Integer, String
from app.core.database import Base
from app.core.database import get_db
from sqlalchemy.orm import relationship


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(200), nullable=False)
    email = Column(String(200), unique=True, index=True, nullable=False)
    hashed_password = Column(String(200), nullable=False)
    appointments = relationship("Appointment", back_populates="user")  # plural aquí también

# models/user.py

