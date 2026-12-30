export const THEME_PRESETS = [
  {
    id: 'spotlight-navy',
    name: 'Spotlight Navy',
    description: 'Corporate deep navy with crisp sky-blue accents',
    theme: {
      navy: '#0b1f33',
      navy_deep: '#071525',
      navy_mid: '#102a43',
      accent: '#0ea5e9',
      accent_bright: '#38bdf8',
      accent_blue: '#2563eb',
      bg_light: '#ffffff',
      bg_muted: '#f1f5f9',
      ink: '#0f172a',
      ink_muted: '#475569'
    }
  },
  {
    id: 'midnight-cyber',
    name: 'Midnight Cyber',
    description: 'Electric indigo and neon cyan tech aesthetic',
    theme: {
      navy: '#0f1029',
      navy_deep: '#07081a',
      navy_mid: '#191b42',
      accent: '#06b6d4',
      accent_bright: '#22d3ee',
      accent_blue: '#6366f1',
      bg_light: '#ffffff',
      bg_muted: '#eef2ff',
      ink: '#0f172a',
      ink_muted: '#475569'
    }
  },
  {
    id: 'emerald-enterprise',
    name: 'Emerald Enterprise',
    description: 'Confident forest slate with emerald highlights',
    theme: {
      navy: '#08261f',
      navy_deep: '#041712',
      navy_mid: '#0d3b30',
      accent: '#10b981',
      accent_bright: '#34d399',
      accent_blue: '#059669',
      bg_light: '#ffffff',
      bg_muted: '#ecfdf5',
      ink: '#0f172a',
      ink_muted: '#475569'
    }
  },
  {
    id: 'royal-slate',
    name: 'Royal Slate',
    description: 'Executive charcoal slate with royal violet-blue',
    theme: {
      navy: '#111827',
      navy_deep: '#030712',
      navy_mid: '#1f2937',
      accent: '#3b82f6',
      accent_bright: '#60a5fa',
      accent_blue: '#4f46e5',
      bg_light: '#ffffff',
      bg_muted: '#f3f4f6',
      ink: '#0f172a',
      ink_muted: '#4b5563'
    }
  },
  {
    id: 'crimson-security',
    name: 'Crimson Security',
    description: 'Bold security-ops dark graphite with crisp amber-red',
    theme: {
      navy: '#1a1625',
      navy_deep: '#0d0a14',
      navy_mid: '#292238',
      accent: '#f43f5e',
      accent_bright: '#fb7185',
      accent_blue: '#e11d48',
      bg_light: '#ffffff',
      bg_muted: '#fff1f2',
      ink: '#0f172a',
      ink_muted: '#475569'
    }
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Gold',
    description: 'Premium black-navy paired with warm executive gold',
    theme: {
      navy: '#121216',
      navy_deep: '#09090c',
      navy_mid: '#1e1e26',
      accent: '#d97706',
      accent_bright: '#fbbf24',
      accent_blue: '#b45309',
      bg_light: '#ffffff',
      bg_muted: '#fefce8',
      ink: '#0f172a',
      ink_muted: '#52525b'
    }
  }
];

export const FONT_PAIRINGS = [
  { id: 'sora-inter', label: 'Sora + Inter (Default)', display: "'Sora', sans-serif", body: "'Inter', sans-serif", gf: 'Sora:wght@500;600;700;800&family=Inter:wght@400;500;600;700' },
  { id: 'space-inter', label: 'Space Grotesk + Inter', display: "'Space Grotesk', sans-serif", body: "'Inter', sans-serif", gf: 'Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700' },
  { id: 'jakarta', label: 'Plus Jakarta Sans', display: "'Plus Jakarta Sans', sans-serif", body: "'Plus Jakarta Sans', sans-serif", gf: 'Plus+Jakarta+Sans:wght@400;500;600;700;800' },
  { id: 'poppins-inter', label: 'Poppins + Inter', display: "'Poppins', sans-serif", body: "'Inter', sans-serif", gf: 'Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700' },
  { id: 'montserrat-open', label: 'Montserrat + Open Sans', display: "'Montserrat', sans-serif", body: "'Open Sans', sans-serif", gf: 'Montserrat:wght@600;700;800&family=Open+Sans:wght@400;500;600;700' }
];

