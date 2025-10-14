# models/appointment.py
from sqlalchemy import Column, Integer, ForeignKey, DateTime, String
from sqlalchemy.orm import relationship
from app.core.database import Base

class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    pet_id = Column(Integer, ForeignKey("pets.id"))
    provider_id = Column(Integer, ForeignKey("service_providers.id"))  # Relación corregida
    service_id = Column(Integer, ForeignKey("services.id")) 
    date = Column(DateTime)
    status = Column(String(200), default="pending")

    # Relaciones
    user = relationship("User", back_populates="appointments")
    pet = relationship("Pet", back_populates="appointments")
    provider = relationship("ServiceProvider", back_populates="appointments")
    service = relationship("Service", back_populates="appointments")
