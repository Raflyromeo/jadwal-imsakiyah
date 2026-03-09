import { NextRequest, NextResponse } from "next/server";
import { getListKota } from "@/services/imsakiyah";

export async function GET(request: NextRequest) {
  const keyword = request.nextUrl.searchParams.get("keyword") ?? "";
  const result = await getListKota(keyword);

  if (!result.success) {
    return NextResponse.json(result, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
