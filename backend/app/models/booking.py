from datetime import date

from pydantic import BaseModel, EmailStr


class BookingCreate(BaseModel):
    customer_name: str
    customer_email: EmailStr
    customer_phone: str
    service_needed: str
    preferred_date: date
    preferred_time: str
    location: str
    notes: str | None = None


class Booking(BookingCreate):
    id: int
    status: str = "new"

