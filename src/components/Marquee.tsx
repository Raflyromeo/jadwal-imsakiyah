import React from 'react';
import { MoonStar, Sparkles, Star, Heart } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export function Marquee() {
  const { t } = useLanguage();

  const phrases = [
    { text: t("mq1"), icon: <MoonStar className="w-5 h-5 text-emerald-500" />, style: "font-bold text-emerald-800 dark:text-emerald-300" },
    { text: t("mq2"), icon: <Heart className="w-4 h-4 text-teal-500" />, style: "font-semibold italic text-teal-700 dark:text-teal-400" },
    { text: t("mq3"), icon: <Star className="w-5 h-5 text-yellow-500" />, style: "font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300" },
    { text: t("mq4"), icon: <Sparkles className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />, style: "font-medium text-slate-700 dark:text-slate-300 uppercase tracking-widest border border-emerald-500/30 px-5 py-1.5 rounded-full bg-emerald-50/50 backdrop-blur-md dark:bg-emerald-950/30" },
    { text: t("mq5"), icon: <MoonStar className="w-5 h-5 text-teal-500 dark:text-teal-400" />, style: "font-bold font-amiri text-xl text-emerald-900 dark:text-emerald-100" }
  ];
  
  const items = [...phrases, ...phrases, ...phrases, ...phrases, ...phrases];

  return (
    <div className="relative w-full overflow-hidden bg-white/40 dark:bg-slate-950/40 py-6 border-y border-white/20 dark:border-slate-800/50 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 dark:from-slate-950 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 dark:from-slate-950 to-transparent z-10"></div>
      
      <div className="flex w-max animate-marquee items-center gap-12 px-6">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span className={`whitespace-nowrap ${item.style}`}>{item.text}</span>
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/50 backdrop-blur-md dark:bg-slate-900/60 border border-white/40 dark:border-slate-700/50 shadow-sm shrink-0">
              {item.icon}
            </span>
          </React.Fragment>
        ))}
         {items.map((item, i) => (
          <React.Fragment key={`dup-${i}`}>
            <span className={`whitespace-nowrap ${item.style}`}>{item.text}</span>
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/50 backdrop-blur-md dark:bg-slate-900/60 border border-white/40 dark:border-slate-700/50 shadow-sm shrink-0">
              {item.icon}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
