import {
  ShieldCheck,
  Droplets,
  AlertTriangle,
  Leaf,
} from "lucide-react";

const services = [
  {
    icon: <ShieldCheck size={40} />,
    title: "Water Safety Advisor",
    description:
      "Analyze drinking water quality and receive AI-powered safety recommendations.",
  },
  {
    icon: <Droplets size={40} />,
    title: "Water Purification Advisor",
    description:
      "Find the best purification method based on water conditions and TDS.",
  },
  {
    icon: <AlertTriangle size={40} />,
    title: "Complaint Registration",
    description:
      "Report leakage, contamination or supply issues directly through AquaSentinel.",
  },
  {
    icon: <Leaf size={40} />,
    title: "Water Conservation Advisor",
    description:
      "Learn smart techniques to save water and build sustainable communities.",
  },
];

export default function Services() {
  return (
    <section className="bg-slate-950 py-28">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-white">
            AI Services
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
            AquaSentinel intelligently routes every request to the right AI
            agent, ensuring accurate and context-aware responses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-cyan-400 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl text-white font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {service.description}
              </p>

              <button className="mt-8 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white transition">
                Learn More
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}