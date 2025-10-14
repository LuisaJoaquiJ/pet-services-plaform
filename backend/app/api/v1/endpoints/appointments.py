from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import SessionLocal
from app.models.appointment import Appointment
from app.models.pet import Pet
from app.models.service import Service
from app.models.user import User
from datetime import datetime

router = APIRouter(prefix="/appointments", tags=["Appointments"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Schema para las citas (normalmente estaría en schemas/appointment.py)
from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class AppointmentBase(BaseModel):
    pet_id: int
    service_id: int
    date: datetime

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    pet_id: Optional[int] = None
    service_id: Optional[int] = None
    date: Optional[datetime] = None

class AppointmentResponse(AppointmentBase):
    id: int
    user_id: int
    status: str = "pending"

    class Config:
        orm_mode = True

@router.get("", response_model=List[AppointmentResponse])
def get_appointments(db: Session = Depends(get_db)):
    appointments = db.query(Appointment).all()
    return appointments

@router.get("/{appointment_id}", response_model=AppointmentResponse)
def get_appointment(appointment_id: int, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    return appointment

@router.post("", response_model=AppointmentResponse)
def create_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db)):
    # Verificar que la mascota existe
    pet = db.query(Pet).filter(Pet.id == appointment.pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Mascota no encontrada")
    
    # Verificar que el servicio existe
    service = db.query(Service).filter(Service.id == appointment.service_id).first()
    if not service:
        raise HTTPException(status_code=404, detail="Servicio no encontrado")
    
    # Crear la cita
    db_appointment = Appointment(
        pet_id=appointment.pet_id,
        service_id=appointment.service_id,
        user_id=pet.owner_id,  # Asumiendo que la mascota tiene un owner_id
        date=appointment.date
    )
    
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@router.put("/{appointment_id}", response_model=AppointmentResponse)
def update_appointment(appointment_id: int, appointment: AppointmentUpdate, db: Session = Depends(get_db)):
    db_appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not db_appointment:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    
    # Actualizar campos si se proporcionan
    if appointment.pet_id is not None:
        # Verificar que la mascota existe
        pet = db.query(Pet).filter(Pet.id == appointment.pet_id).first()
        if not pet:
            raise HTTPException(status_code=404, detail="Mascota no encontrada")
        db_appointment.pet_id = appointment.pet_id
    
    if appointment.service_id is not None:
        # Verificar que el servicio existe
        service = db.query(Service).filter(Service.id == appointment.service_id).first()
        if not service:
            raise HTTPException(status_code=404, detail="Servicio no encontrado")
        db_appointment.service_id = appointment.service_id
    
    if appointment.date is not None:
        db_appointment.date = appointment.date
    
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@router.delete("/{appointment_id}")
def delete_appointment(appointment_id: int, db: Session = Depends(get_db)):
    db_appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not db_appointment:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    
    db.delete(db_appointment)
    db.commit()
    return {"message": "Cita eliminada correctamente"}

@router.patch("/{appointment_id}/confirm", response_model=AppointmentResponse)
def confirm_appointment(appointment_id: int, db: Session = Depends(get_db)):
    db_appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not db_appointment:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    
    db_appointment.status = "confirmed"
    db.commit()
    db.refresh(db_appointment)
    return db_appointment

@router.patch("/{appointment_id}/cancel", response_model=AppointmentResponse)
def cancel_appointment(appointment_id: int, db: Session = Depends(get_db)):
    db_appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not db_appointment:
        raise HTTPException(status_code=404, detail="Cita no encontrada")
    
    db_appointment.status = "cancelled"
    db.commit()
    db.refresh(db_appointment)
    return db_appointment