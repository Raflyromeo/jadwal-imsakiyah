import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Moon, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );
      gsap.fromTo(
        descRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.4 }
      );
      gsap.fromTo(
        ".hero-icon",
        { scale: 0, opacity: 0, rotation: -45 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: "back.out(1.5)", delay: 0.1 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToJadwal = () => {
    const element = document.getElementById("jadwal");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="hero" ref={heroRef} className="relative pt-32 pb-20 flex flex-col items-center justify-center min-h-[70vh] text-center px-4 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="hero-icon mb-6 relative">
        <Moon className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]" />
        <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -right-4 animate-pulse duration-1000" />
      </div>

      <h1 ref={titleRef} className="font-amiri text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
        {t("titlePrimary")} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400 dark:from-emerald-400 dark:to-teal-200">{t("titleHighlight")}</span>
      </h1>
      
      <p ref={descRef} className="text-slate-600 dark:text-slate-300 max-w-lg text-lg mb-10 leading-relaxed">
        {t("heroDesc")}
      </p>

      <button
        onClick={scrollToJadwal}
        className="group relative px-8 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-medium transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.2)] dark:shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:-translate-y-1"
      >
        <span className="relative z-10 flex items-center gap-2">
          {t("heroButton")}
        </span>
      </button>
    </section>
  );
}
