"use client";

import { useRouter } from "next/navigation";

export default function ActionButtons() {

  const router = useRouter();
const openChat = () => {
  router.push("/chat");
};

  const openComplaint = () => {
  window.open(
    "https://prathamdesh0830.app.n8n.cloud/form/4b6ec9ac-87de-4109-89a6-5765716645ef",
    "_blank"
  );
};

  return (

    <div className="flex gap-6 mt-10">

      <button
        onClick={openChat}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold"
      >
        Talk to AquaSentinel
      </button>

      <button
        onClick={openComplaint}
        className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-lg font-semibold"
      >
        Register Complaint
      </button>

    </div>

  );
} 