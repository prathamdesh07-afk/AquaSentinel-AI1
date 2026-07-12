import Navbar from "@/components/layout/Navbar";
import ActionButtons from "@/components/buttons/ActionButtons";
import StatusCard from "@/components/home/StatusCard";
import Features from "@/components/features/Features";
import Stats from "@/components/dashboard/Stats";
import Workflow from "@/components/workflow/workflow";
import Assistant from "@/components/ai/Assistant";
import Services from "@/components/services/services";
import Solutions from "@/components/solutions/Solutions";
import ChatDemo from "@/components/chat/ChatDemo";
import ChatWindow from "@/components/chatui/ChatWindow";

export default function Home() {
  return (
    <>
      <Navbar />

      <main
        className="min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-bg.png')",
        }}
      >
        {/* Dark Overlay */}
        <div className="min-h-screen bg-slate-950/70">
          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-8 pt-36 pb-24 grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Side */}
            <div>

              <p className="text-cyan-400 font-semibold tracking-[4px] uppercase mb-6">
                AI Powered Water Intelligence
              </p>

              <h1 className="text-6xl lg:text-7xl font-bold text-white leading-tight">
                Protecting Every Drop.
                <br />
                Empowering Every Community.
              </h1>

              <p className="text-xl text-gray-200 mt-8 max-w-xl leading-9">
                AquaSentinel helps communities monitor water quality,
                receive AI-powered guidance, report water issues instantly,
                and promote sustainable water conservation.
              </p>

              <div className="mt-10">
                <ActionButtons />
              </div>

            </div>

            {/* Right Side */}
            <div className="flex justify-center lg:justify-end">
              <StatusCard />
            </div>

          </section>
        </div>
      </main>

      {/* Features Section */}
      <Features />
      <Solutions/>
      <Stats />
      <Workflow />
      <Assistant />
      <Services />
      
      <ChatWindow />
    </>
  );
}