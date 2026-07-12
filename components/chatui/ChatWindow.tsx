"use client";

import { Bot, User, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

type ChatMessage = {
  sender: "user" | "ai";
  text: string;
};

export default function ChatWindow() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
text: `👋 Welcome to AquaSentinel AI
I'm your AI-powered Water Intelligence Assistant.
━━━━━━━━━━━━━━━━━━━━
💧 Water Safety
Check if your water is safe to drink.
🚰 Water Purification
Get purifier and filtration advice.
🌱 Water Conservation
Learn practical ways to save water.
📢 Complaint Registration
Report water supply issues quickly.
━━━━━━━━━━━━━━━━━━━━
Try asking:
• Is my tap water safe to drink?
• My tap water smells bad.
• Which purifier should I buy?
• Register a water complaint.`,
    },
  ]);

  const [loading, setLoading] = useState(false);

  const sessionId = useRef(uuidv4());

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);
    const clearChat = () => {
    setMessages([
      {
        sender: "ai",
        text: `🤖 Welcome to AquaSentinel AI

I'm your AI-powered Water Intelligence Assistant.

I can help you with:

💧 Water Safety
🚰 Water Purification
🌱 Water Conservation
📢 Complaint Registration

Try asking:

• Is my tap water safe to drink?
• My tap water smells bad.
• Which purifier should I buy?
• Register a water supply complaint.`,
      },
    ]);

    setMessage("");
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://prathamdesh0830.app.n8n.cloud/webhook/2a9186f4-6ebf-4c79-b92d-bd276e38ac01/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "sendMessage",
            sessionId: sessionId.current,
            chatInput: userMessage,
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: data.output || "No response received.",
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <section className="py-20 px-6 bg-slate-950 min-h-screen">
  <div className="max-w-5xl mx-auto">

    <h2 className="text-5xl font-bold text-white mb-4">
      Talk to AquaSentinel AI
    </h2>

    <p className="text-gray-400 mb-10">
      Ask questions about drinking water, purification,
      conservation and complaint registration.
    </p>

    <div className="bg-slate-900 rounded-3xl border border-cyan-500/20 shadow-2xl overflow-hidden">

      {/* Header */}

      <div className="bg-cyan-600 px-6 py-5 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="bg-white rounded-full p-3">
            <Bot className="text-cyan-600" />
          </div>

          <div>
            <h3 className="text-white font-bold text-xl">
              AquaSentinel AI
            </h3>

            <p className="text-cyan-100 text-sm">
              ● Online
            </p>
          </div>

        </div>

        <button
          onClick={clearChat}
          className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition"
        >
          New Chat
        </button>

      </div>

      {/* Chat Area */}

      <div className="h-[500px] overflow-y-auto p-8 space-y-6">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            {msg.sender === "ai" && (

              <div className="flex gap-3">

                <div className="bg-cyan-500 rounded-full p-3 h-fit">
                  <Bot
                    className="text-white"
                    size={18}
                  />
                </div>

                <div className="bg-slate-800 rounded-2xl p-5 max-w-xl border border-cyan-500/20 shadow-lg">

  <div className="flex items-center gap-2 mb-3">
    <Bot className="text-cyan-400" size={18} />
    <span className="text-cyan-400 font-semibold">
      AquaSentinel AI
    </span>
  </div>
<div
  className="
    text-gray-100
    whitespace-pre-line
    leading-8
    text-lg
    space-y-2
  "
>
  {msg.text}
</div>

</div>

              </div>

            )}

            {msg.sender === "user" && (

              <div className="flex gap-3 items-end">

                <div className="bg-blue-600 rounded-2xl px-5 py-4 text-white max-w-md">
                  {msg.text}
                </div>

                <div className="bg-gray-700 rounded-full p-3">
                  <User
                    className="text-white"
                    size={18}
                  />
                </div>

              </div>

            )}

          </div>

        ))} 
                {loading && (

          <div className="flex gap-3">

            <div className="bg-cyan-500 rounded-full p-3">
              <Bot
                className="text-white"
                size={18}
              />
            </div>

            <div className="bg-slate-800 rounded-2xl px-5 py-4 flex items-center gap-2">

              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>

              <span
                className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              ></span>

              <span
                className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              ></span>

            </div>

          </div>

        )}

        {messages.length === 1 && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

            <button
              onClick={() => setMessage("Is my tap water safe to drink?")}
              className="bg-slate-800 hover:bg-cyan-600 transition rounded-xl p-4 text-left text-gray-200 border border-slate-700"
            >
              💧 Is my tap water safe to drink?
            </button>

            <button
              onClick={() => setMessage("My tap water smells bad. What should I do?")}
              className="bg-slate-800 hover:bg-cyan-600 transition rounded-xl p-4 text-left text-gray-200 border border-slate-700"
            >
              🚰 My tap water smells bad
            </button>

            <button
              onClick={() => setMessage("How can I conserve water at home?")}
              className="bg-slate-800 hover:bg-cyan-600 transition rounded-xl p-4 text-left text-gray-200 border border-slate-700"
            >
              🌱 Water conservation tips
            </button>

            <button
              onClick={() => setMessage("I want to register a water complaint.")}
              className="bg-slate-800 hover:bg-cyan-600 transition rounded-xl p-4 text-left text-gray-200 border border-slate-700"
            >
              📢 Register a complaint
            </button>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>
            {/* Input Area */}

      <div className="border-t border-slate-700 p-5 flex gap-4">

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask about your water problem..."
          className="flex-1 bg-slate-800 rounded-xl px-5 py-4 text-white outline-none border border-slate-700 focus:border-cyan-500"
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-900 px-6 rounded-xl transition flex items-center justify-center"
        >
          <Send className="text-white" />
        </button>

      </div>

    </div>

  </div>

</section>

  );
}