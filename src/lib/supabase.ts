const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export async function upsertSubscriber(payload: {
  email: string;
  stripe_customer_id: string;
  stripe_subscription_id: string;
  status: string;
}) {
  const response = await fetch(`${supabaseUrl}/rest/v1/subscribers?on_conflict=email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceRole,
      Authorization: `Bearer ${serviceRole}`,
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Supabase upsert failed: ${response.status}`);
  }
}
