import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Languages } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "next-themes";

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "id" ? "en" : "id");
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[96%] max-w-3xl px-6 py-3 rounded-full flex items-center justify-between shadow-xl backdrop-blur-md ${
        scrolled ? "bg-white/80 dark:bg-black/60 border border-slate-200 dark:border-white/10" : "bg-transparent border-transparent"
      }`}
    >
      <Link href="/" className="flex items-center gap-2 group">
        <Moon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500 dark:group-hover:text-emerald-300 transition-colors" />
        <span className="font-semibold text-slate-800 dark:text-white tracking-wide">Imsakiyah</span>
      </Link>
      
      <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
        <a href="#hero" onClick={(e) => scrollTo("hero", e)} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          {t("beranda")}
        </a>
        <a href="#jadwal" onClick={(e) => scrollTo("jadwal", e)} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          {t("jadwal")}
        </a>
        <a href="#faq" onClick={(e) => scrollTo("faq", e)} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          {t("faq")}
        </a>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleLanguage}
          className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 flex items-center justify-center"
          aria-label="Toggle Language"
          title="Toggle Language"
        >
          <Languages className="w-4 h-4" />
          <span className="ml-1.5 text-xs font-bold uppercase">{language}</span>
        </button>
        
        {mounted && (
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        )}
      </div>
    </nav>
  );
}
