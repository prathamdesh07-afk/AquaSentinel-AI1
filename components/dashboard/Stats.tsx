import {
  Droplets,
  Users,
  AlertTriangle,
  Leaf,
  Heart,
} from "lucide-react";

const stats = [
  {
    icon: <Droplets size={36} />,
    number: "12,450+",
    label: "Water Quality Checks",
    color: "text-cyan-400",
  },
  {
    icon: <Users size={36} />,
    number: "8,320+",
    label: "Communities Empowered",
    color: "text-green-400",
  },
  {
    icon: <AlertTriangle size={36} />,
    number: "2,145+",
    label: "Complaints Resolved",
    color: "text-orange-400",
  },
  {
    icon: <Leaf size={36} />,
    number: "18.7M+",
    label: "Liters of Water Saved",
    color: "text-lime-400",
  },
  {
    icon: <Heart size={36} />,
    number: "25,000+",
    label: "Lives Positively Impacted",
    color: "text-pink-400",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Our Impact
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            AI-powered solutions helping communities protect every drop.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-8 text-center hover:scale-105 transition duration-300"
            >

              <div className={`${item.color} flex justify-center mb-5`}>
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-white">
                {item.number}
              </h3>

              <p className="text-gray-400 mt-3">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}