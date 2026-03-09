import { NextRequest, NextResponse } from "next/server";
import { getJadwalHariIni } from "@/services/imsakiyah";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ kotaId: string }> }
) {
  const { kotaId } = await params;
  const result = await getJadwalHariIni(kotaId);

  if (!result.success) {
    return NextResponse.json(result, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
