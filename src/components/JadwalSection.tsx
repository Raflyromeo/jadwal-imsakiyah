import { useState, useEffect, useRef } from "react";
import type { KotaItem, JadwalHariIni } from "@/types/imsakiyah";
import { 
  Search, 
  MapPin, 
  Calendar, 
  MoonStar, 
  Sunrise, 
  Sun, 
  SunMedium, 
  Sunset, 
  CloudMoon, 
  Moon, 
  Loader2, 
  AlertCircle
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./LanguageProvider";

const WAKTU_ICONS: Record<string, React.ReactNode> = {
  imsak: <MoonStar className="w-8 h-8" />,
  subuh: <CloudMoon className="w-8 h-8" />,
  terbit: <Sunrise className="w-8 h-8" />,
  dhuha: <SunMedium className="w-8 h-8" />,
  dzuhur: <Sun className="w-8 h-8" />,
  ashar: <Sunset className="w-8 h-8" />,
  maghrib: <MoonStar className="w-8 h-8" />,
  isya: <Moon className="w-8 h-8" />,
};

const WAKTU_LABELS: Record<string, string> = {
  imsak: "Imsak",
  subuh: "Subuh",
  terbit: "Terbit",
  dhuha: "Dhuha",
  dzuhur: "Dzuhur",
  ashar: "Ashar",
  maghrib: "Maghrib",
  isya: "Isya",
};

function getCurrentWaktu(jadwal: JadwalHariIni["jadwal"]): string | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const waktuOrder = ["imsak", "subuh", "terbit", "dhuha", "dzuhur", "ashar", "maghrib", "isya"];
  const times = waktuOrder.map((key) => {
    const [h, m] = jadwal[key as keyof typeof jadwal].split(":").map(Number);
    return { key, minutes: h * 60 + m };
  });

  for (let i = times.length - 1; i >= 0; i--) {
    if (currentMinutes >= times[i].minutes) {
      if (i < times.length - 1) {
        return times[i + 1].key;
      }
      return null;
    }
  }

  return times[0].key;
}

