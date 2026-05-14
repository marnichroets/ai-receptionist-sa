from pydantic import BaseModel


class ChatMessage(BaseModel):
    message: str
    customer_name: str | None = None


class ChatResponse(BaseModel):
    reply: str
    suggested_action: str = "collect_booking_details"

