from pydantic import BaseModel
from typing import Optional, List

class ServiceProviderBase(BaseModel):
    business_name: str
    description: str
    services_offered: str
    address: str
    latitude: float
    longitude: float
    phone: str
    email: str
    hourly_rate: float

class ServiceProviderCreate(ServiceProviderBase):
    pass

class ServiceProviderResponse(ServiceProviderBase):
    id: int
    rating: float
    review_count: int
    is_available: bool

    class Config:
        from_attributes = True