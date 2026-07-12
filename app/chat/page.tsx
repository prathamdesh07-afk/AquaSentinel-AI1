import Navbar from "@/components/layout/Navbar";
import ChatWindow from "@/components/chatui/ChatWindow";

export default function ChatPage() {
  return (
    <>
      <main className="min-h-screen bg-slate-950 pt-28 pb-16">

        <div className="max-w-7xl mx-auto px-6">

          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold">
            AI ASSISTANT
          </p>

          <h1 className="text-5xl font-bold text-white mt-4">
            Talk to AquaSentinel AI
          </h1>

          <p className="text-gray-400 mt-5 max-w-3xl text-lg">
            Ask questions about water quality, purification,
            conservation, or complaint registration.
          </p>

          <div className="mt-10">
            <ChatWindow />
          </div>

        </div>

      </main>
    </>
  );
}