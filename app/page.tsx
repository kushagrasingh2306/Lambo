"use client";

import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen text-white selection:bg-bright-gold selection:text-black">
      <Navbar />

      {/* Scroll Container */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Canvas Layer - Z-Index 0 */}
          <div className="absolute inset-0 z-0">
            <ZondaScrollCanvas scrollYProgress={scrollYProgress} />
          </div>

          {/* HUD Layer - Z-Index 10 */}
          <div className="absolute inset-0 z-10">
            <ZondaExperience scrollYProgress={scrollYProgress} />
          </div>
        </div>
      </section>

      {/* Footer / Subsequent Content */}
      <div className="relative z-20 bg-pagani-black py-20 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-50 hover:opacity-100 transition-opacity duration-500">
          <p className="font-rajdhani text-sm text-gray-400">
            © {new Date().getFullYear()} Automobili Lamborghini S.p.A.
          </p>
          <div className="font-orbitron text-xs tracking-widest text-gray-500">
            FUEL CONSUMPTION AND EMISSION VALUES OF ALL MODELS
          </div>
        </div>
      </div>
    </main>
  );
}
