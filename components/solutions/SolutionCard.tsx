interface SolutionCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function SolutionCard({
  icon,
  title,
  description,
}: SolutionCardProps) {
  return (
    <div
      className="
      bg-white/10
      backdrop-blur-xl
      border border-white/20
      rounded-3xl
      p-8
      hover:scale-105
      hover:border-cyan-400
      transition-all
      duration-300
      shadow-xl
      "
    >
      <div className="text-5xl mb-5">
        {icon}
      </div>

      <h3 className="text-2xl font-bold text-white mb-4">
        {title}
      </h3>

      <p className="text-gray-300 leading-7">
        {description}
      </p>

      <button
        className="
        mt-6
        text-cyan-400
        hover:text-white
        transition
        "
      >
        Learn More →
      </button>
    </div>
  );
}