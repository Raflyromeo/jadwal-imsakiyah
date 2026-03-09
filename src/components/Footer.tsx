import { Heart, Moon } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/60 bg-slate-950 py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
        <div className="flex items-center justify-center gap-2">
          <Moon className="w-5 h-5 text-emerald-400" />
          <span className="font-semibold text-white tracking-wide">Jadwal Imsakiyah</span>
        </div>
        
        <p className="text-slate-400 text-sm max-w-md leading-relaxed">
          Semoga aplikasi jadwal Imsakiyah ini bermanfaat untuk membimbing waktu ibadah harian Anda dengan presisi.
        </p>
        
        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-4">
          <span>Dibuat dengan</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
          <span>oleh Muhammad Rafly Romeo Nasution</span>
        </div>
        
        <div className="text-xs text-slate-600 mt-2">
          Sumber data: <a href="https://api.myquran.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">MyQuran API</a>
        </div>
      </div>
    </footer>
  );
}
