import { createSubscriptionCheckout } from "@/lib/stripe";
import { validateEnv } from "@/lib/env";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  validateEnv();
  const data = await request.formData();
  const email = String(data.get("email") ?? "").trim();

  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const url = await createSubscriptionCheckout({
    email,
    priceId: process.env.STRIPE_PRICE_ID!,
    successUrl: `${baseUrl}/?subscribed=1`,
    cancelUrl: `${baseUrl}/?cancelled=1`
  });

  return NextResponse.redirect(url, 303);
}
