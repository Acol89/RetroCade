# Deployment Runbook (Render + Supabase + Cloudflare)

## 1) Supabase production
1. Create project in Supabase.
2. Apply migration: `supabase/migrations/001_subscribers.sql`.
3. Store:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## 2) Stripe production
1. Create recurring product + price.
2. Set:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PRICE_ID`
   - `STRIPE_WEBHOOK_SECRET`
3. Add webhook endpoint:
   - `https://<render-domain>/api/stripe/webhook`
   - Event: `checkout.session.completed`

## 3) Render service
1. New **Web Service** from this repository.
2. Runtime: Node.
3. Build command: `npm install && npm run build`
4. Start command: `npm run start`
5. Add all environment variables from `.env.example`.
6. Set `NEXT_PUBLIC_APP_URL` to your Render URL.

## 4) Cloudflare custom domain
After verifying stability on Render domain:
1. Add domain in Render custom domains.
2. Create CNAME record in Cloudflare DNS pointing to Render target.
3. Enable Cloudflare SSL/TLS full strict.
4. Update Stripe success/cancel URLs and webhook endpoint if domain changed.

## 5) Hardening checklist
- Enable Supabase Row-Level Security for all user tables.
- Add auth middleware and gate premium routes by active subscription.
- Add rate limiting and bot controls on public APIs.
- Add observability (Render logs + external APM).
