import { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export default function FeatureCard({
  title,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div
      className="
        group
        bg-white/5
        backdrop-blur-xl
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
      <div className="text-cyan-400 text-5xl mb-6">
        {icon}
      </div>

      <h2 className="text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="text-gray-300 mt-4 leading-7">
        {description}
      </p>
    </div>
  );
}