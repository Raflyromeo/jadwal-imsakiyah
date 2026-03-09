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

export function FaqSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
        <h2 className="text-3xl font-bold text-white mb-2 font-amiri">Tanya Jawab</h2>
        <p className="text-slate-400">Pertanyaan umum seputar jadwal Imsakiyah</p>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-4faq-item">
        <AccordionItem value="item-1" className="border-slate-800 bg-slate-900/50 backdrop-blur-sm px-6 rounded-2xl faq-item">
          <AccordionTrigger className="text-left text-white hover:text-emerald-400 hover:no-underline">
            Dari mana sumber data jadwal sholat ini?
          </AccordionTrigger>
          <AccordionContent className="text-slate-400 leading-relaxed">
            Data jadwal sholat ini bersumber dari API publik MyQuran, yang mengambil data resmi dari Kementerian Agama Republik Indonesia (Kemenag RI).
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2" className="border-slate-800 bg-slate-900/50 backdrop-blur-sm px-6 rounded-2xl faq-item">
          <AccordionTrigger className="text-left text-white hover:text-emerald-400 hover:no-underline">
            Apakah jadwal ini berlaku untuk seluruh Indonesia?
          </AccordionTrigger>
          <AccordionContent className="text-slate-400 leading-relaxed">
            Ya, Anda dapat mencari berdasarkan kota atau kabupaten di seluruh Indonesia. Pastikan mencari nama kota yang sesuai dengan data Kemenag.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3" className="border-slate-800 bg-slate-900/50 backdrop-blur-sm px-6 rounded-2xl faq-item">
          <AccordionTrigger className="text-left text-white hover:text-emerald-400 hover:no-underline">
            Mengapa waktu Imsak dan Subuh berbeda?
          </AccordionTrigger>
          <AccordionContent className="text-slate-400 leading-relaxed">
            Waktu Imsak ditetapkan sekitar 10 menit sebelum waktu Subuh sebagai kehati-hatian (احتياط) agar orang yang berpuasa sempat bersiap-siap dan menghentikan puasanya tepat sebelum azan Subuh berkumandang.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}
