import { Github, Instagram, Linkedin, MessageCircleHeart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "./LanguageProvider";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 px-6 max-w-xl mx-auto mt-12 mb-12">
      <Card className="border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm shadow-xl overflow-hidden relative group transition-all duration-300 hover:shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <CardHeader className="text-center pb-2 relative z-10 pt-10">
          <div className="mb-6 relative mx-auto w-fit">
            <div className="absolute inset-0 bg-emerald-500 blur-[40px] opacity-20 dark:opacity-30 rounded-full scale-110"></div>
            <img 
              src="/romeo.jpg" 
              alt="Muhammad Rafly Romeo Nasution" 
              className="w-32 h-32 object-cover rounded-full border-4 border-white dark:border-slate-800 shadow-lg relative z-10"
            />
          </div>
          <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white font-amiri">Muhammad Rafly Romeo Nasution</CardTitle>
          <CardDescription className="text-emerald-600 dark:text-emerald-400 font-medium tracking-wide text-sm mt-1 uppercase">
            {t("aboutRole")}
          </CardDescription>
        </CardHeader>

        <CardContent className="text-center relative z-10 pb-8 mt-4">
          <div className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700/50 mb-8 max-w-md mx-auto shadow-sm">
            <MessageCircleHeart className="w-5 h-5 text-rose-500 shrink-0" />
            <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-relaxed">
              {t("aboutFeedback")}
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-5">
            <a href="https://github.com/Raflyromeo" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-white/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-500/50 rounded-2xl transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://instagram.com/raflyromeo" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-white/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-500/50 rounded-2xl transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/muhammadraflyromeonasution/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-12 h-12 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-white/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-300 dark:hover:border-emerald-500/50 rounded-2xl transition-all shadow-sm hover:shadow-md hover:-translate-y-1">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
