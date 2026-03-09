import { NextRequest, NextResponse } from "next/server";
import { getJadwalByTanggal } from "@/services/imsakiyah";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ kotaId: string; tahun: string; bulan: string; hari: string }> }
) {
  const { kotaId, tahun, bulan, hari } = await params;
  const tanggal = `${tahun}-${bulan}-${hari}`;
  const result = await getJadwalByTanggal(kotaId, tanggal);

  if (!result.success) {
    return NextResponse.json(result, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
