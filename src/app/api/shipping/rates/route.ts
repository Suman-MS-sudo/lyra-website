import { NextRequest, NextResponse } from "next/server";
import { clean, rateLimited } from "@/lib/mail";
import { buildLines, totalsFor } from "@/lib/order-core";
import { quoteShipping } from "@/lib/shipping";

export const runtime = "nodejs";

/**
 * Shipping choices for the cart to a pincode, priced live by Shiprocket.
 * { live: false } means delivery is quoted by the team after the order instead.
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited("shipping-rates", ip, 60)) return NextResponse.json({ error: "Too many requests. Please wait a few minutes." }, { status: 429 });

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const pincode = clean(body.pincode, 6);
    if (!/^\d{6}$/.test(pincode)) return NextResponse.json({ error: "Enter a 6-digit pincode." }, { status: 400 });
    const lines = buildLines(body.items);
    if (!lines.length) return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

    const q = await quoteShipping(lines, pincode, totalsFor(lines).total);
    return NextResponse.json(q);
  } catch (err) {
    console.error("Shipping rates error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ live: false, options: [], weightKg: 0 });
  }
}
