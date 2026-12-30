import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  FileCheck2,
  Wrench,
  Clock,
  Star,
  Award
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ServiceIcon } from '../lib/icons';
import NetworkCanvas from '../components/NetworkCanvas';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

function handleSpotlightMove(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Home() {
  const { settings, services, projects, partners, testimonials } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const featuredProjects = projects.filter((p) => p.is_featured !== false).slice(0, 4);
  const activeTestimonials = testimonials.filter((t) => t.is_active !== false);

  const marqueeItems = partners.length
    ? partners.map((p) => p.name)
    : ['Cisco', 'Ubiquiti', 'MikroTik', 'Hikvision', 'ZKTeco', 'AWS', 'Azure', 'Grandstream'];

  return (
    <>
      <Seo
        title={`${settings.brand_name} | ICT, Software & Security Solutions Kenya`}
        description="On-site and remote ICT solutions across Kenya: Software Solutions (HMIS, ERP), Networking & Infrastructure, CCTV & Biometrics, Managed IT & AMC, Web & SEO, Cloud & Data (AWS, Azure), PBX/VoIP, and ICT Consultancy & Supply."
        path="/"
      />
      {/* 1. HERO — Deep Navy with live connected-nodes animation */}
      <section className="hero">
        <NetworkCanvas />
        <div className="container">
          <div className="hero__grid">
            <div>
              <div className="hero__badge">
                <span className="pulse-dot" />
                <span>{settings.hero_badge}</span>
              </div>
              <h1 className="hero__title">{settings.hero_title}</h1>
              <p className="hero__subtitle">{settings.hero_subtitle}</p>
              <div className="hero__actions">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  {settings.hero_cta_primary} <ArrowRight className="arrow" />
                </Link>
                <Link to="/services" className="btn btn-outline-light btn-lg">
                  {settings.hero_cta_secondary}
                </Link>
              </div>
            </div>

            <div className="hero__panel">
              <div className="hero__panel-head">
                <span>Our 8 Core Divisions</span>
                <span>Click to explore</span>
              </div>
              <div className="hero__panel-list">
                {activeServices.slice(0, 8).map((s) => (
                  <Link key={s.id || s.slug} to={`/services/${s.slug}`} className="hero__svc-chip">
                    <ServiceIcon name={s.icon} size={17} />
                    <span>{s.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAND */}
      <div className="stats-band">
        <div className="container stats-grid">
          <div className="stat-cell">
            <strong>{settings.stat_1_value}</strong>
            <span>{settings.stat_1_label}</span>
          </div>
          <div className="stat-cell">
            <strong>{settings.stat_2_value}</strong>
            <span>{settings.stat_2_label}</span>
          </div>
          <div className="stat-cell">
            <strong>{settings.stat_3_value}</strong>
            <span>{settings.stat_3_label}</span>
          </div>
          <div className="stat-cell">
            <strong>{settings.stat_4_value}</strong>
            <span>{settings.stat_4_label}</span>
          </div>
        </div>
      </div>

      {/* 3. MARQUEE */}
      <div className="marquee" aria-label="Technology ecosystems">
        <div className="marquee__track">
          {[...marqueeItems, ...marqueeItems].map((name, i) => (
            <span key={`${name}-${i}`} className="marquee__item">{name}</span>
          ))}
        </div>
      </div>

      {/* 4. INTRO — Light Band */}
      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
            <Reveal>
              <span className="section-heading__eyebrow">Who We Are</span>
              <h2 className="section-heading__title">{settings.intro_title}</h2>
              <p className="section-heading__sub">{settings.intro_body}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                <Link to="/about" className="btn btn-navy">About {settings.short_name} <ArrowRight className="arrow" /></Link>
                <Link to="/contact" className="btn btn-outline-dark">Talk to an Expert</Link>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 20, padding: 40, textAlign: 'center', boxShadow: '0 20px 50px -24px rgba(11,31,51,0.18)' }}>
                <img src="/hero.png" alt={settings.brand_name} style={{ maxWidth: 320, width: '100%', margin: '0 auto 22px' }} />
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 18, display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap', fontSize: 13.5 }}>
                  <div><strong style={{ color: '#0b1f33', display: 'block' }}>{settings.founder_name}</strong><span style={{ color: '#64748b' }}>{settings.founder_role}</span></div>
                  <div><strong style={{ color: '#0b1f33', display: 'block' }}>Est. {settings.founded_year}</strong><span style={{ color: '#64748b' }}>{settings.address}</span></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. SERVICES — Dark Navy Spotlight Grid (all 8 exact divisions) */}
      <section className="section section--dark">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 44 }}>
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <span className="section-heading__eyebrow">Our Services</span>
              <h2 className="section-heading__title">Complete ICT, Software &amp; Security Solutions</h2>
              <p className="section-heading__sub">Eight specialized divisions working under one Bill of Quantities and one SLA.</p>
            </div>
            <Link to="/services" className="btn btn-outline-light">View All Services <ArrowRight className="arrow" /></Link>
          </div>

          <div className="grid-4">
            {activeServices.map((s, idx) => (
              <Reveal key={s.id || s.slug} delay={(idx % 4) * 60}>
                <Link
                  to={`/services/${s.slug}`}
                  className="svc-card"
                  style={{ height: '100%' }}
                  onMouseMove={handleSpotlightMove}
                >
                  <div className="svc-card__top">
                    <div className="svc-card__icon">
                      <ServiceIcon name={s.icon} size={22} />
                    </div>
                    <span className="svc-card__num">{s.code}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.short_scope}</p>
                  <div className="svc-card__foot">
                    <span>Explore Service</span>
                    <ArrowRight size={15} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US — Light Feature Grid */}
      <section className="section section--light">
        <div className="container">
          <Reveal>
            <div className="section-heading section-heading--center">
              <span className="section-heading__eyebrow">Why Choose {settings.short_name}</span>
              <h2 className="section-heading__title">Built to Work. Backed by Accountability.</h2>
              <p className="section-heading__sub">Real engineering habits that protect your uptime, security, and budget.</p>
            </div>
          </Reveal>

          <div className="grid-3">
            {[
              { icon: Zap, title: 'One Partner, 8 Divisions', text: 'No finger-pointing between separate cabling, CCTV, software, and cloud vendors.' },
              { icon: FileCheck2, title: 'Clear BoQs & Handover', text: 'Itemized quotes before work starts, labeled ports, network diagrams, and admin credentials at handover.' },
              { icon: Shield, title: 'Security-First Setup', text: 'Separate VLANs, changed default logins, MFA enforcement, and 3-2-1 encrypted backups.' },
              { icon: Wrench, title: 'Built for Kenya', text: 'UPS power sizing, dual-ISP failover, M-Pesa integrations, and warranty-backed local hardware.' },
              { icon: Clock, title: 'Responsive AMC Support', text: 'Fixed-fee Annual Maintenance Contracts with ≤15 min target P1 response and preventive servicing.' },
              { icon: Award, title: '100% Client Ownership', text: 'Your domains, cloud tenants, software logins, and documentation remain squarely in your name.' }
            ].map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 70}>
                <div className="feature-card" style={{ height: '100%' }}>
                  <div className="feature-card__icon"><item.icon size={22} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROJECTS / REFERENCE ARCHITECTURES — Muted Band */}
      <section className="section section--muted">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 44 }}>
            <div className="section-heading" style={{ marginBottom: 0 }}>
              <span className="section-heading__eyebrow">Projects &amp; Blueprints</span>
              <h2 className="section-heading__title">Solutions Across Key Sectors</h2>
              <p className="section-heading__sub">See how our divisions combine for hospitals, corporates, schools, and growing SMEs.</p>
            </div>
            <Link to="/projects" className="btn btn-navy">All Projects <ArrowRight className="arrow" /></Link>
          </div>

          <div className="grid-2">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 80}>
                <div className="project-card" style={{ height: '100%' }}>
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.title} className="project-card__img" />
                  ) : (
                    <div className="project-card__band" />
                  )}
                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span>{p.sector}</span>
                      <span style={{ color: '#64748b' }}>{p.client_label}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.summary}</p>
                    {Array.isArray(p.outcomes) && p.outcomes.length > 0 && (
                      <ul className="check-list">
                        {p.outcomes.slice(0, 3).map((o) => (
                          <li key={o}><CheckCircle2 /><span>{o}</span></li>
                        ))}
                      </ul>
                    )}
                    <div className="tag-list" style={{ marginTop: 'auto', paddingTop: 10 }}>
                      {(p.tags || []).map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OPTIONAL TESTIMONIALS (only rendered when added in /admin!) */}
      {activeTestimonials.length > 0 && (
        <section className="section section--light">
          <div className="container">
            <div className="section-heading section-heading--center">
              <span className="section-heading__eyebrow">Client Feedback</span>
              <h2 className="section-heading__title">What Our Clients Say</h2>
            </div>
            <div className="grid-3">
              {activeTestimonials.map((t) => (
                <div key={t.id} className="feature-card">
                  <div style={{ display: 'flex', gap: 3, color: '#f59e0b', marginBottom: 12 }}>
                    {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                      <Star key={idx} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <p style={{ fontStyle: 'italic', color: '#0f172a', marginBottom: 16 }}>"{t.quote}"</p>
                  <strong style={{ display: 'block', color: '#0b1f33', fontSize: 14.5 }}>{t.author}</strong>
                  <span style={{ fontSize: 13, color: '#64748b' }}>{t.role_org}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. CTA BANNER */}
      <section className="section section--light">
        <div className="container">
          <Reveal>
            <div className="cta-banner">
              <div>
                <h2>Ready to Upgrade Your IT &amp; Security?</h2>
                <p>Request a site survey, itemized BoQ, software discovery call, or Annual Maintenance Contract quote today.</p>
              </div>
              <div className="cta-banner__actions">
                <Link to="/contact" className="btn btn-primary btn-lg">Get a Free Quote <ArrowRight className="arrow" /></Link>
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="btn btn-outline-light btn-lg">{settings.phone}</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
