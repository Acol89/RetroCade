# RetroCade Vault

High-production starter for a **retro arcade + vegas casino** subscription platform.

## Stack
- **Frontend + API:** Next.js (App Router)
- **Auth/Data:** Supabase
- **Billing:** Stripe subscriptions
- **Hosting:** Render Web Service
- **Domain/CDN:** Cloudflare custom domain (add after launch readiness)
- **Local Dev:** VS Code + Node 20+

## Included in this starter
- Neon retro casino landing experience with mini-game modules.
- Stripe checkout API route for subscription onboarding.
- Stripe webhook API route that upserts subscribers in Supabase.
- Games API endpoint for cataloging card/slot/arcade inventory.
- SQL migration for `subscribers` table and baseline RLS policy setup.

## Quick start (local)
1. Install dependencies
   ```bash
   npm install
   ```
2. Create env file
   ```bash
   cp .env.example .env.local
   ```
3. Start local server
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Stripe local webhook test
Use Stripe CLI to forward webhooks:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```
Then use provided webhook secret in `.env.local`.

## Supabase setup
Run SQL in `supabase/migrations/001_subscribers.sql` in your Supabase SQL editor.

## Render deployment
See `docs/deployment.md` for production setup on Render + Cloudflare.
