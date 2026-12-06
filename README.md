# Sisirey Social Studio

A private, $0-first workspace for planning Instagram content around your web-development projects. The first milestone sets up the Next.js App Router, Supabase Auth, the private dashboard shell, and the initial database schema.

## Start locally

1. Create a Supabase project on the Free plan.
2. In Supabase SQL Editor, run [`supabase/schema.sql`](supabase/schema.sql). If the base schema is already installed, run the migrations in order: [`20261206_add_github_project_sources.sql`](supabase/migrations/20261206_add_github_project_sources.sql), then [`20261206_mark_voxx_portfolio_work.sql`](supabase/migrations/20261206_mark_voxx_portfolio_work.sql).
3. Copy `.env.example` to `.env.local` and fill in the Project URL and **publishable** key from Supabase project settings.
4. Install the project packages and start the local app:

   ```powershell
   npm install
   npm run dev
   ```

5. Open `http://localhost:3000`, create your account, and confirm the email if Supabase asks you to.

The dashboard is protected by verified Supabase claims. Supabase SSR stores the session in cookies; the Next.js proxy refreshes claims. Row Level Security policies restrict every content row to its owner. The GitHub sync reads the five completed customer-facing projects shown in the VOXX DIGITAL README, matches them to public repositories, and saves them as portfolio work. It does not need a GitHub token or read private repositories. Other public repositories remain outside the customer portfolio view.

## Keys and deployment

- `.env.local` is ignored by Git. Keep the secret/service-role key out of `NEXT_PUBLIC_*` variables and out of browser code.
- For Vercel, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to the project’s environment settings, then deploy.
- Set the Supabase Auth Site URL and redirect URLs to your local URL and Vercel domain.

## Free tier notes

Supabase, Vercel, and AI providers can change their free limits. This milestone makes no paid API calls and does not include automated publishing. Review current plan limits before storing lots of media or scheduling frequent posts. Instagram publishing will use Meta’s official Graph API for your own Professional account, with a manual review before publishing.
