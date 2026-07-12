import StatusCard from "@/components/home/StatusCard";
import ActionButtons from "@/components/buttons/ActionButtons";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/hero-bg.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-900/45"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 grid lg:grid-cols-2 items-center">

        {/* Left Side */}
        <div className="max-w-2xl">
          <p className="text-cyan-400 font-semibold tracking-widest mb-6">
            AI POWERED WATER INTELLIGENCE
          </p>

          <h1 className="text-6xl font-bold text-white leading-tight">
            Protecting Every Drop.
            <br />
            Empowering Every Community.
          </h1>

          <p className="text-gray-300 text-xl mt-8">
            AquaSentinel helps communities monitor water quality,
            receive AI-powered guidance, report issues instantly,
            and promote sustainable water conservation.
          </p>

          <div className="mt-10">
            <ActionButtons />
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex justify-center">
          <StatusCard />
        </div>

      </div>
    </section>
  );
}