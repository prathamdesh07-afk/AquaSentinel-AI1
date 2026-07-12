import {
  Droplets,
  ShieldCheck,
  Leaf,
  Bot,
  AlertTriangle,
  BarChart3,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
<section className="relative bg-[#07111F] py-24 overflow-hidden">
<div
  className="
    group
    bg-white/5
    backdrop-blur-md
    border
    border-white/10
    rounded-3xl
    p-8
    transition-all
    duration-300
    hover:-translate-y-3
    hover:border-cyan-400
    hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
  "
>
        <h2 className="text-5xl font-bold text-white text-center">
          Everything Needed For Smarter Water Management
        </h2>

        <p className="text-gray-400 text-center mt-6 max-w-3xl mx-auto">
          AquaSentinel combines AI, community reporting, and intelligent
          monitoring to protect water resources and improve public health.
        </p>
<div className="text-center mb-16">

<h2 className="text-2xl font-semibold text-white mb-4">
Everything You Need
</h2>

<p className="text-cyan-400 mt-4 uppercase tracking-[6px]">
AI Powered Water Solutions
</p>

<p className="text-gray-300 leading-8">
AquaSentinel combines AI monitoring, intelligent purification advice,
community reporting, and conservation guidance into one smart platform.
</p>

</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          <FeatureCard
            icon={<ShieldCheck size={45} />}
            title="Water Safety"
            description="Monitor drinking water quality with AI-powered recommendations."
          />

          <FeatureCard
            icon={<Bot size={45} />}
            title="AI Purification"
            description="Receive intelligent purification advice for every household."
          />

          <FeatureCard
            icon={<AlertTriangle size={45} />}
            title="Complaint Registration"
            description="Report leakage, contamination and supply issues instantly."
          />

          <FeatureCard
            icon={<Leaf size={45} />}
            title="Water Conservation"
            description="Discover smart conservation techniques to save every drop."
          />

          <FeatureCard
            icon={<BarChart3 size={45} />}
            title="Live Analytics"
            description="Visualize water quality and complaint statistics in real time."
          />

          <FeatureCard
            icon={<Droplets size={45} />}
            title="Community Impact"
            description="Empower communities with cleaner water and healthier living."
          />

        </div>

      </div>

    </section>
  );
}