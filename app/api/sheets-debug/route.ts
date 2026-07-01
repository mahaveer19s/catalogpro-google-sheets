import { NextResponse } from "next/server";
import { debugGoogleSheetsConnection } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await debugGoogleSheetsConnection();
  return NextResponse.json(result.debug, { status: result.debug.ok ? 200 : 500 });
}
