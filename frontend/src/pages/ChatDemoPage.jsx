import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { sendChatMessage } from "../lib/api.js";

export default function ChatDemoPage() {
  const [messages, setMessages] = useState([
    { from: "assistant", text: "Hi, thanks for contacting us. What service do you need help with?" }
  ]);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = formData.get("message");
    if (!message) return;
    const nextMessages = [...messages, { from: "customer", text: message }];
    setMessages(nextMessages);
    event.currentTarget.reset();

    try {
      const response = await sendChatMessage(message);
      setMessages([...nextMessages, { from: "assistant", text: response.reply }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          from: "assistant",
          text: "I can help collect the booking details. What area are you in, and what date works best?"
        }
      ]);
    }
  }

  return (
    <section>
      <PageHeader
        eyebrow="Customer chat demo"
        title="See the receptionist flow"
        description="This placeholder shows the intended customer experience before a real AI provider is connected."
      />
      <div className="chat-panel">
        <div className="chat-thread">
          {messages.map((message, index) => (
            <p className={message.from === "assistant" ? "bubble assistant" : "bubble customer"} key={`${message.from}-${index}`}>
              {message.text}
            </p>
          ))}
        </div>
        <form className="chat-input" onSubmit={handleSubmit}>
          <input name="message" placeholder="Type a customer message..." aria-label="Customer message" />
          <button className="primary-button" type="submit">Send</button>
        </form>
      </div>
    </section>
  );
}
