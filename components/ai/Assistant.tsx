import {
  Bot,
  ShieldCheck,
  Droplets,
  AlertTriangle,
  Leaf,
} from "lucide-react";

export default function Assistant() {
  return (
    <section className="bg-slate-900 py-28">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <div className="w-24 h-24 rounded-full bg-cyan-500 flex items-center justify-center mb-8">
            <Bot size={50} className="text-white" />
          </div>

          <h2 className="text-5xl font-bold text-white">
            Meet AquaSentinel AI
          </h2>

          <p className="text-gray-400 mt-6 text-lg leading-8">
            AquaSentinel is an intelligent AI assistant powered by multiple
            specialized agents. Every question is automatically routed to the
            right expert, ensuring fast and accurate responses.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-10">

            <Feature icon={<ShieldCheck />} title="Water Safety" />
            <Feature icon={<Droplets />} title="Purification" />
            <Feature icon={<AlertTriangle />} title="Complaint" />
            <Feature icon={<Leaf />} title="Conservation" />

          </div>

        </div>

        {/* Right Side */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center">
              <Bot className="text-white" />
            </div>

            <div>
              <h3 className="text-white font-semibold">
                AquaSentinel AI
              </h3>

              <p className="text-green-400 text-sm">
                Online
              </p>
            </div>

          </div>

          <div className="mt-8 space-y-4">

            <div className="bg-slate-800 rounded-xl p-4 text-white ml-auto max-w-xs">
              Is my tap water safe to drink?
            </div>

            <div className="bg-cyan-600 rounded-xl p-4 text-white max-w-sm">
              Based on your symptoms and water description,
              I recommend checking the TDS level and avoiding
              consumption until the water quality is verified.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function Feature({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4 border border-white/10">

      <div className="text-cyan-400">
        {icon}
      </div>

      <p className="text-white font-medium">
        {title}
      </p>

    </div>
  );
}