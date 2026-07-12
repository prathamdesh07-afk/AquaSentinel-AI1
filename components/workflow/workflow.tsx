import {
  User,
  Bot,
  ShieldCheck,
  AlertTriangle,
  Leaf,
  Droplets,
  ArrowDown,
} from "lucide-react";

export default function Workflow() {
  return (
    <section className="bg-slate-950 py-28">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-white">
            How AquaSentinel AI Works
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            An intelligent AI Manager analyzes every request and automatically
            selects the most suitable AI agent.
          </p>
        </div>

        {/* User */}
        <div className="flex flex-col items-center">

          <div className="bg-cyan-600 p-6 rounded-full">
            <User size={42} className="text-white" />
          </div>

          <p className="text-white mt-4 font-semibold text-xl">
            User Request
          </p>

          <ArrowDown className="text-cyan-400 my-6" size={40} />

          {/* AI Manager */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl px-10 py-8 shadow-xl">
            <Bot size={48} className="text-white mx-auto" />

            <h3 className="text-white text-3xl font-bold mt-4 text-center">
              AquaSentinel AI Manager
            </h3>

            <p className="text-cyan-100 mt-3 text-center max-w-xl">
              Understands the question and routes it to the correct AI workflow.
            </p>
          </div>

          <ArrowDown className="text-cyan-400 my-8" size={40} />

          {/* Agents */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">

            <AgentCard
              icon={<ShieldCheck size={36} />}
              title="Water Safety"
            />

            <AgentCard
              icon={<Droplets size={36} />}
              title="Purification"
            />

            <AgentCard
              icon={<AlertTriangle size={36} />}
              title="Complaint"
            />

            <AgentCard
              icon={<Leaf size={36} />}
              title="Conservation"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

function AgentCard({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:border-cyan-400 transition">

      <div className="text-cyan-400 flex justify-center">
        {icon}
      </div>

      <h4 className="text-white text-xl mt-4 font-semibold">
        {title}
      </h4>

    </div>
  );
}