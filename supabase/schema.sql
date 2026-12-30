-- ==========================================================================
-- SHON Networking & Technologies — Supabase CMS Schema & RLS Policies
-- Run this entire script inside Supabase Dashboard -> SQL Editor -> New Query
-- ==========================================================================

-- Extensions
create extension if not exists "pgcrypto";

-- --------------------------------------------------------------------------
-- 1. Site Settings (single row id = 1 editable from /admin)
-- --------------------------------------------------------------------------
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'SHON Networking & Technologies',
  short_name text not null default 'SHON',
  tagline text not null default 'ICT, Software & Security Solutions',
  hero_badge text not null default 'On-Site & Remote ICT Services · Kenya Nationwide',
  hero_title text not null default 'Reliable IT, Software & Security Systems Built for Growth',
  hero_subtitle text not null default 'One accountable technology partner across software development, structured networking, CCTV & biometrics, managed IT, cloud backups, VoIP communications, web & ICT supply.',
  hero_cta_primary text not null default 'Get a Quote',
  hero_cta_secondary text not null default 'Explore Our Services',
  intro_title text not null default 'Technology and Security You Can Rely On',
  intro_body text not null default 'Founded in 2021 by John Gitau, SHON Networking & Technologies delivers on-site and remote ICT engineering across Kenya — replacing fragmented vendors with one accountable team. Every installation is documented, every system is handed over cleanly, and every client keeps full ownership.',
  phone text not null default '+254 794 521 982',
  whatsapp text not null default '254794521982',
  email text not null default 'info@shonnetworking.co.ke',
  support_email text not null default 'support@shonnetworking.co.ke',
  address text not null default 'Serving Kenya Nationwide (On-Site & Remote)',
  hours text not null default 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 1:00 PM EAT',
  founder_name text not null default 'John Gitau',
  founder_role text not null default 'Founder & CEO',
  founder_bio text not null default 'Leads engineering quality, scoping, and SLA accountability across SHON''s eight core service divisions.',
  founded_year text not null default '2021',
  facebook_url text default '',
  linkedin_url text default '',
  twitter_url text default '',
  instagram_url text default '',
  stat_1_value text default '08',
  stat_1_label text default 'Core ICT Divisions',
  stat_2_value text default '2021',
  stat_2_label text default 'Year Founded',
  stat_3_value text default '≤15m',
  stat_3_label text default 'Target P1 AMC Response',
  stat_4_value text default '100%',
  stat_4_label text default 'Client-Owned Assets',
  updated_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 2. Services (all 8 main divisions + full detail page data)
-- --------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null default '01',
  title text not null,
  short_scope text not null,
  summary text not null,
  description text not null,
  icon text not null default 'Code2',
  timeline text not null default 'Project-based',
  ecosystems text not null default '',
  deliverables jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  sort_order integer not null default 1,
  featured boolean not null default true,
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 3. Projects / Reference Blueprints
-- --------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sector text not null default 'Enterprise',
  client_label text not null default 'Reference Blueprint',
  summary text not null,
  outcomes jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  image_url text default '',
  is_featured boolean not null default true,
  sort_order integer not null default 1,
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 4. Partners & Technology Ecosystems
-- --------------------------------------------------------------------------
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Technology',
  description text not null default '',
  website_url text default '',
  logo_url text default '',
  sort_order integer not null default 1,
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 5. Testimonials (optional — add verified client reviews in /admin)
-- --------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  role_org text not null default '',
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- 6. Quote Inquiries (Inbox from /contact page)
-- --------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organization text default '',
  email text not null,
  phone text not null,
  location text default '',
  service text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'closed')),
  notes text default '',
  created_at timestamptz not null default now()
);

-- --------------------------------------------------------------------------
-- Explicit Table Grants (required on newer Supabase projects)
-- --------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;

-- Public (anon) can read public website content and ONLY submit inquiries
grant select on public.site_settings, public.services, public.projects, public.partners, public.testimonials to anon;
grant insert on public.inquiries to anon;

-- Authenticated admin has full access (still protected by RLS below)
grant all on public.site_settings, public.services, public.projects, public.partners, public.testimonials, public.inquiries to authenticated;

-- --------------------------------------------------------------------------
-- Row Level Security (RLS)
-- --------------------------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.partners enable row level security;
alter table public.testimonials enable row level security;
alter table public.inquiries enable row level security;

-- Public read access for website content
drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings" on public.site_settings for select to anon, authenticated using (true);

drop policy if exists "Public read services" on public.services;
create policy "Public read services" on public.services for select to anon, authenticated using (true);

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects" on public.projects for select to anon, authenticated using (true);

