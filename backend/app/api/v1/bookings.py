from fastapi import APIRouter

from app.models.booking import Booking, BookingCreate
from app.services.email import send_booking_notification

router = APIRouter()

bookings: list[Booking] = []


@router.get("/bookings", response_model=list[Booking])
def list_bookings():
    return bookings


@router.post("/bookings", response_model=Booking)
def create_booking(payload: BookingCreate):
    booking = Booking(id=len(bookings) + 1, **payload.model_dump())
    bookings.append(booking)
    send_booking_notification(booking)
    return booking

