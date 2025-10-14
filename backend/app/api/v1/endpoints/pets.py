from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import SessionLocal
from app.models.pet import Pet
from app.models.user import User

router = APIRouter(prefix="/pets", tags=["Pets"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Schema para las mascotas (normalmente estaría en schemas/pet.py)
from pydantic import BaseModel
from typing import Optional

class PetBase(BaseModel):
    name: str
    species: str
    breed: Optional[str] = None
    age: Optional[int] = None
    weight: Optional[float] = None

class PetCreate(PetBase):
    owner_id: int

class PetUpdate(BaseModel):
    name: Optional[str] = None
    species: Optional[str] = None
    breed: Optional[str] = None
    age: Optional[int] = None
    weight: Optional[float] = None

class PetResponse(PetBase):
    id: int
    owner_id: int

    class Config:
        orm_mode = True

@router.get("", response_model=List[PetResponse])
def get_pets(db: Session = Depends(get_db)):
    pets = db.query(Pet).all()
    return pets

@router.get("/{pet_id}", response_model=PetResponse)
def get_pet(pet_id: int, db: Session = Depends(get_db)):
    pet = db.query(Pet).filter(Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Mascota no encontrada")
    return pet

@router.post("", response_model=PetResponse)
def create_pet(pet: PetCreate, db: Session = Depends(get_db)):
    # Verificar que el dueño existe
    owner = db.query(User).filter(User.id == pet.owner_id).first()
    if not owner:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    
    # Crear la mascota
    db_pet = Pet(
        name=pet.name,
        species=pet.species,
        breed=pet.breed,
        age=pet.age,
        weight=pet.weight,
        owner_id=pet.owner_id
    )
    
    db.add(db_pet)
    db.commit()
    db.refresh(db_pet)
    return db_pet

@router.put("/{pet_id}", response_model=PetResponse)
def update_pet(pet_id: int, pet: PetUpdate, db: Session = Depends(get_db)):
    db_pet = db.query(Pet).filter(Pet.id == pet_id).first()
    if not db_pet:
        raise HTTPException(status_code=404, detail="Mascota no encontrada")
    
    # Actualizar campos si se proporcionan
    if pet.name is not None:
        db_pet.name = pet.name
    if pet.species is not None:
        db_pet.species = pet.species
    if pet.breed is not None:
        db_pet.breed = pet.breed
    if pet.age is not None:
        db_pet.age = pet.age
    if pet.weight is not None:
        db_pet.weight = pet.weight
    
    db.commit()
    db.refresh(db_pet)
    return db_pet

@router.delete("/{pet_id}")
def delete_pet(pet_id: int, db: Session = Depends(get_db)):
    db_pet = db.query(Pet).filter(Pet.id == pet_id).first()
    if not db_pet:
        raise HTTPException(status_code=404, detail="Mascota no encontrada")
    
    db.delete(db_pet)
    db.commit()
    return {"message": "Mascota eliminada correctamente"}