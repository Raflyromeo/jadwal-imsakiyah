"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

type Language = "id" | "en"

interface Translations {
  [key: string]: {
    [key in Language]: string
  }
}

export const translations: Translations = {
  beranda: { id: "Beranda", en: "Home" },
  jadwal: { id: "Jadwal", en: "Schedule" },
  faq: { id: "Tanya Jawab", en: "FAQ" },
  
  titlePrimary: { id: "Jadwal Sholat &", en: "Prayer & Fasting" },
  titleHighlight: { id: "Imsakiyah", en: "Schedule" },
  heroDesc: { id: "Panduan presisi waktu ibadah harian Anda untuk seluruh wilayah di Indonesia, akurat dan terpercaya.", en: "Your precise daily worship time guide for all regions in Indonesia, accurate and reliable." },
  heroButton: { id: "Cari Jadwal Kota Anda", en: "Search Your City Schedule" },
  
  searchTitle: { id: "Pencarian Kota", en: "City Search" },
  searchDesc: { id: "Pilih kota untuk melihat jadwal terupdate", en: "Select a city to view the updated schedule" },
  searchPlaceholder: { id: "Ketik nama kota, contoh: Jakarta...", en: "Type city name, eg: Jakarta..." },
  searchLoading: { id: "Mencari kota...", en: "Searching city..." },
  searchNotFound: { id: "Kota tidak ditemukan", en: "City not found" },
  searchInitial: { id: "Silakan cari kota Anda terlebih dahulu untuk melihat waktu sholat dan imsakiyah hari ini.", en: "Please search for your city first to see today's prayer and imsakiyah times." },
  
  loadingJadwal: { id: "Memuat jadwal Imsakiyah...", en: "Loading schedule..." },
  errorJadwal: { id: "Gagal mengambil jadwal", en: "Failed to fetch schedule" },
  
  imsak: { id: "Imsak", en: "Imsak" },
  subuh: { id: "Subuh", en: "Fajr" },
  terbit: { id: "Terbit", en: "Sunrise" },
  dhuha: { id: "Dhuha", en: "Dhuha" },
  dzuhur: { id: "Dzuhur", en: "Dhuhr" },
  ashar: { id: "Ashar", en: "Asr" },
  maghrib: { id: "Maghrib", en: "Maghrib" },
  isya: { id: "Isya", en: "Isha" },
  
  faqTitle: { id: "Tanya Jawab", en: "Frequently Asked Questions" },
  faqDesc: { id: "Pertanyaan umum seputar jadwal Imsakiyah", en: "Common questions about the Imsakiyah schedule" },
  faq1Q: { id: "Dari mana sumber data jadwal sholat ini?", en: "What is the source of this prayer schedule data?" },
  faq1A: { id: "Data jadwal sholat ini bersumber dari API publik MyQuran, yang mengambil data resmi dari Kementerian Agama Republik Indonesia (Kemenag RI).", en: "This prayer schedule data is sourced from the MyQuran public API, which retrieves official data from the Ministry of Religious Affairs of the Republic of Indonesia (Kemenag RI)." },
  faq2Q: { id: "Apakah jadwal ini berlaku untuk seluruh Indonesia?", en: "Is this schedule valid for all of Indonesia?" },
  faq2A: { id: "Ya, Anda dapat mencari berdasarkan kota atau kabupaten di seluruh Indonesia. Pastikan mencari nama kota yang sesuai dengan data Kemenag.", en: "Yes, you can search by city or regency throughout Indonesia. Make sure to search for the city name that matches the Kemenag data." },
  faq3Q: { id: "Mengapa ada jeda waktu antara Imsak dan Subuh?", en: "Why is there a time gap between Imsak and Fajr?" },
  faq3A: { id: "Waktu imsak sejatinya adalah waktu menahan diri yang dimulai tepat saat azan Subuh. Jeda 10 menit sebelum Subuh di Indonesia adalah bentuk ihtiyath (kehati-hatian) sesuai kesepakatan ulama Nusantara, agar Anda memiliki waktu menyelesaikan sahur sebelum azan.", en: "Imsak is actually the time to start abstaining which begins exactly at the Fajr call to prayer. The 10-minute gap before Fajr in Indonesia is a form of ihtiyath (precaution) according to Nusantara scholars, so you have time to finish your predawn meal before the adhan." },
  faq4Q: { id: "Kapan batas awal dan akhir sholat Dhuha?", en: "What are the start and end limits of Dhuha prayer?" },
  faq4A: { id: "Menurut mayoritas ulama, waktu Dhuha dimulai setelah matahari terbit dan meninggi sekitar setombak (15-20 menit setelah waktu Syuruq), dan berakhir sesaat sebelum matahari berada tepat di atas kepala (menjelang waktu Dzuhur).", en: "According to the majority of scholars, Dhuha time begins after the sun rises and is about a spear's height (15-20 minutes after Syuruq time), and ends shortly before the sun is directly overhead (just before Dhuhr time)." },
  faq5Q: { id: "Bagaimana jika masih makan/minum saat terdengar sirine Imsak?", en: "What if I am still eating/drinking when the Imsak siren sounds?" },
  faq5A: { id: "Tetap tenang dan selesaikan makan/minum Anda. Batas mutlak berakhirnya waktu sahur adalah saat terbit fajar shadiq (berkumandangnya azan Subuh). Sirine Imsak hanyalah peringatan lampu kuning agar kita mulai bersiap-siap.", en: "Stay calm and finish your meal/drink. The absolute end limit for sahur is the break of true dawn (the sounding of the Fajr adhan). The Imsak siren is merely a warning yellow light so we can start preparing." },
  
  footerDesc: { id: "Semoga aplikasi jadwal Imsakiyah ini bermanfaat untuk membimbing waktu ibadah harian Anda dengan presisi.", en: "Hopefully, this Imsakiyah schedule application is useful to guide your daily worship times with precision." },
  footerBuild: { id: "Dibuat oleh", en: "Built by" },
  footerSource: { id: "Sumber data:", en: "Data source:" },
  navTautan: { id: "Navigasi", en: "Navigation" },
  navSosial: { id: "Sosial Media", en: "Social Media" },

  aboutRole: { id: "Pengembang Web", en: "Web Developer" },
  aboutFeedback: { id: "Jika ada masukan dan saran, bisa kirim pesan melalui ketiga sosial media ini 👇", en: "If you have any feedback and suggestions, you can send a message through these three social media 👇" },
  
  mq1: { id: "JADWAL IMSAKIYAH 1447 H", en: "IMSAKIYAH SCHEDULE 1447 H" },
  mq2: { id: "SELAMAT MENUNAIKAN IBADAH PUASA", en: "HAVE A BLESSED FASTING" },
  mq3: { id: "MARHABAN YA RAMADHAN", en: "WELCOME RAMADAN" },
  mq4: { id: "JADWAL SHOLAT AKURAT", en: "ACCURATE PRAYER SCHEDULE" },
  mq5: { id: "PANDUAN WAKTU IBADAH", en: "WORSHIP TIME GUIDE" },
  
  tableDate: { id: "Tanggal", en: "Date" },
  tableFullMonth: { id: "Jadwal Bulan Ini", en: "This Month's Schedule" }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language | null
    if (savedLang === "id" || savedLang === "en") {
      setLanguageState(savedLang)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    if (translations[key] && translations[key][language]) {
      return translations[key][language]
    }
    return key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
