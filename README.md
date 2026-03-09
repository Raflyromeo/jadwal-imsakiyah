# 🌙 Jadwal Imsakiyah

Aplikasi web untuk melihat jadwal imsakiyah dan waktu sholat berdasarkan kota di Indonesia. Dibangun menggunakan Next.js + TypeScript, **Ramadhan Code Fest 2026**.

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/) - React framework (App Router)
- TypeScript
- Vanilla CSS
- [MyQuran API v3](https://api.myquran.com) - Sumber data jadwal sholat

## 🚀 Cara Install & Run

### Prerequisites

- Node.js versi 18+

### Instalasi

```bash
# Clone repository
git clone https://github.com/IMPHNEN/Ramadhan-Code-Fest-2026.git
cd Ramadhan-Code-Fest-2026/jadwal-imsakiyah

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 🖥️ Fitur

- **Pencarian kota** — ketik nama kota untuk mencari jadwal sholat
- **Jadwal sholat hari ini** — menampilkan 8 waktu sholat (Imsak, Subuh, Terbit, Dhuha, Dzuhur, Ashar, Maghrib, Isya)
- **Highlight waktu sholat berikutnya** — otomatis menandai waktu sholat yang akan datang
- **REST API** — endpoint API untuk integrasi dengan aplikasi lain
- **Responsive** — tampilan optimal di semua ukuran layar
- **Dark mode** — desain gelap bertema Islami

## 📡 API Endpoints

### 1. Welcome

```
GET /api
```

### 2. List Semua Kota

```
GET /api/kota
```

### 3. Cari Kota by Keyword

```
GET /api/kota?keyword=bandung
```

### 4. Jadwal Sholat Hari Ini

```
GET /api/jadwal/:kotaId
```

### 5. Jadwal Sholat by Tanggal

```
GET /api/jadwal/:kotaId/:tahun/:bulan/:hari
```

## 📁 Struktur Project

```
jadwal-imsakiyah/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── route.ts
│   │   │   ├── kota/
│   │   │   │   └── route.ts
│   │   │   └── jadwal/
│   │   │       └── [kotaId]/
│   │   │           ├── route.ts
│   │   │           └── [tahun]/
│   │   │               └── [bulan]/
│   │   │                   └── [hari]/
│   │   │                       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── services/
│   │   └── imsakiyah.ts
│   └── types/
│       └── imsakiyah.ts
├── public/
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```
