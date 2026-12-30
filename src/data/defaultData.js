export const DEFAULT_SETTINGS = {
  id: 1,
  brand_name: 'SHON Networking & Technologies',
  short_name: 'SHON',
  tagline: 'ICT, Software & Security Solutions',
  hero_badge: 'On-Site & Remote ICT Services · Kenya Nationwide',
  hero_title: 'Reliable IT, Software & Security Systems Built for Growth',
  hero_subtitle:
    'One accountable technology partner across software development, structured networking, CCTV & biometrics, managed IT, cloud backups, VoIP communications, web & ICT supply.',
  hero_cta_primary: 'Get a Quote',
  hero_cta_secondary: 'Explore Our Services',
  intro_title: 'Technology and Security You Can Rely On',
  intro_body:
    'Founded in 2021 by John Gitau, SHON Networking & Technologies delivers on-site and remote ICT engineering across Kenya — replacing fragmented vendors with one accountable team. Every installation is documented, every system is handed over cleanly, and every client keeps full ownership.',
  phone: '+254 794 521 982',
  whatsapp: '254794521982',
  email: 'info@shonnetworking.co.ke',
  support_email: 'support@shonnetworking.co.ke',
  address: 'Serving Kenya Nationwide (On-Site & Remote)',
  hours: 'Mon–Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 1:00 PM EAT',
  founder_name: 'John Gitau',
  founder_role: 'Founder & CEO',
  founder_bio:
    "Leads engineering quality, scoping, and SLA accountability across SHON's eight core service divisions.",
  founded_year: '2021',
  facebook_url: '',
  linkedin_url: '',
  twitter_url: '',
  instagram_url: '',
  stat_1_value: '08',
  stat_1_label: 'Core ICT Divisions',
  stat_2_value: '2021',
  stat_2_label: 'Year Founded',
  stat_3_value: '≤15m',
  stat_3_label: 'Target P1 AMC Response',
  stat_4_value: '100%',
  stat_4_label: 'Client-Owned Assets'
};

