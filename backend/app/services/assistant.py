from app.models.chat import ChatMessage, ChatResponse


class ReceptionistAssistant:
    def respond(self, payload: ChatMessage) -> ChatResponse:
        name = payload.customer_name or "there"
        return ChatResponse(
            reply=(
                f"Hi {name}, thanks for contacting us. I can help answer basic "
                "questions and collect booking details. What service do you need?"
            )
        )


assistant = ReceptionistAssistant()

