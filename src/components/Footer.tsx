import { Heart, Moon, Github, Instagram, Linkedin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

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

  return (
    <footer className="w-full sticky bottom-0 z-30 mt-auto bg-white/70 dark:bg-slate-950/70 backdrop-blur-2xl border-t border-emerald-500/10 dark:border-emerald-500/20 pt-10 pb-6 px-6 shadow-[0_-8px_30px_rgba(16,185,129,0.08)]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/40 dark:to-slate-950/60 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 mb-10">
          
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800 dark:text-white tracking-wide">Imsakiyah</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-[280px] leading-relaxed">
              {t("footerDesc")}
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-start space-y-3">
            <h3 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-xs">{t("navTautan")}</h3>
            <div className="flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-2 text-sm text-emerald-700 dark:text-emerald-300 font-medium">
              <a href="#hero" onClick={(e) => scrollTo("hero", e)} className="hover:text-emerald-500 transition-colors">{t("beranda")}</a>
              <a href="#jadwal" onClick={(e) => scrollTo("jadwal", e)} className="hover:text-emerald-500 transition-colors">{t("jadwal")}</a>
              <a href="#faq" onClick={(e) => scrollTo("faq", e)} className="hover:text-emerald-500 transition-colors">{t("faq")}</a>
            </div>
          </div>

          <div className="flex flex-col items-center sm:items-start space-y-3 sm:col-span-2 md:col-span-1">
            <h3 className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-xs">{t("navSosial")}</h3>
            <div className="flex items-center gap-3">
              <a href="https://github.com/Raflyromeo" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/10 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 hover:bg-emerald-500/10 hover:-translate-y-1 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://instagram.com/raflyromeo" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/10 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 hover:bg-emerald-500/10 hover:-translate-y-1 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/muhammadraflyromeonasution/" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-xl border border-emerald-500/10 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 hover:bg-emerald-500/10 hover:-translate-y-1 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-emerald-500/10 dark:border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
            <span>{t("footerBuild")}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>Muhammad Rafly Romeo Nasution {year}</span>
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            {t("footerSource")} <a href="https://api.myquran.com" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors font-bold">MyQuran API</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
