# Lattice Digital – full-stack agency website
Next.js 14 + Supabase (database and auth) + GA4 + Search Console + Google Workspace email alerts.

## Setup (10 minutes)
1. `npm install`
2. Supabase: create a project, open SQL Editor, run `supabase/schema.sql`. Then Auth > turn OFF public sign-ups and invite your team.
3. Copy `.env.example` to `.env.local` and fill every value.
   - GA4 ID: Google Analytics > Admin > Data streams.
   - GSC token: Search Console > add property > HTML tag > copy the `content` value.
   - GMAIL_APP_PASSWORD: Google Account > Security > 2-Step Verification > App passwords.
4. `npm run dev`, open http://localhost:3000. Submit the form, then sign in at /admin.

## Deploy
Push to GitHub, import on Vercel, add the same env vars, and point your domain (Cloudflare DNS). Then in Search Console submit `https://yourdomain.com/sitemap.xml`.

## Shopify
Client stores live in Shopify. Build each store there (theme + products), and add the Shopify link in your Work section.
