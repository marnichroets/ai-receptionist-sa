from fastapi import APIRouter

from app.models.chat import ChatMessage, ChatResponse
from app.services.assistant import assistant

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat(payload: ChatMessage):
    return assistant.respond(payload)