export const DEFAULT_GOD_CONFIG = {
  // 1. Theme & Branding
  theme: {
    preset: 'spotlight-navy',
    navy: '#0b1f33',
    navy_deep: '#071525',
    navy_mid: '#102a43',
    accent: '#0ea5e9',
    accent_bright: '#38bdf8',
    accent_blue: '#2563eb',
    bg_light: '#ffffff',
    bg_muted: '#f1f5f9',
    ink: '#0f172a',
    ink_muted: '#475569',
    font_pairing: 'sora-inter',
    radius_style: 'rounded', // 'sharp' | 'rounded' | 'soft'
    logo_url: '/favicon.png',
    brand_banner_url: '/hero.png',
    hero_bg_url: '',
    founder_photo_url: ''
  },

  // 2. Visual Toggles & Switches
  toggles: {
    show_topbar: true,
    show_node_canvas: true,
    show_marquee: true,
    show_scroll_progress: true,
    show_whatsapp_fab: true,
    show_admin_link_nav: false,
    show_admin_link_footer: true,
    enable_animations: true,
    show_hero_panel: true
  },

  // 3. Announcement Banner
  announcement: {
    enabled: false,
    text: 'Now booking Annual Maintenance Contracts (AMC) & ICT Audits across Kenya.',
    link_label: 'Get a Quote',
    link_url: '/contact',
    bg_color: '#2563eb',
    text_color: '#ffffff'
  },

  // 4. Maintenance Mode
  maintenance: {
    enabled: false,
    title: "We're Upgrading Our Platform",
    message: 'Our website is undergoing a brief scheduled upgrade. Reach us directly on phone, WhatsApp, or email — we are open and ready to assist.'
  },

  // 5. Homepage Layout Order & Visibility
  home_sections: [
    { id: 'hero', label: 'Hero Banner', enabled: true },
    { id: 'stats', label: 'KPI Stats Band', enabled: true },
    { id: 'marquee', label: 'Partners Marquee', enabled: true },
    { id: 'intro', label: 'Who We Are (Intro)', enabled: true },
    { id: 'services', label: '8 Services Spotlight Grid', enabled: true },
    { id: 'why_us', label: 'Why Choose Us Features', enabled: true },
    { id: 'projects', label: 'Projects & Blueprints', enabled: true },
    { id: 'testimonials', label: 'Client Testimonials', enabled: true },
    { id: 'cta', label: 'Bottom Call-to-Action Banner', enabled: true }
  ],

  // 6. Editable Section Copy
  copy: {
    hero_panel_title: 'Our 8 Core Divisions',
    hero_panel_hint: 'Click to explore',
    intro_eyebrow: 'Who We Are',
    services_eyebrow: 'Our Services',
    services_title: 'Complete ICT, Software & Security Solutions',
    services_subtitle: 'Eight specialized divisions working under one Bill of Quantities and one SLA.',
    why_eyebrow: 'Why Choose SHON',
    why_title: 'Built to Work. Backed by Accountability.',
    why_subtitle: 'Real engineering habits that protect your uptime, security, and budget.',
    projects_eyebrow: 'Projects & Blueprints',
    projects_title: 'Solutions Across Key Sectors',
    projects_subtitle: 'See how our divisions combine for hospitals, corporates, schools, and growing SMEs.',
    testimonials_eyebrow: 'Client Feedback',
    testimonials_title: 'What Our Clients Say',
    cta_title: 'Ready to Upgrade Your IT & Security?',
    cta_subtitle: 'Request a site survey, itemized BoQ, software discovery call, or Annual Maintenance Contract quote today.',
    cta_primary_label: 'Get a Free Quote',
    cta_primary_url: '/contact',
    footer_copyright: ''
  },

  // 7. Editable "Why Choose Us" Features
  why_features: [
    { id: 'w-1', icon: 'Zap', title: 'One Partner, 8 Divisions', text: 'No finger-pointing between separate cabling, CCTV, software, and cloud vendors.' },
    { id: 'w-2', icon: 'FileCheck2', title: 'Clear BoQs & Handover', text: 'Itemized quotes before work starts, labeled ports, network diagrams, and admin credentials at handover.' },
    { id: 'w-3', icon: 'Shield', title: 'Security-First Setup', text: 'Separate VLANs, changed default logins, MFA enforcement, and 3-2-1 encrypted backups.' },
    { id: 'w-4', icon: 'Wrench', title: 'Built for Kenya', text: 'UPS power sizing, dual-ISP failover, M-Pesa integrations, and warranty-backed local hardware.' },
    { id: 'w-5', icon: 'Clock', title: 'Responsive AMC Support', text: 'Fixed-fee Annual Maintenance Contracts with ≤15 min target P1 response and preventive servicing.' },
    { id: 'w-6', icon: 'Award', title: '100% Client Ownership', text: 'Your domains, cloud tenants, software logins, and documentation remain squarely in your name.' }
  ],

  // 8. Editable About Page Timeline
  timeline: [
    { id: 'tl-1', year: '2021', title: 'Founded', desc: 'Launched with structured cabling, networking, and dependable business IT support.' },
    { id: 'tl-2', year: '2022', title: 'Security & AMC Practice', desc: 'Expanded into IP CCTV, biometric access control, and Annual Maintenance Contracts.' },
    { id: 'tl-3', year: '2023', title: 'Cloud & Communications', desc: 'Added AWS/Azure cloud, automated backups, IP-PBX/VoIP, and conferencing AV.' },
    { id: 'tl-4', year: '2024–Present', title: 'Unified 8-Division Model', desc: 'Integrated custom software (HMIS/ERP), web/SEO, and ICT consultancy & hardware supply.' }
  ],

  // 9. Navigation Links Manager
  nav_links: [
    { id: 'nav-home', label: 'Home', url: '/', visible: true, is_services_dropdown: false },
    { id: 'nav-about', label: 'About Us', url: '/about', visible: true, is_services_dropdown: false },
    { id: 'nav-services', label: 'Services', url: '/services', visible: true, is_services_dropdown: true },
    { id: 'nav-projects', label: 'Projects', url: '/projects', visible: true, is_services_dropdown: false },
    { id: 'nav-partners', label: 'Partners', url: '/partners', visible: true, is_services_dropdown: false },
    { id: 'nav-contact', label: 'Contact', url: '/contact', visible: true, is_services_dropdown: false }
  ],

  // 10. Custom Homepage Blocks (add unlimited extra promo/content sections!)
  custom_blocks: [],

  // 11. Custom Pages (/p/:slug)
  custom_pages: [],

  // 12. Global SEO & Custom CSS
  seo: {
    site_url: 'https://shonnetworking.co.ke',
    default_title: 'SHON Networking & Technologies | ICT, Software & Security Solutions Kenya',
    default_description: 'On-site and remote ICT solutions across Kenya: Software Solutions (HMIS, ERP), Networking & Infrastructure, CCTV & Biometrics, Managed IT & AMC, Web & SEO, Cloud & Data (AWS, Azure), PBX/VoIP, and ICT Consultancy & Supply.',
    default_keywords: 'ICT solutions Kenya, software development Kenya, HMIS Kenya, ERP Kenya, CCTV installation Kenya, networking Kenya, managed IT AMC Kenya, cloud AWS Azure Kenya',
    og_image: '/hero.png',
    ga_id: ''
  },

  // 13. Live Custom CSS Override (applied globally)
  custom_css: ''
};

