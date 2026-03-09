export interface JadwalSholatRaw {
  imsak: string;
  subuh: string;
  terbit: string;
  dhuha: string;
  dzuhur: string;
  ashar: string;
  maghrib: string;
  isya: string;
}

export interface JadwalHariIni {
  tanggal: string;
  kota: string;
  jadwal: JadwalSholatRaw;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T | null;
}

export interface KotaItem {
  id: string;
  lokasi: string;
}
