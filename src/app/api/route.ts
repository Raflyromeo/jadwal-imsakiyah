import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "Selamat datang di API Jadwal Imsakiyah",
    endpoints: {
      list_kota: "GET /api/kota",
      list_kota_by_keyword: "GET /api/kota?keyword={keyword}",
      jadwal_hari_ini: "GET /api/jadwal/:kotaId",
      jadwal_by_tanggal: "GET /api/jadwal/{kotaId}/{tahun}/{bulan}/{hari}",
    },
  });
}
