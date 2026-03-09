import { NextRequest, NextResponse } from "next/server";
import { getJadwalBulanIni } from "@/services/imsakiyah";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ kotaId: string; tahun: string; bulan: string }> }
) {
  const { kotaId, tahun, bulan } = await params;
  const result = await getJadwalBulanIni(kotaId, tahun, bulan);

  if (!result.success) {
    return NextResponse.json(result, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
