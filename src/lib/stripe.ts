const stripeBase = "https://api.stripe.com/v1";
const stripeKey = process.env.STRIPE_SECRET_KEY ?? "";

function form(data: Record<string, string>) {
  const body = new URLSearchParams();
  Object.entries(data).forEach(([k, v]) => body.set(k, v));
  return body;
}

export async function createSubscriptionCheckout(params: {
  email: string;
  successUrl: string;
  cancelUrl: string;
  priceId: string;
}) {
  const response = await fetch(`${stripeBase}/checkout/sessions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeKey}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: form({
      mode: "subscription",
      success_url: params.successUrl,
      cancel_url: params.cancelUrl,
      "line_items[0][price]": params.priceId,
      "line_items[0][quantity]": "1",
      customer_email: params.email
    })
  });

  if (!response.ok) {
    throw new Error(`Stripe checkout failed: ${response.status}`);
  }

  const session = (await response.json()) as { url?: string };
  if (!session.url) throw new Error("Stripe session missing redirect url");
  return session.url;
}
