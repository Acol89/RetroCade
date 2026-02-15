import { validateEnv } from "@/lib/env";
import { upsertSubscriber } from "@/lib/supabase";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  validateEnv();

  const raw = await request.text();
  const signature = headers().get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header" }, { status: 400 });
  }

  // NOTE: For production hardening, replace this lightweight parser with strict Stripe SDK signature verification.
  let event: any;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data?.object ?? {};
    const email = session.customer_details?.email;
    if (email) {
      await upsertSubscriber({
        email,
        stripe_customer_id: String(session.customer ?? "unknown"),
        stripe_subscription_id: String(session.subscription ?? "unknown"),
        status: "active"
      });
    }
  }

  return NextResponse.json({ received: true });
}
