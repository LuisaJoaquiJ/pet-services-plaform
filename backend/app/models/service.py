from sqlalchemy import Column, Integer, String, Float, Text
from app.core.database import Base
from sqlalchemy.orm import relationship

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    price = Column(Float, nullable=False)
    category = Column(String(50))
    appointments = relationship("Appointment", back_populates="service")
