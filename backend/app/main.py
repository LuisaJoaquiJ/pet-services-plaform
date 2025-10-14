from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import Base, engine

# Importar modelos para que Base los registre
from app.models.user import User
from app.models.pet import Pet
from app.models.service import Service
from app.models.service_provider import ServiceProvider
from app.models.appointment import Appointment

# Crear las tablas automáticamente
Base.metadata.create_all(bind=engine)

# Crear app
app = FastAPI(
    title="Plataforma de Servicios para Mascotas",
    description="API para servicios de mascotas",
    version="1.0.0"
)

# CORS (desarrollo)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en producción limita esto
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 👇 Usar el enrutador centralizado
from app.api.v1.api import api_router
app.include_router(api_router, prefix="/api/v1")

# Endpoints básicos
@app.get("/")
def root():
    return {"message": "Bienvenido a la Plataforma de Servicios para Mascotas"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "Pet Services Platform"}