export const DEFAULT_SERVICES = [
  {
    id: 'svc-1',
    slug: 'software-solutions',
    code: '01',
    title: 'Software Solutions',
    short_scope: 'Custom systems, HMIS, ERP, automation',
    summary: 'Tailored software engineered for clinical, business, and institutional workflows.',
    description:
      'We design, build, and deploy custom web and desktop applications that replace paper registers and disconnected spreadsheets — including Hospital Management Information Systems (HMIS), modular ERPs, M-Pesa payment reconciliation, and automated reporting.',
    icon: 'Code2',
    timeline: '4–16 weeks (phased delivery)',
    ecosystems: 'Web & API apps, PostgreSQL/MySQL, M-Pesa Daraja API',
    deliverables: [
      'Custom web portals, CRMs, booking & asset tracking systems',
      'HMIS: triage, OPD/IPD, lab, pharmacy, billing & analytics',
      'Modular ERP: inventory, procurement, invoicing, HR/payroll',
      'Workflow automation, SMS/WhatsApp alerts & M-Pesa integration'
    ],
    tags: ['Custom Systems', 'HMIS', 'ERP', 'Automation', 'M-Pesa APIs'],
    sort_order: 1,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-2',
    slug: 'networking-infrastructure',
    code: '02',
    title: 'Networking & Infrastructure',
    short_scope: 'LAN, WAN, cabling, servers, Wi-Fi',
    summary: 'Structured cabling, fiber backbones, server rooms, VPNs, and enterprise Wi-Fi.',
    description:
      'We design and install standards-compliant local and wide area networks with clean cable management, port labeling, rack dressing, multi-ISP failover, VLAN segmentation, and high-density Wi-Fi 6 coverage across offices, campuses, and clinics.',
    icon: 'Network',
    timeline: '1–4 weeks per site',
    ecosystems: 'Cisco, MikroTik, Ubiquiti UniFi, TP-Link Omada, Ruijie, Aruba',
    deliverables: [
      'Cat6/Cat6A structured cabling, trunking, patch panels & labeling',
      'Single-mode & multi-mode fiber pulls, splicing & ODF setup',
      'LAN/WAN routing, VLAN segmentation, firewalls & branch VPNs',
      'Server room setup, rack dressing, UPS sizing & Wi-Fi 6 roaming'
    ],
    tags: ['LAN & WAN', 'Structured Cabling', 'Fiber Optics', 'Servers', 'Wi-Fi 6'],
    sort_order: 2,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-3',
    slug: 'security-systems',
    code: '03',
    title: 'Security Systems',
    short_scope: 'CCTV, biometrics, access control',
    summary: 'HD/4K IP surveillance, biometric attendance, and door access control.',
    description:
      'Protect your premises, staff, and stock with properly positioned IP CCTV cameras, night-vision recording, biometric time-attendance terminals, and electromagnetic door access control backed by UPS power and remote viewing.',
    icon: 'ShieldCheck',
    timeline: '2–10 days per site',
    ecosystems: 'Hikvision, Dahua, Uniview, ZKTeco',
    deliverables: [
      'Indoor/outdoor IP CCTV, PTZ, ColorVu night-vision & NVR RAID sizing',
      'Biometric fingerprint & facial time-attendance with shift reports',
      'RFID/PIN/biometric door access control & electromagnetic locks',
      'Secure mobile/desktop remote viewing on isolated CCTV VLANs'
    ],
    tags: ['IP CCTV', 'Biometrics', 'Access Control', 'Time & Attendance'],
    sort_order: 3,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-4',
    slug: 'managed-it-services',
    code: '04',
    title: 'Managed IT Services',
    short_scope: 'IT support, maintenance, AMC',
    summary: 'Proactive IT support, preventive checks, and Annual Maintenance Contracts.',
    description:
      'Eliminate unpredictable downtime and emergency repair bills. Our Managed IT and AMC plans cover helpdesk troubleshooting, scheduled preventive servicing, patching, endpoint antivirus, and asset tracking with clear SLA targets.',
    icon: 'Headphones',
    timeline: 'Quarterly, semi-annual, or Annual (AMC)',
    ecosystems: 'Remote desk, on-site dispatch, endpoint security & asset register',
    deliverables: [
      'Remote & on-site helpdesk for PCs, printers, email & networks',
      'Scheduled preventive maintenance, cleaning & UPS battery checks',
      'Fixed-fee Annual Maintenance Contracts (AMC) across all ICT gear',
      'Antivirus/EDR management, patching & quarterly health reports'
    ],
    tags: ['IT Support', 'Maintenance', 'AMC Contracts', 'SLA Response'],
    sort_order: 4,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-5',
    slug: 'web-digital-solutions',
    code: '05',
    title: 'Web & Digital Solutions',
    short_scope: 'Websites, hosting, domains, SEO',
    summary: 'Fast websites, managed hosting, client-owned domains, and technical SEO.',
    description:
      'We design and maintain mobile-first corporate websites, e-commerce catalogs, and institutional portals paired with reliable hosting, SSL security, branded business email, .co.ke/.com domain registration, and search-engine optimization.',
    icon: 'Globe',
    timeline: '2–6 weeks',
    ecosystems: '.co.ke / .com domains, SSL, cPanel/Cloud VPS, Search Console',
    deliverables: [
      'Modern responsive corporate sites, portals & e-commerce builds',
      'Domain registration & DNS setup (SPF, DKIM, DMARC) in your name',
      'Managed web hosting, SSL certificates, uptime & daily backups',
      'On-page & technical SEO, sitemaps & Google Business setup'
    ],
    tags: ['Websites', 'Hosting', 'Domains', 'Business Email', 'SEO'],
    sort_order: 5,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-6',
    slug: 'cloud-data-solutions',
    code: '06',
    title: 'Cloud & Data Solutions',
    short_scope: 'AWS, Azure, backups, databases',
    summary: 'Cloud architecture, automated 3-2-1 backups, and database administration.',
    description:
      'Move critical workloads to the cloud safely without runaway bills. We provision AWS and Microsoft Azure environments, migrate Microsoft 365 email, implement ransomware-resistant off-site backups with restore testing, and tune core databases.',
    icon: 'Cloud',
    timeline: '1–6 weeks',
    ecosystems: 'AWS, Microsoft Azure, Microsoft 365, PostgreSQL, MySQL, SQL Server',
    deliverables: [
      'AWS & Microsoft Azure provisioning, IAM & cost optimization',
      'Microsoft 365 setup, migration, SharePoint/OneDrive & MFA',
      'Automated 3-2-1 backups combining local NAS & encrypted cloud',
      'PostgreSQL, MySQL/MariaDB & SQL Server tuning and recovery'
    ],
    tags: ['AWS', 'Microsoft Azure', 'Automated Backups', 'Databases', 'DR'],
    sort_order: 6,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-7',
    slug: 'communication-systems',
    code: '07',
    title: 'Communication Systems',
    short_scope: 'PBX, VoIP, intercom, conferencing',
    summary: 'IP-PBX phone systems, multi-branch VoIP, intercoms, and boardroom AV.',
    description:
      'Connect offices, wards, rooms, and satellite branches seamlessly with crystal-clear IP-PBX telephony, SIP trunks, auto-attendant IVR menus, audio/video door intercoms, and plug-and-play video conferencing rooms.',
    icon: 'PhoneCall',
    timeline: '3–14 days per site',
    ecosystems: 'Grandstream, Yeastar, Fanvil, 3CX, FreePBX, Logitech AV',
    deliverables: [
      'On-premise & cloud IP-PBX with IVR, queues & call recording',
      'VoIP desk phones, softphones & free branch-to-branch calling',
      'Audio/video gate & ward intercoms with door-release integration',
      'Boardroom displays, PTZ cameras, mics & Teams/Zoom/Meet setup'
    ],
    tags: ['IP-PBX', 'VoIP & SIP', 'Intercoms', 'Video Conferencing'],
    sort_order: 7,
    featured: true,
    is_active: true
  },
  {
    id: 'svc-8',
    slug: 'consultancy-supply',
    code: '08',
    title: 'Consultancy & Supply',
    short_scope: 'ICT audits, training, hardware',
    summary: 'Independent ICT audits, staff training, BoQs, and genuine hardware supply.',
    description:
      'Make confident technology investments backed by objective audits, clear tender/BoQ specifications, practical staff training workshops, and genuine equipment supplied through authorized distributor channels with local warranties.',
    icon: 'Briefcase',
    timeline: 'Audits: 1–2 weeks · Supply: per spec',
    ecosystems: 'HP, Dell, Lenovo, APC, Hikvision, Cisco, Ubiquiti & more',
    deliverables: [
      'Comprehensive ICT & security audits with prioritized roadmaps',
      'Brand-neutral BoQs & tender specification drafting',
      'Staff workshops: cybersecurity, M365, ERP/HMIS & admin basics',
      'Genuine hardware supply: servers, PCs, printers, POS & UPS gear'
    ],
    tags: ['ICT Audits', 'Staff Training', 'Hardware Supply', 'BoQ Specs'],
    sort_order: 8,
    featured: true,
    is_active: true
  }
];

