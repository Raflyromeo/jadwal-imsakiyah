"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { HeroSection } from "@/components/HeroSection";
import { JadwalSection } from "@/components/JadwalSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-slate-950 min-h-screen text-slate-50 selection:bg-emerald-500/30 selection:text-emerald-200">
      <FloatingNavbar />
      
      <main className="relative z-10">
        <HeroSection />
        
        <div className="relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
          
          <JadwalSection />
        </div>
        
        <div className="relative">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-teal-900/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/3 -translate-x-1/3" />
          
          <FaqSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