export function mergeGodConfig(raw) {
  if (!raw || typeof raw !== 'object') return DEFAULT_GOD_CONFIG;
  return {
    theme: { ...DEFAULT_GOD_CONFIG.theme, ...(raw.theme || {}) },
    toggles: { ...DEFAULT_GOD_CONFIG.toggles, ...(raw.toggles || {}) },
    announcement: { ...DEFAULT_GOD_CONFIG.announcement, ...(raw.announcement || {}) },
    maintenance: { ...DEFAULT_GOD_CONFIG.maintenance, ...(raw.maintenance || {}) },
    home_sections: Array.isArray(raw.home_sections) && raw.home_sections.length
      ? raw.home_sections
      : DEFAULT_GOD_CONFIG.home_sections,
    copy: { ...DEFAULT_GOD_CONFIG.copy, ...(raw.copy || {}) },
    why_features: Array.isArray(raw.why_features) ? raw.why_features : DEFAULT_GOD_CONFIG.why_features,
    timeline: Array.isArray(raw.timeline) ? raw.timeline : DEFAULT_GOD_CONFIG.timeline,
    nav_links: Array.isArray(raw.nav_links) && raw.nav_links.length
      ? raw.nav_links
      : DEFAULT_GOD_CONFIG.nav_links,
    custom_blocks: Array.isArray(raw.custom_blocks) ? raw.custom_blocks : [],
    custom_pages: Array.isArray(raw.custom_pages) ? raw.custom_pages : [],
    seo: { ...DEFAULT_GOD_CONFIG.seo, ...(raw.seo || {}) },
    custom_css: typeof raw.custom_css === 'string' ? raw.custom_css : ''
  };
}
