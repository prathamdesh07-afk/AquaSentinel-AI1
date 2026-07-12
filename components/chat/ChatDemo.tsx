import { Bot, User } from "lucide-react";

export default function ChatDemo() {
  return (
    <section className="bg-[#08111f] py-28">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold">
            AI ASSISTANT
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            Meet AquaSentinel AI
          </h2>

          <p className="text-gray-300 mt-8 leading-8 text-lg">
            AquaSentinel intelligently understands every water-related
            question and routes it to the correct AI agent,
            providing fast, accurate and reliable responses.
          </p>

    <a
  href="https://prathamdesh0830.app.n8n.cloud/webhook/2a9186f4-6ebf-4c79-b92d-bd276e38ac01/chat"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-block
    mt-10
    px-8
    py-4
    rounded-full
    bg-cyan-500
    hover:bg-cyan-600
    text-white
    font-semibold
    transition
  "
>
  🚀 Start AI Chat
</a>

        </div>

        {/* Right Side */}

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

          <div className="flex items-center gap-4 mb-8">

            <div className="bg-cyan-500 p-3 rounded-full">
              <Bot className="text-white" />
            </div>

            <div>

              <h3 className="text-white font-bold">
                AquaSentinel AI
              </h3>

              <p className="text-green-400 text-sm">
                ● Online
              </p>

            </div>

          </div>

          {/* User */}

          <div className="flex gap-4 mb-6">

            <div className="bg-gray-700 p-3 rounded-full">
              <User className="text-white" size={18} />
            </div>

            <div className="bg-slate-800 rounded-2xl px-5 py-4 text-white">
              My tap water smells bad. Is it safe to drink?
            </div>

          </div>

          {/* AI */}

          <div className="flex gap-4">

            <div className="bg-cyan-500 p-3 rounded-full">
              <Bot className="text-white" size={18} />
            </div>

            <div className="bg-cyan-500 rounded-2xl px-5 py-4 text-white leading-7">
              Based on your description, avoid drinking the
              water until its quality is verified.
              I recommend checking for discoloration,
              unusual odor, and contacting your local
              water authority if the issue persists.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}