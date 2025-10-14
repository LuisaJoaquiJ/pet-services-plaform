from sqlalchemy import Column, Integer, String, ForeignKey
from app.core.database import Base
from sqlalchemy.orm import relationship

class Pet(Base):
    __tablename__ = "pets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100))
    species = Column(String(50))
    owner_id = Column(Integer, ForeignKey("users.id"))
    appointments = relationship("Appointment", back_populates="pet")
