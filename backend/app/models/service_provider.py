# models/service_provider.py
from sqlalchemy import Column, Integer, String, Float, Boolean, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class ServiceProvider(Base):
    __tablename__ = "service_providers"

    id = Column(Integer, primary_key=True, index=True)
    business_name = Column(String(255), nullable=False)
    description = Column(Text)
    services_offered = Column(String(500))
    address = Column(String(500))
    latitude = Column(Float)
    longitude = Column(Float)
    phone = Column(String(50))
    email = Column(String(255))
    hourly_rate = Column(Float)
    rating = Column(Float, default=0.0)
    review_count = Column(Integer, default=0)
    is_available = Column(Boolean, default=True)

    # Relación con citas
    appointments = relationship("Appointment", back_populates="provider")
