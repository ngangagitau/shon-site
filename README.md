# SHON Networking & Technologies — React + Vite + Supabase CMS

A modern multipage ICT & Security corporate website with a built-in **`/admin` cPanel Portal** powered by **Supabase**, allowing you to update text, services, projects, partners, testimonials, and manage quote inquiries without editing code.

## Pages Included
- `/` — Home (animated node-network hero, stats, intro, 8-service spotlight grid, why SHON, projects, marquee, CTA)
- `/about` — About Us, founder profile, timeline
- `/services` — All 8 Services catalog
- `/services/:slug` — Dedicated detail page for every single service:
  1. `software-solutions` (Custom systems, HMIS, ERP, automation)
  2. `networking-infrastructure` (LAN, WAN, cabling, servers, Wi-Fi)
  3. `security-systems` (CCTV, biometrics, access control)
  4. `managed-it-services` (IT support, maintenance, AMC)
  5. `web-digital-solutions` (Websites, hosting, domains, SEO)
  6. `cloud-data-solutions` (AWS, Azure, backups, databases)
  7. `communication-systems` (PBX, VoIP, intercom, conferencing)
  8. `consultancy-supply` (ICT audits, training, hardware)
- `/projects` — Projects & Reference Architectures (with sector filter)
- `/partners` — Technology Ecosystems & Hardware Partners
- `/contact` — Quote form (saves to Supabase `inquiries` inbox + WhatsApp shortcut) & Nyeri map
- `/admin` — **Admin Portal (cPanel)** for managing everything live

## Local Development
```bash
npm install
npm run dev
```

## Connecting Supabase (5-minute setup)
1. Create a free project at https://supabase.com.
2. Open **SQL Editor → New Query**, paste the full contents of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**. This creates all 6 tables, enables Row-Level Security (RLS), and seeds your real SHON content.
3. Go to **Authentication → Users → Add User** and create your admin login (email + password). Then under **Authentication → Providers / Sign In**, disable public signups so only you can access `/admin`.
4. Copy your **Project URL** and **Anon (public) Key** from **Project Settings → API** into `.env`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
   > Never put your `service_role` key in `.env` for a frontend app.
5. Restart `npm run dev` (or add those two environment variables in Vercel/Netlify/Cloudflare Pages and redeploy).

## Preview Mode
If `.env` values are left blank, the website and `/admin` portal run cleanly in **Local Preview Mode** (saving edits in browser `localStorage`) so you can test the entire cPanel before connecting Supabase.
