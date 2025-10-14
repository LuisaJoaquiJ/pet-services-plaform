from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.service_provider import ServiceProvider  # ← Corregido
from app.schemas.service import ServiceProviderResponse  # ← Corregido

router = APIRouter()

@router.get("/providers", response_model=List[ServiceProviderResponse])
def get_service_providers(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db)
):
    providers = db.query(ServiceProvider).offset(skip).limit(limit).all()
    return providers

@router.get("/providers/{provider_id}", response_model=ServiceProviderResponse)
def get_service_provider(provider_id: int, db: Session = Depends(get_db)):
    provider = db.query(ServiceProvider).filter(ServiceProvider.id == provider_id).first()
    if not provider:
        raise HTTPException(status_code=404, detail="Proveedor no encontrado")
    return provider