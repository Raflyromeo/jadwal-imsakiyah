import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageProvider";

export function FaqSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item",
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-24 max-w-3xl mx-auto px-6">
      <div className="text-center mb-12 faq-item">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-500/10 mb-4">
          <HelpCircle className="w-8 h-8 text-emerald-400" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 font-amiri">{t("faqTitle")}</h2>
        <p className="text-slate-600 dark:text-slate-400">{t("faqDesc")}</p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4faq-item">
        <AccordionItem value="item-1" className="bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl px-6 rounded-3xl faq-item border border-white/50 dark:border-slate-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.05)] overflow-hidden">
          <AccordionTrigger className="text-left font-semibold tracking-wide text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:no-underline py-5">
            {t("faq1Q")}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-6">
            {t("faq1A")}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl px-6 rounded-3xl faq-item border border-white/50 dark:border-slate-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.05)] overflow-hidden">
          <AccordionTrigger className="text-left font-semibold tracking-wide text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:no-underline py-5">
            {t("faq2Q")}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-6">
            {t("faq2A")}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" className="bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl px-6 rounded-3xl faq-item border border-white/50 dark:border-slate-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.05)] overflow-hidden">
          <AccordionTrigger className="text-left font-semibold tracking-wide text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:no-underline py-5">
            {t("faq3Q")}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-6">
            {t("faq3A")}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4" className="bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl px-6 rounded-3xl faq-item border border-white/50 dark:border-slate-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.05)] overflow-hidden">
          <AccordionTrigger className="text-left font-semibold tracking-wide text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:no-underline py-5">
            {t("faq4Q")}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-6">
            {t("faq4A")}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5" className="bg-white/40 dark:bg-slate-950/40 backdrop-blur-2xl px-6 rounded-3xl faq-item border border-white/50 dark:border-slate-800/50 shadow-[0_4px_24px_rgba(0,0,0,0.05)] overflow-hidden">
          <AccordionTrigger className="text-left font-semibold tracking-wide text-slate-800 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 hover:no-underline py-5">
            {t("faq5Q")}
          </AccordionTrigger>
          <AccordionContent className="text-slate-600 dark:text-slate-400 leading-relaxed pb-6">
            {t("faq5A")}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
