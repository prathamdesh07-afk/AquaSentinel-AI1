"use client";

import Link from "next/link";
import { Droplets } from "lucide-react";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-900/20 backdrop-blur-md border-b border-white/10">
<div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Droplets
            size={30}
            className="text-sky-600"
          />

          <div>
            <h1 className="text-xl font-bold text-sky-700">
              AquaSentinel
            </h1>

            <p className="text-xs text-slate-500">
              AI Water Intelligence
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-10 font-medium text-white/90 hover:text-cyan-400 transition-all duration-300">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">AI Assistant</a>
          <a href="#">About</a>
        </nav>

        {/* Button */}
<button className="
px-7
py-3
rounded-full
bg-white/10
backdrop-blur-md
border
border-white/20
text-white
font-semibold
hover:bg-cyan-500/20
hover:border-cyan-400
hover:shadow-lg
hover:shadow-cyan-500/30
transition-all
duration-300
">
  Try AI
</button>
        <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-200">

  <span>✔ AI Powered</span>

  <span>✔ Community Focused</span>

  <span>✔ Sustainable Water Solutions</span>

</div>

      </div>
    </header>
  );
}