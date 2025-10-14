from fastapi import APIRouter
from app.api.v1.endpoints import pets, users, services, appointments, auth

api_router = APIRouter()

api_router.include_router(pets.router, prefix="/pets", tags=["Pets"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(services.router, prefix="/services", tags=["Services"])
api_router.include_router(appointments.router, prefix="/appointments", tags=["Appointments"])
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
