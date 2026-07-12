import {
  CheckCircle2,
} from "lucide-react";

export default function StatusCard() {
  return (
    <div className="
bg-white/10
backdrop-blur-xl
border
border-white/20
rounded-3xl
p-8
shadow-[0_0_40px_rgba(6,182,212,0.25)]
">

      <h2 className="text-4xl font-bold text-white mb-8">
        AquaSentinel Status
      </h2>

      <div className="space-y-6">

        <div className="flex items-center gap-4">
          <CheckCircle2 className="text-green-400" size={28} />
          <span className="text-white text-xl">
            AI Assistant Online
          </span>
        </div>

        <div className="flex items-center gap-4">
          <CheckCircle2 className="text-green-400" size={28} />
          <span className="text-white text-xl">
            Water Safety Active
          </span>
        </div>

        <div className="flex items-center gap-4">
          <CheckCircle2 className="text-green-400" size={28} />
          <span className="text-white text-xl">
            Complaint System Ready
          </span>
        </div>

        <div className="flex items-center gap-4">
          <CheckCircle2 className="text-green-400" size={28} />
          <span className="text-white text-xl">
            Conservation Advisor Available
          </span>
        </div>

      </div>
    </div>
  );
}