from pydantic import BaseModel, EmailStr


class BusinessProfile(BaseModel):
    business_name: str
    owner_name: str
    email: EmailStr
    phone: str
    trade: str
    city: str
    service_area: str
    opening_hours: str
    notes: str | None = None

