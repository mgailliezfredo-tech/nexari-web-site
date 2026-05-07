import { NextResponse } from "next/server";
import { vehicles } from "@/content/vehicles";

export const runtime = "nodejs";
export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(
    { vehicles },
    {
      status: 200,
      headers: {
        "Cache-Control":
          "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