export function JadwalSection() {
  const [query, setQuery] = useState("");
  const [kotaList, setKotaList] = useState<KotaItem[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedKota, setSelectedKota] = useState<KotaItem | null>(null);
  const [jadwal, setJadwal] = useState<JadwalHariIni | null>(null);
  const [jadwalBulanIni, setJadwalBulanIni] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const { t } = useLanguage();
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setKotaList([]);
      setShowDropdown(false);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const res = await fetch(`/api/kota?keyword=${encodeURIComponent(query)}`);
        const data = await res.json();
        if (data.success && Array.isArray(data.data)) {
          setKotaList(data.data);
          setShowDropdown(true);
        } else {
          setKotaList([]);
          setShowDropdown(true);
        }
      } catch {
        setKotaList([]);
      } finally {
        setSearchLoading(false);
      }
    }, 350);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    if (jadwal && cardsRef.current) {
      gsap.fromTo(
        ".jadwal-card-anim",
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.5, 
          stagger: 0.05, 
          ease: "power2.out"
        }
      );
    }
  }, [jadwal]);

  async function handleSelectKota(kota: KotaItem) {
    setSelectedKota(kota);
    setQuery(kota.lokasi);
    setShowDropdown(false);
    setLoading(true);
    setError("");
    setJadwal(null);
    setJadwalBulanIni([]);

    try {
      const res = await fetch(`/api/jadwal/${kota.id}`);
      const data = await res.json();
      if (data.success && data.data) {
        setJadwal(data.data);
      } else {
        setError(data.message || t("errorJadwal"));
      }

      const now = new Date();
      const currentYear = now.getFullYear().toString();
      const currentMonth = (now.getMonth() + 1).toString().padStart(2, '0');
      const resBulan = await fetch(`/api/jadwal/${kota.id}/${currentYear}/${currentMonth}`);
      const dataBulan = await resBulan.json();
      if (dataBulan.success && dataBulan.data?.jadwal) {
        setJadwalBulanIni(dataBulan.data.jadwal);
      }

    } catch {
      setError(t("errorJadwal"));
    } finally {
      setLoading(false);
    }
  }

  const nextWaktu = jadwal ? getCurrentWaktu(jadwal.jadwal) : null;

  return (
    <section id="jadwal" ref={sectionRef} className="py-20 px-6 max-w-5xl mx-auto min-h-screen flex flex-col items-center">
      
      <div className="w-full max-w-2xl mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 font-amiri">{t("searchTitle")}</h2>
          <p className="text-slate-600 dark:text-slate-400">{t("searchDesc")}</p>
        </div>

        <div className="relative" ref={dropdownRef}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <Input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedKota(null);
              }}
              onFocus={() => {
                if (kotaList.length > 0) setShowDropdown(true);
              }}
              className="w-full pl-12 pr-4 py-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/50 dark:border-slate-800/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 rounded-full focus-visible:ring-emerald-500/50 focus-visible:border-emerald-500"
            />
          </div>

          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/50 dark:border-slate-800/50 rounded-3xl shadow-[0_16px_40px_rgba(0,0,0,0.1)] overflow-hidden z-50 max-h-[300px] overflow-y-auto custom-scrollbar">
              {searchLoading ? (
                <div className="flex items-center justify-center p-6 text-slate-500 gap-2">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                  <span>{t("searchLoading")}</span>
                </div>
              ) : kotaList.length > 0 ? (
                <div className="py-2">
                  {kotaList.map((kota) => (
                    <button
                      key={kota.id}
                      onClick={() => handleSelectKota(kota)}
                      className="w-full text-left px-6 py-4 hover:bg-white/80 dark:hover:bg-slate-800/80 transition-all flex items-center gap-3 group border-b border-slate-200/30 dark:border-slate-700/30 last:border-0"
                    >
                      <MapPin className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                      <span className="text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white">{kota.lokasi}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-slate-500">
                  {t("searchNotFound")}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500 dark:text-slate-400">
          <Loader2 className="w-10 h-10 animate-spin text-emerald-500 mb-4" />
          <p>{t("loadingJadwal")}</p>
        </div>
      )}

      {error && (
        <div className="flex flex-col items-center justify-center py-10 px-6 text-center bg-red-500/10 dark:bg-red-500/20 backdrop-blur-xl border border-red-500/20 dark:border-red-500/30 shadow-lg rounded-3xl max-w-lg w-full text-red-600 dark:text-red-400 gap-3">
          <AlertCircle className="w-8 h-8" />
          <p>{error}</p>
        </div>
      )}

      {jadwal && !loading && (
        <div className="w-full flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <div className="flex items-center gap-2 px-6 py-2.5 bg-white/50 dark:bg-slate-900/50 border border-white/40 dark:border-slate-800/60 rounded-full text-emerald-600 dark:text-emerald-400 backdrop-blur-xl shadow-sm">
              <MapPin className="w-4 h-4" />
              <span className="font-semibold tracking-wide">{jadwal.kota}</span>
            </div>
            <div className="flex items-center gap-2 px-6 py-2.5 bg-white/50 dark:bg-slate-900/50 border border-white/40 dark:border-slate-800/60 rounded-full text-slate-600 dark:text-slate-300 backdrop-blur-xl shadow-sm">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">{jadwal.tanggal}</span>
            </div>
          </div>

          <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-16">
            {Object.entries(jadwal.jadwal).map(([key, time]) => {
              const isHighlight = nextWaktu === key;
              return (
                <div
                  key={key}
                  className={`jadwal-card-anim relative overflow-hidden rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 group backdrop-blur-2xl ${
                    isHighlight 
                      ? "bg-emerald-500/10 dark:bg-emerald-500/10 border border-emerald-500/40 dark:border-emerald-500/50 shadow-[0_8px_32px_rgba(16,185,129,0.2)]" 
                      : "bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/50 hover:border-white/80 dark:hover:border-slate-700/80 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {isHighlight && (
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500 dark:from-emerald-400 dark:to-teal-400" />
                  )}
                  
                  <div className={`mb-4 transition-transform duration-300 group-hover:scale-110 ${isHighlight ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`}>
                    {WAKTU_ICONS[key] || <MoonStar className="w-8 h-8" />}
                  </div>
                  
                  <h3 className={`text-xs uppercase tracking-widest font-semibold mb-2 ${isHighlight ? "text-emerald-700 dark:text-emerald-300" : "text-slate-500"}`}>
                    {t(key)}
                  </h3>
                  
                  <p className={`text-3xl font-bold tracking-tight ${isHighlight ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-200"}`}>
                    {time}
                  </p>
                </div>
              );
            })}
          </div>

          {jadwalBulanIni.length > 0 && (
            <div className="w-full mt-10 bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl rounded-3xl p-6 border border-white/50 dark:border-slate-800/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] overflow-hidden">
              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-500" />
                {t("tableFullMonth")}
              </h3>
              
              <div className="overflow-x-auto rounded-2xl border border-white/50 dark:border-slate-800/50 bg-white/20 dark:bg-slate-900/20">
                <Table>
                  <TableHeader className="bg-slate-50 dark:bg-slate-800/50">
                    <TableRow>
                      <TableHead className="font-semibold">{t("tableDate")}</TableHead>
                      {Object.keys(WAKTU_LABELS).map((key) => (
                        <TableHead key={key} className="text-center font-semibold">{t(key)}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jadwalBulanIni.map((row, index) => {
                      const isToday = row.tanggal === jadwal.tanggal;
                      return (
                        <TableRow 
                          key={index}
                          className={isToday ? "bg-emerald-500/10 dark:bg-emerald-500/20 font-medium backdrop-blur-md" : ""}
                        >
                          <TableCell className="whitespace-nowrap">{row.tanggal}</TableCell>
                          {Object.keys(WAKTU_LABELS).map((waktuKey) => (
                            <TableCell key={waktuKey} className="text-center">
                              <span className={isToday && nextWaktu === waktuKey ? "text-emerald-600 dark:text-emerald-400 font-bold" : ""}>
                                {row[waktuKey]}
                              </span>
                            </TableCell>
                          ))}
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </div>
      )}

      {!selectedKota && !loading && !error && (
        <div className="flex flex-col items-center justify-center text-center py-20 opacity-60 dark:opacity-50">
          <MoonStar className="w-20 h-20 text-slate-400 dark:text-slate-600 mb-6" />
          <p className="text-slate-500 dark:text-slate-400 max-w-sm">
            {t("searchInitial")}
          </p>
        </div>
      )}
    </section>
  );
}
