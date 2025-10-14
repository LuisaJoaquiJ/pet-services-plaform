from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/me")
def get_current_user():
    # Mock data - en producción obtendrías el usuario del token JWT
    return {
        "id": 1,
        "email": "demo@ejemplo.com",
        "full_name": "Usuario Demo",
        "phone": "+1234567890",
        "address": "Av. Principal 123, Ciudad",
        "created_at": "2024-01-01T00:00:00"
    }

@router.put("/me")
def update_current_user():
    return {"message": "Usuario actualizado correctamente"}

@router.get("/")
def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return users
