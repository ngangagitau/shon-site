import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Mail } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

export default function About() {
  const { settings, godConfig } = useSite();
  const theme = godConfig.theme || {};
  const timeline = godConfig.timeline || [];

  return (
    <>
      <Seo
        title={`About Us | ${settings.brand_name}`}
        description={`Founded in ${settings.founded_year} by ${settings.founder_name}, ${settings.brand_name} delivers on-site and remote software, networking, security, cloud, and IT support across Kenya.`}
        path="/about"
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>About Us</span></div>
          <h1>About {settings.brand_name}</h1>
          <p>{settings.intro_body}</p>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'center' }}>
            <Reveal>
              <span className="section-heading__eyebrow">Our Story</span>
              <h2 className="section-heading__title">One Accountable Team Instead of Five Vendors</h2>
              <p className="section-heading__sub">
                Too many organizations juggle separate contractors for cabling, CCTV, phone systems, websites, and software — with nobody taking ownership when outages happen.
              </p>
              <p style={{ marginTop: 14, color: 'var(--ink-muted)', lineHeight: 1.7 }}>
                Since {settings.founded_year}, {settings.short_name} has operated as a lean, mobile and remote-first engineering team with a disciplined goal: deliver clean, documented, standards-compliant systems that businesses, hospitals, schools, and institutions can rely on every day.
              </p>
              <ul className="check-list" style={{ marginTop: 22 }}>
                <li><CheckCircle2 /><span>Itemized Bills of Quantities before installation begins</span></li>
                <li><CheckCircle2 /><span>Labeled cabling, IP tables &amp; full handover docs</span></li>
                <li><CheckCircle2 /><span>100% client ownership of domains, logins &amp; cloud accounts</span></li>
                <li><CheckCircle2 /><span>Responsive local &amp; remote support across Kenya</span></li>
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 20, padding: 40, textAlign: 'center' }}>
                <img
                  src={theme.brand_banner_url || '/hero.png'}
                  alt={settings.brand_name}
                  style={{ maxWidth: 320, width: '100%', margin: '0 auto 24px', borderRadius: 12 }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, borderTop: '1px solid #e2e8f0', paddingTop: 20, textAlign: 'left' }}>
                  <div><strong style={{ color: 'var(--navy)', fontSize: 13 }}>Founded</strong><div style={{ color: '#475569' }}>{settings.founded_year}</div></div>
                  <div><strong style={{ color: 'var(--navy)', fontSize: 13 }}>Delivery</strong><div style={{ color: '#475569' }}>On-Site &amp; Remote (Kenya)</div></div>
                  <div><strong style={{ color: 'var(--navy)', fontSize: 13 }}>Email</strong><div style={{ color: 'var(--accent-blue)', fontSize: 13.5 }}>{settings.email}</div></div>
                  <div><strong style={{ color: 'var(--navy)', fontSize: 13 }}>Phone</strong><div style={{ color: '#475569' }}>{settings.phone}</div></div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="grid-2" style={{ gap: 40, alignItems: 'start' }}>
            <Reveal>
              <div className="feature-card">
                <span className="section-heading__eyebrow">Leadership</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                  {theme.founder_photo_url ? (
                    <img
                      src={theme.founder_photo_url}
                      alt={settings.founder_name}
                      style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'cover', border: '2px solid var(--accent)' }}
                    />
                  ) : (
                    <div style={{ width: 58, height: 58, borderRadius: 12, background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20 }}>
                      {(settings.founder_name || 'JG').split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <h3 style={{ margin: 0 }}>{settings.founder_name}</h3>
                    <span style={{ color: 'var(--accent-blue)', fontSize: 13.5, fontWeight: 600 }}>{settings.founder_role}</span>
                  </div>
                </div>
                <p>{settings.founder_bio}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
                  <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                  <a href={`mailto:${settings.email}`} className="btn btn-outline-dark btn-sm">
                    <Mail size={15} /> Email
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="feature-card">
                <span className="section-heading__eyebrow">Our Progression</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8 }}>
                  {timeline.map((item) => (
                    <div key={item.id || item.year} style={{ borderLeft: '3px solid var(--accent)', paddingLeft: 16 }}>
                      <strong style={{ color: 'var(--accent-blue)', fontSize: 12.5 }}>{item.year}</strong>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--navy)' }}>{item.title}</div>
                      <p style={{ fontSize: 13.5, marginTop: 2 }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/contact" className="btn btn-primary btn-lg">Work With {settings.short_name} <ArrowRight className="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