drop policy if exists "Public read partners" on public.partners;
create policy "Public read partners" on public.partners for select to anon, authenticated using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials" on public.testimonials for select to anon, authenticated using (true);

-- Anyone can submit a contact inquiry (cannot read others' inquiries)
drop policy if exists "Public insert inquiries" on public.inquiries;
create policy "Public insert inquiries" on public.inquiries for insert to anon, authenticated with check (true);

-- Authenticated admin full management
drop policy if exists "Auth manage site_settings" on public.site_settings;
create policy "Auth manage site_settings" on public.site_settings for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage services" on public.services;
create policy "Auth manage services" on public.services for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage projects" on public.projects;
create policy "Auth manage projects" on public.projects for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage partners" on public.partners;
create policy "Auth manage partners" on public.partners for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage testimonials" on public.testimonials;
create policy "Auth manage testimonials" on public.testimonials for all to authenticated using (true) with check (true);

drop policy if exists "Auth manage inquiries" on public.inquiries;
create policy "Auth manage inquiries" on public.inquiries for all to authenticated using (true) with check (true);

-- --------------------------------------------------------------------------
-- Seed default site_settings row & 8 real SHON services
-- --------------------------------------------------------------------------
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

insert into public.services (slug, code, title, short_scope, summary, description, icon, timeline, ecosystems, deliverables, tags, sort_order) values
  ('software-solutions', '01', 'Software Solutions', 'Custom systems, HMIS, ERP, automation',
   'Tailored software engineered for clinical, business, and institutional workflows.',
   'We design, build, and deploy custom web and desktop applications that replace paper registers and disconnected spreadsheets — including Hospital Management Information Systems (HMIS), modular ERPs, M-Pesa payment reconciliation, and automated reporting.',
   'Code2', '4–16 weeks (phased delivery)', 'Web & API apps, PostgreSQL/MySQL, M-Pesa Daraja API',
   '["Custom web portals, CRMs, booking & asset tracking systems","HMIS: triage, OPD/IPD, lab, pharmacy, billing & analytics","Modular ERP: inventory, procurement, invoicing, HR/payroll","Workflow automation, SMS/WhatsApp alerts & M-Pesa integration"]'::jsonb,
   '["Custom Systems","HMIS","ERP","Automation","M-Pesa APIs"]'::jsonb, 1),
  ('networking-infrastructure', '02', 'Networking & Infrastructure', 'LAN, WAN, cabling, servers, Wi-Fi',
   'Structured cabling, fiber backbones, server rooms, VPNs, and enterprise Wi-Fi.',
   'We design and install standards-compliant local and wide area networks with clean cable management, port labeling, rack dressing, multi-ISP failover, VLAN segmentation, and high-density Wi-Fi 6 coverage across offices, campuses, and clinics.',
   'Network', '1–4 weeks per site', 'Cisco, MikroTik, Ubiquiti UniFi, TP-Link Omada, Ruijie, Aruba',
   '["Cat6/Cat6A structured cabling, trunking, patch panels & labeling","Single-mode & multi-mode fiber pulls, splicing & ODF setup","LAN/WAN routing, VLAN segmentation, firewalls & branch VPNs","Server room setup, rack dressing, UPS sizing & Wi-Fi 6 roaming"]'::jsonb,
   '["LAN & WAN","Structured Cabling","Fiber Optics","Servers","Wi-Fi 6"]'::jsonb, 2),
  ('security-systems', '03', 'Security Systems', 'CCTV, biometrics, access control',
   'HD/4K IP surveillance, biometric attendance, and door access control.',
   'Protect your premises, staff, and stock with properly positioned IP CCTV cameras, night-vision recording, biometric time-attendance terminals, and electromagnetic door access control backed by UPS power and remote viewing.',
   'ShieldCheck', '2–10 days per site', 'Hikvision, Dahua, Uniview, ZKTeco',
   '["Indoor/outdoor IP CCTV, PTZ, ColorVu night-vision & NVR RAID sizing","Biometric fingerprint & facial time-attendance with shift reports","RFID/PIN/biometric door access control & electromagnetic locks","Secure mobile/desktop remote viewing on isolated CCTV VLANs"]'::jsonb,
   '["IP CCTV","Biometrics","Access Control","Time & Attendance"]'::jsonb, 3),
  ('managed-it-services', '04', 'Managed IT Services', 'IT support, maintenance, AMC',
   'Proactive IT support, preventive checks, and Annual Maintenance Contracts.',
   'Eliminate unpredictable downtime and emergency repair bills. Our Managed IT and AMC plans cover helpdesk troubleshooting, scheduled preventive servicing, patching, endpoint antivirus, and asset tracking with clear SLA targets.',
   'Headphones', 'Quarterly, semi-annual, or Annual (AMC)', 'Remote desk, on-site dispatch, endpoint security & asset register',
   '["Remote & on-site helpdesk for PCs, printers, email & networks","Scheduled preventive maintenance, cleaning & UPS battery checks","Fixed-fee Annual Maintenance Contracts (AMC) across all ICT gear","Antivirus/EDR management, patching & quarterly health reports"]'::jsonb,
   '["IT Support","Maintenance","AMC Contracts","SLA Response"]'::jsonb, 4),
  ('web-digital-solutions', '05', 'Web & Digital Solutions', 'Websites, hosting, domains, SEO',
   'Fast websites, managed hosting, client-owned domains, and technical SEO.',
   'We design and maintain mobile-first corporate websites, e-commerce catalogs, and institutional portals paired with reliable hosting, SSL security, branded business email, .co.ke/.com domain registration, and search-engine optimization.',
   'Globe', '2–6 weeks', '.co.ke / .com domains, SSL, cPanel/Cloud VPS, Search Console',
   '["Modern responsive corporate sites, portals & e-commerce builds","Domain registration & DNS setup (SPF, DKIM, DMARC) in your name","Managed web hosting, SSL certificates, uptime & daily backups","On-page & technical SEO, sitemaps & Google Business setup"]'::jsonb,
   '["Websites","Hosting","Domains","Business Email","SEO"]'::jsonb, 5),
  ('cloud-data-solutions', '06', 'Cloud & Data Solutions', 'AWS, Azure, backups, databases',
   'Cloud architecture, automated 3-2-1 backups, and database administration.',
   'Move critical workloads to the cloud safely without runaway bills. We provision AWS and Microsoft Azure environments, migrate Microsoft 365 email, implement ransomware-resistant off-site backups with restore testing, and tune core databases.',
   'Cloud', '1–6 weeks', 'AWS, Microsoft Azure, Microsoft 365, PostgreSQL, MySQL, SQL Server',
   '["AWS & Microsoft Azure provisioning, IAM & cost optimization","Microsoft 365 setup, migration, SharePoint/OneDrive & MFA","Automated 3-2-1 backups combining local NAS & encrypted cloud","PostgreSQL, MySQL/MariaDB & SQL Server tuning and recovery"]'::jsonb,
   '["AWS","Microsoft Azure","Automated Backups","Databases","DR"]'::jsonb, 6),
  ('communication-systems', '07', 'Communication Systems', 'PBX, VoIP, intercom, conferencing',
   'IP-PBX phone systems, multi-branch VoIP, intercoms, and boardroom AV.',
   'Connect offices, wards, rooms, and satellite branches seamlessly with crystal-clear IP-PBX telephony, SIP trunks, auto-attendant IVR menus, audio/video door intercoms, and plug-and-play video conferencing rooms.',
   'PhoneCall', '3–14 days per site', 'Grandstream, Yeastar, Fanvil, 3CX, FreePBX, Logitech AV',
   '["On-premise & cloud IP-PBX with IVR, queues & call recording","VoIP desk phones, softphones & free branch-to-branch calling","Audio/video gate & ward intercoms with door-release integration","Boardroom displays, PTZ cameras, mics & Teams/Zoom/Meet setup"]'::jsonb,
   '["IP-PBX","VoIP & SIP","Intercoms","Video Conferencing"]'::jsonb, 7),
  ('consultancy-supply', '08', 'Consultancy & Supply', 'ICT audits, training, hardware',
   'Independent ICT audits, staff training, BoQs, and genuine hardware supply.',
   'Make confident technology investments backed by objective audits, clear tender/BoQ specifications, practical staff training workshops, and genuine equipment supplied through authorized distributor channels with local warranties.',
   'Briefcase', 'Audits: 1–2 weeks · Supply: per spec', 'HP, Dell, Lenovo, APC, Hikvision, Cisco, Ubiquiti & more',
   '["Comprehensive ICT & security audits with prioritized roadmaps","Brand-neutral BoQs & tender specification drafting","Staff workshops: cybersecurity, M365, ERP/HMIS & admin basics","Genuine hardware supply: servers, PCs, printers, POS & UPS gear"]'::jsonb,
   '["ICT Audits","Staff Training","Hardware Supply","BoQ Specs"]'::jsonb, 8)
on conflict (slug) do nothing;

insert into public.projects (title, sector, client_label, summary, outcomes, tags, is_featured, sort_order) values
  ('Hospital & Clinic Integrated ICT Stack', 'Healthcare', 'Reference Architecture',
   'End-to-end HMIS workflow paired with segmented VLAN networking, dual-ISP failover, biometric pharmacy access, IP CCTV, and automated 3-2-1 encrypted backups.',
   '["Zero mixing between guest Wi-Fi, CCTV, and clinical records","Dual-WAN failover + UPS keeping billing & HMIS online","Nightly local + off-site cloud backup with restore checks"]'::jsonb,
   '["HMIS","Networking","CCTV & Biometrics","Backups"]'::jsonb, true, 1),
  ('Multi-Branch Corporate Office & VoIP Rollout', 'Corporate', 'Reference Architecture',
   'Structured Cat6A cabling, labeled server rack, encrypted site-to-site VPN tunnels connecting HQ to branches, IP-PBX telephony, and one unified AMC support contract.',
   '["Zero-cost internal VoIP extensions across branches","Single BoQ and one SLA covering network, voice & PCs","Full as-built port schedule & credential handover"]'::jsonb,
   '["LAN/WAN","IP-PBX","AMC","Supply"]'::jsonb, true, 2),
  ('Campus Fiber, Computer Lab & Perimeter CCTV', 'Education', 'Reference Architecture',
   'Armored outdoor fiber connecting administration, labs, and library with filtered student Wi-Fi, biometric staff attendance, gate CCTV, and termly lab servicing.',
   '["Isolated staff & filtered student Wi-Fi networks","Centralized gate & perimeter surveillance with remote review","Preventive termly maintenance schedule for labs"]'::jsonb,
   '["Fiber","Wi-Fi 6","CCTV","Training"]'::jsonb, true, 3),
  ('SME Digital, Cloud & Disaster Recovery Baseline', 'SME & Retail', 'Reference Architecture',
   'Mobile-first corporate website, .co.ke domain owned by the client, Microsoft 365 email with SPF/DKIM/DMARC & MFA, technical SEO, and automated cloud backups.',
   '["100% client ownership of domain, hosting & cloud tenant","Protected business email with multi-factor authentication","Search Console, sitemap & local SEO foundations live"]'::jsonb,
   '["Web & SEO","Microsoft 365","AWS/Azure","Backups"]'::jsonb, true, 4);

insert into public.partners (name, category, description, sort_order) values
  ('Cisco', 'Networking', 'Enterprise switching, routing & security platforms', 1),
  ('Ubiquiti UniFi', 'Networking', 'Managed Wi-Fi 6 access points & campus switching', 2),
  ('MikroTik', 'Networking', 'Routing, dual-ISP failover & branch VPN appliances', 3),
  ('Hikvision', 'Security', 'IP CCTV surveillance, ColorVu & NVR storage systems', 4),
  ('ZKTeco', 'Security', 'Biometric time-attendance & door access control', 5),
  ('Amazon AWS', 'Cloud', 'Scalable cloud servers, S3 backups & databases', 6),
  ('Microsoft Azure & 365', 'Cloud', 'Cloud infrastructure, corporate email & collaboration', 7),
  ('Grandstream & Yeastar', 'Communications', 'IP-PBX systems, VoIP phones & intercom solutions', 8),
  ('Dell / HP / Lenovo', 'Hardware Supply', 'Genuine servers, laptops, desktops & warranties', 9);

-- --------------------------------------------------------------------------
-- Storage Bucket for Project & Partner Photos ("media")
-- --------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];

drop policy if exists "Public read media" on storage.objects;
create policy "Public read media" on storage.objects for select to anon, authenticated using (bucket_id = 'media');

drop policy if exists "Admin upload media" on storage.objects;
create policy "Admin upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "Admin update media" on storage.objects;
create policy "Admin update media" on storage.objects for update to authenticated using (bucket_id = 'media') with check (bucket_id = 'media');

drop policy if exists "Admin delete media" on storage.objects;
create policy "Admin delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');

-- --------------------------------------------------------------------------
-- God Mode CMS Configuration (Theme, Sections, Custom Pages, Toggles, CSS)
-- --------------------------------------------------------------------------
create table if not exists public.god_config (
  id integer primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

grant select on public.god_config to anon, authenticated;
grant all on public.god_config to authenticated;

alter table public.god_config enable row level security;

drop policy if exists "Public read god_config" on public.god_config;
create policy "Public read god_config" on public.god_config for select to anon, authenticated using (true);

drop policy if exists "Auth manage god_config" on public.god_config;
create policy "Auth manage god_config" on public.god_config for all to authenticated using (true) with check (true);

insert into public.god_config (id, config) values (1, '{}'::jsonb) on conflict (id) do nothing;