export const DEFAULT_PROJECTS = [
  {
    id: 'prj-1',
    title: 'Hospital & Clinic Integrated ICT Stack',
    sector: 'Healthcare',
    client_label: 'Reference Architecture',
    summary:
      'End-to-end HMIS workflow paired with segmented VLAN networking, dual-ISP failover, biometric pharmacy access, IP CCTV, and automated 3-2-1 encrypted backups.',
    outcomes: [
      'Zero mixing between guest Wi-Fi, CCTV, and clinical records',
      'Dual-WAN failover + UPS keeping billing & HMIS online',
      'Nightly local + off-site cloud backup with restore checks'
    ],
    tags: ['HMIS', 'Networking', 'CCTV & Biometrics', 'Backups'],
    image_url: '',
    is_featured: true,
    sort_order: 1
  },
  {
    id: 'prj-2',
    title: 'Multi-Branch Corporate Office & VoIP Rollout',
    sector: 'Corporate',
    client_label: 'Reference Architecture',
    summary:
      'Structured Cat6A cabling, labeled server rack, encrypted site-to-site VPN tunnels connecting HQ to branches, IP-PBX telephony, and one unified AMC support contract.',
    outcomes: [
      'Zero-cost internal VoIP extensions across branches',
      'Single BoQ and one SLA covering network, voice & PCs',
      'Full as-built port schedule & credential handover'
    ],
    tags: ['LAN/WAN', 'IP-PBX', 'AMC', 'Supply'],
    image_url: '',
    is_featured: true,
    sort_order: 2
  },
  {
    id: 'prj-3',
    title: 'Campus Fiber, Computer Lab & Perimeter CCTV',
    sector: 'Education',
    client_label: 'Reference Architecture',
    summary:
      'Armored outdoor fiber connecting administration, labs, and library with filtered student Wi-Fi, biometric staff attendance, gate CCTV, and termly lab servicing.',
    outcomes: [
      'Isolated staff & filtered student Wi-Fi networks',
      'Centralized gate & perimeter surveillance with remote review',
      'Preventive termly maintenance schedule for labs'
    ],
    tags: ['Fiber', 'Wi-Fi 6', 'CCTV', 'Training'],
    image_url: '',
    is_featured: true,
    sort_order: 3
  },
  {
    id: 'prj-4',
    title: 'SME Digital, Cloud & Disaster Recovery Baseline',
    sector: 'SME & Retail',
    client_label: 'Reference Architecture',
    summary:
      'Mobile-first corporate website, .co.ke domain owned by the client, Microsoft 365 email with SPF/DKIM/DMARC & MFA, technical SEO, and automated cloud backups.',
    outcomes: [
      '100% client ownership of domain, hosting & cloud tenant',
      'Protected business email with multi-factor authentication',
      'Search Console, sitemap & local SEO foundations live'
    ],
    tags: ['Web & SEO', 'Microsoft 365', 'AWS/Azure', 'Backups'],
    image_url: '',
    is_featured: true,
    sort_order: 4
  }
];

