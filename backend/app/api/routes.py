from fastapi import APIRouter

from app.api.v1 import bookings, business, chat

api_router = APIRouter()
api_router.include_router(business.router, tags=["business"])
api_router.include_router(bookings.router, tags=["bookings"])
api_router.include_router(chat.router, tags=["chat"])

