import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { reservationSchema } from "@/lib/validation/reservation";
import { createRateLimiter } from "@/lib/rate-limit";

export const runtime = "nodejs";

const reservationRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 5,
});

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real;
  return "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    if (!reservationRateLimiter.check(ip)) {
      return NextResponse.json(
        { error: "Trop de requêtes. Réessayez dans une minute." },
        { status: 429 }
      );
    }

    if (Math.random() < 0.01) reservationRateLimiter.cleanup();

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Payload JSON invalide" },
        { status: 400 }
      );
    }

    const parsed = reservationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation échouée",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const id = nanoid();

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    console.error("[reservation] server error:", err);
    return NextResponse.json(
      { error: "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
