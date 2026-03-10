import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Languages, Menu, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "id" ? "en" : "id");
  };

  const toggleTheme = (e: React.MouseEvent) => {
    e.preventDefault();
    const doc = document as any;
    if (!doc.startViewTransition) {
      setTheme(theme === "dark" ? "light" : "dark");
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const isDark = theme === "dark";

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(isDark ? "light" : "dark");
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`
      ];

      document.documentElement.animate(
        {
          clipPath: isDark ? [...clipPath].reverse() : clipPath,
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: isDark ? "::view-transition-old(root)" : "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center pt-4 px-4 ${
        scrolled ? "pt-2" : "pt-6"
      }`}
    >
      <div
        className={`relative w-full max-w-6xl rounded-2xl border transition-all duration-300 flex justify-between items-center px-6 py-3 ${
          scrolled
            ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-emerald-500/20 dark:border-emerald-500/10 shadow-[0_8px_32px_rgba(16,185,129,0.15)]"
            : "bg-transparent border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center gap-2 group relative z-10 w-auto">
          <Moon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500 transition-colors shrink-0" />
          <span className="font-bold text-lg text-slate-800 dark:text-white tracking-wide truncate">Imsakiyah</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-1 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full p-1 border border-emerald-500/10 dark:border-emerald-500/20">
          <a href="#hero" onClick={(e) => scrollTo("hero", e)} className="px-5 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200">
            {t("beranda")}
          </a>
          <a href="#jadwal" onClick={(e) => scrollTo("jadwal", e)} className="px-5 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200">
            {t("jadwal")}
          </a>
          <a href="#faq" onClick={(e) => scrollTo("faq", e)} className="px-5 py-1.5 rounded-full text-sm font-medium transition-all hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200">
            {t("faq")}
          </a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors text-slate-700 dark:text-slate-300 flex items-center justify-center border border-slate-200/50 dark:border-slate-700/50"
            aria-label="Toggle Language"
          >
            <Languages className="w-4 h-4" />
            <span className="ml-1.5 text-xs font-bold uppercase">{language}</span>
          </button>
          
          {mounted && (
            <button
              onClick={toggleTheme}
              className="px-3 py-1.5 rounded-full hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-emerald-700 dark:text-emerald-400 p-2 hover:bg-emerald-500/10 rounded-lg transition-colors"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-24 left-4 right-4 bg-white/95 dark:bg-slate-900/95 border border-emerald-500/10 dark:border-emerald-500/20 rounded-2xl p-4 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 z-40 shadow-2xl">
          <div className="flex flex-col gap-2">
            <a href="#hero" className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200 hover:bg-emerald-500/10 text-base font-medium py-3 px-4 rounded-xl transition-all" onClick={(e) => scrollTo("hero", e)}>
              {t("beranda")}
            </a>
            <a href="#jadwal" className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200 hover:bg-emerald-500/10 text-base font-medium py-3 px-4 rounded-xl transition-all" onClick={(e) => scrollTo("jadwal", e)}>
              {t("jadwal")}
            </a>
            <a href="#faq" className="text-emerald-700 dark:text-emerald-300 hover:text-emerald-600 dark:hover:text-emerald-200 hover:bg-emerald-500/10 text-base font-medium py-3 px-4 rounded-xl transition-all" onClick={(e) => scrollTo("faq", e)}>
              {t("faq")}
            </a>
            
            <div className="h-[1px] bg-emerald-500/10 dark:bg-emerald-500/20 my-2"></div>
            
            <div className="flex items-center gap-4 px-4 py-2">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 py-2 text-slate-700 dark:text-slate-300"
              >
                <Languages className="w-5 h-5" />
                <span className="text-sm font-bold uppercase">{language}</span>
              </button>
              
              <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-700"></div>

              {mounted && (
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 py-2 text-slate-700 dark:text-slate-300"
                >
                  {theme === "dark" ? (
                    <><Sun className="w-5 h-5" /><span className="text-sm font-medium">Terang</span></>
                  ) : (
                    <><Moon className="w-5 h-5" /><span className="text-sm font-medium">Gelap</span></>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
