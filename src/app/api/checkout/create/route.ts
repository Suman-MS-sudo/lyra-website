import { NextRequest, NextResponse } from "next/server";
import { clean, rateLimited } from "@/lib/mail";
import { buildLines, compactItems, parseCustomer, reference, totalsFor } from "@/lib/order-core";
import { createOrder, razorpayConfigured, razorpayKeyId } from "@/lib/razorpay";
import { quoteShipping } from "@/lib/shipping";
import { etaText as shipEta, type ShippingOption } from "@/lib/shipping-types";

export const runtime = "nodejs";

/**
 * Step 1 of online payment: validate the cart + buyer, price it from the catalogue and open a
 * Razorpay order for exactly that amount (products + GST + the chosen delivery option). The browser then
 * opens Razorpay Checkout with it.
 */
export async function POST(req: NextRequest) {
  if (!razorpayConfigured()) {
    return NextResponse.json(
      { error: "Online payment is temporarily unavailable. Please call +91-81223 78860 to place your order.", code: "not_configured" },
      { status: 503 },
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited("checkout", ip, 12)) {
    return NextResponse.json({ error: "Too many attempts. Please wait a few minutes or call us." }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    if (clean(body.website, 200)) return NextResponse.json({ error: "Please check your details." }, { status: 400 });

    const { customer, errors } = parseCustomer(body);
    const lines = buildLines(body.items);
    if (lines.length === 0) errors.push("items");
    if (errors.length) return NextResponse.json({ error: "Please check your details.", fields: errors }, { status: 400 });

    const c = customer;
    const { total: goods } = totalsFor(lines);

    // Delivery: re-priced here from Shiprocket; the browser only sends the option id it chose.
    const quote = await quoteShipping(lines, c.pincode, goods);
    let ship: ShippingOption | null = null;
    if (quote.live) {
      ship = quote.options.find((o) => o.id === clean(body.shipping, 40)) ?? null;
      if (!ship) {
        return NextResponse.json(
          { error: "Delivery options for your pincode have changed. Please choose a delivery option again.", fields: ["shipping"], code: "shipping", shipping: quote },
          { status: 409 },
        );
      }
    }
    const total = goods + (ship?.amount ?? 0);
    const ref = reference();

    // Notes travel with the payment, so the webhook can still identify the order if the tab is closed.
    const order = await createOrder({
      amountPaise: total * 100,
      receipt: ref,
      notes: {
        ref,
        name: c.name.slice(0, 250),
        phone: c.phone,
        email: c.email.slice(0, 250),
        organisation: c.organisation.slice(0, 250),
        gstin: c.gstin,
        address: `${c.address}, ${c.city}, ${c.state} - ${c.pincode}`.slice(0, 250),
        items: compactItems(lines),
        // Delivery included in the amount (read back by the order emails); absent = quoted after the order.
        ...(ship
          ? { ship_amt: String(ship.amount), ship: `${ship.label} (${ship.mode}) via ${ship.courier}, ${quote.weightKg} kg, ${shipEta(ship)}`.slice(0, 250) }
          : {}),
      },
    });

    return NextResponse.json({
      keyId: razorpayKeyId(),
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      reference: ref,
    });
  } catch (err) {
    console.error("Checkout create error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "We couldn't start the payment. Please try again or call +91-81223 78860." }, { status: 502 });
  }
}
