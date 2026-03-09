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
  faq3Q: { id: "Mengapa waktu Imsak dan Subuh berbeda?", en: "Why are Imsak and Fajr times different?" },
  faq3A: { id: "Waktu Imsak ditetapkan sekitar 10 menit sebelum waktu Subuh sebagai kehati-hatian (احتياط) agar orang yang berpuasa sempat bersiap-siap dan menghentikan puasanya tepat sebelum azan Subuh berkumandang.", en: "The Imsak time is set about 10 minutes before the Fajr time as a precaution (احتياط) so that fasting people have time to prepare and stop fasting just before the Fajr call to prayer sounds." },
  faq4Q: { id: "Apa itu waktu Dhuha?", en: "What is Dhuha time?" },
  faq4A: { id: "Waktu Dhuha adalah waktu di mana matahari mulai naik kurang lebih tujuh hasta sejak terbitnya (kira-kira pukul tujuh pagi) hingga sebelum waktu zhuhur.", en: "Dhuha time is the time when the sun begins to rise approximately seven cubits since its sunrise (around seven o'clock in the morning) until before Dhuhr time." },
  faq5Q: { id: "Apakah saya bisa melihat jadwal bulan depan?", en: "Can I see next month's schedule?" },
  faq5A: { id: "Saat ini, aplikasi menampilkan jadwal lengkap untuk bulan berjalan saat kota dipilih.", en: "Currently, the application displays the complete schedule for the current month when a city is selected." },
  
  footerDesc: { id: "Semoga aplikasi jadwal Imsakiyah ini bermanfaat untuk membimbing waktu ibadah harian Anda dengan presisi.", en: "Hopefully, this Imsakiyah schedule application is useful to guide your daily worship times with precision." },
  footerBuild: { id: "Dibuat menggunakan Next.js & Shadcn UI oleh", en: "Built with Next.js & Shadcn UI by" },
  footerSource: { id: "Sumber data:", en: "Data source:" },
  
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
