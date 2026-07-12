import SolutionCard from "./SolutionCard";

export default function Solutions() {
  return (
    <section className="bg-[#07111f] py-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[0.3em] font-semibold">
            OUR AI SOLUTIONS
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            AI That Protects Every Community
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            AquaSentinel combines artificial intelligence with water management
            to provide real-time guidance, complaint registration, purification
            advice and sustainable conservation recommendations.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <SolutionCard
            icon="🛡️"
            title="Water Safety"
            description="AI-powered analysis to identify water quality issues and provide instant safety guidance."
          />

          <SolutionCard
            icon="💧"
            title="Purification Advisor"
            description="Receive smart purification recommendations based on contamination and water conditions."
          />

          <SolutionCard
            icon="🚨"
            title="Complaint Registration"
            description="Report leaks, dirty water and supply issues directly through the AI assistant."
          />

          <SolutionCard
            icon="🌿"
            title="Water Conservation"
            description="Discover practical ways to save water and build a more sustainable community."
          />

        </div>

      </div>

    </section>
  );
}