export const DEFAULT_PARTNERS = [
  { id: 'pt-1', name: 'Cisco', category: 'Networking', description: 'Enterprise switching, routing & security platforms', website_url: '', logo_url: '', sort_order: 1 },
  { id: 'pt-2', name: 'Ubiquiti UniFi', category: 'Networking', description: 'Managed Wi-Fi 6 access points & campus switching', website_url: '', logo_url: '', sort_order: 2 },
  { id: 'pt-3', name: 'MikroTik', category: 'Networking', description: 'Routing, dual-ISP failover & branch VPN appliances', website_url: '', logo_url: '', sort_order: 3 },
  { id: 'pt-4', name: 'Hikvision', category: 'Security', description: 'IP CCTV surveillance, ColorVu & NVR storage systems', website_url: '', logo_url: '', sort_order: 4 },
  { id: 'pt-5', name: 'ZKTeco', category: 'Security', description: 'Biometric time-attendance & door access control', website_url: '', logo_url: '', sort_order: 5 },
  { id: 'pt-6', name: 'Amazon AWS', category: 'Cloud', description: 'Scalable cloud servers, S3 backups & databases', website_url: '', logo_url: '', sort_order: 6 },
  { id: 'pt-7', name: 'Microsoft Azure & 365', category: 'Cloud', description: 'Cloud infrastructure, corporate email & collaboration', website_url: '', logo_url: '', sort_order: 7 },
  { id: 'pt-8', name: 'Grandstream & Yeastar', category: 'Communications', description: 'IP-PBX systems, VoIP phones & intercom solutions', website_url: '', logo_url: '', sort_order: 8 },
  { id: 'pt-9', name: 'Dell / HP / Lenovo', category: 'Hardware Supply', description: 'Genuine servers, laptops, desktops & warranties', website_url: '', logo_url: '', sort_order: 9 }
];

export const DEFAULT_TESTIMONIALS = [];
export const DEFAULT_INQUIRIES = [];
