import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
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

function isExternal(url) {
  return /^https?:\/\//i.test(url || '');
}

function SmartBtn({ url = '/contact', className = 'btn btn-primary btn-lg', children }) {
  if (isExternal(url)) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={url} className={className}>
      {children}
    </Link>
  );
}

export default function Home() {
  const { settings, services, projects, partners, testimonials, godConfig } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const featuredProjects = projects.filter((p) => p.is_featured !== false).slice(0, 4);
  const activeTestimonials = testimonials.filter((t) => t.is_active !== false);

  const toggles = godConfig.toggles || {};
  const copy = godConfig.copy || {};
  const theme = godConfig.theme || {};
  const whyFeatures = godConfig.why_features || [];
  const customBlocks = (godConfig.custom_blocks || []).filter((b) => b.enabled !== false);
  const sections = (godConfig.home_sections || []).filter((s) => s.enabled !== false);

  const marqueeItems = partners.length
    ? partners.map((p) => p.name)
    : ['Cisco', 'Ubiquiti', 'MikroTik', 'Hikvision', 'ZKTeco', 'AWS', 'Azure', 'Grandstream'];

  const heroStyle = theme.hero_bg_url
    ? {
        backgroundImage: `linear-gradient(135deg, color-mix(in srgb, var(--navy-deep) 88%, transparent), color-mix(in srgb, var(--navy) 80%, transparent)), url(${theme.hero_bg_url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    : undefined;

  const renderSection = (sec) => {
    switch (sec.id) {
      case 'hero':
        return (
          <section key="hero" className="hero" style={heroStyle}>
            {toggles.show_node_canvas !== false && <NetworkCanvas />}
            <div className="container">
              <div className="hero__grid" style={toggles.show_hero_panel === false ? { gridTemplateColumns: '1fr', maxWidth: 820 } : undefined}>
                <div>
                  {settings.hero_badge && (
                    <div className="hero__badge">
                      <span className="pulse-dot" />
                      <span>{settings.hero_badge}</span>
                    </div>
                  )}
                  <h1 className="hero__title">{settings.hero_title}</h1>
                  <p className="hero__subtitle">{settings.hero_subtitle}</p>
                  <div className="hero__actions">
                    <SmartBtn url={copy.cta_primary_url || '/contact'} className="btn btn-primary btn-lg">
                      {settings.hero_cta_primary} <ArrowRight className="arrow" />
                    </SmartBtn>
                    <Link to="/services" className="btn btn-outline-light btn-lg">
                      {settings.hero_cta_secondary}
                    </Link>
                  </div>
                </div>

                {toggles.show_hero_panel !== false && (
                  <div className="hero__panel">
                    <div className="hero__panel-head">
                      <span>{copy.hero_panel_title || 'Our 8 Core Divisions'}</span>
                      <span>{copy.hero_panel_hint || 'Click to explore'}</span>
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
                )}
              </div>
            </div>
          </section>
        );

      case 'stats':
        return (
          <div key="stats" className="stats-band">
            <div className="container stats-grid">
              <div className="stat-cell"><strong>{settings.stat_1_value}</strong><span>{settings.stat_1_label}</span></div>
              <div className="stat-cell"><strong>{settings.stat_2_value}</strong><span>{settings.stat_2_label}</span></div>
              <div className="stat-cell"><strong>{settings.stat_3_value}</strong><span>{settings.stat_3_label}</span></div>
              <div className="stat-cell"><strong>{settings.stat_4_value}</strong><span>{settings.stat_4_label}</span></div>
            </div>
          </div>
        );

      case 'marquee':
        if (toggles.show_marquee === false) return null;
        return (
          <div key="marquee" className="marquee" aria-label="Technology ecosystems">
            <div className="marquee__track">
              {[...marqueeItems, ...marqueeItems].map((name, i) => (
                <span key={`${name}-${i}`} className="marquee__item">{name}</span>
              ))}
            </div>
          </div>
        );

      case 'intro':
        return (
          <section key="intro" className="section section--light">
            <div className="container">
              <div className="grid-2" style={{ alignItems: 'center', gap: 48 }}>
                <Reveal>
                  <span className="section-heading__eyebrow">{copy.intro_eyebrow || 'Who We Are'}</span>
                  <h2 className="section-heading__title">{settings.intro_title}</h2>
                  <p className="section-heading__sub">{settings.intro_body}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                    <Link to="/about" className="btn btn-navy">About {settings.short_name} <ArrowRight className="arrow" /></Link>
                    <Link to="/contact" className="btn btn-outline-dark">Talk to an Expert</Link>
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 20, padding: 40, textAlign: 'center', boxShadow: '0 20px 50px -24px rgba(11,31,51,0.18)' }}>
                    <img
                      src={theme.brand_banner_url || '/hero.png'}
                      alt={settings.brand_name}
                      style={{ maxWidth: 320, width: '100%', margin: '0 auto 22px', borderRadius: 12 }}
                    />
                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 18, display: 'flex', justifyContent: 'center', gap: 28, flexWrap: 'wrap', fontSize: 13.5 }}>
                      <div><strong style={{ color: 'var(--navy)', display: 'block' }}>{settings.founder_name}</strong><span style={{ color: '#64748b' }}>{settings.founder_role}</span></div>
                      <div><strong style={{ color: 'var(--navy)', display: 'block' }}>Est. {settings.founded_year}</strong><span style={{ color: '#64748b' }}>{settings.address}</span></div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );

      case 'services':
        return (
          <section key="services" className="section section--dark">
            <div className="container">
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 44 }}>
                <div className="section-heading" style={{ marginBottom: 0 }}>
                  <span className="section-heading__eyebrow">{copy.services_eyebrow || 'Our Services'}</span>
                  <h2 className="section-heading__title">{copy.services_title}</h2>
                  <p className="section-heading__sub">{copy.services_subtitle}</p>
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
        );

      case 'why_us':
        return (
          <section key="why_us" className="section section--light">
            <div className="container">
              <Reveal>
                <div className="section-heading section-heading--center">
                  <span className="section-heading__eyebrow">{copy.why_eyebrow || `Why Choose ${settings.short_name}`}</span>
                  <h2 className="section-heading__title">{copy.why_title}</h2>
                  <p className="section-heading__sub">{copy.why_subtitle}</p>
                </div>
              </Reveal>

              <div className="grid-3">
                {whyFeatures.map((item, i) => (
                  <Reveal key={item.id || item.title} delay={(i % 3) * 70}>
                    <div className="feature-card" style={{ height: '100%' }}>
                      <div className="feature-card__icon">
                        <ServiceIcon name={item.icon} size={22} />
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );

      case 'projects':
        return (
          <section key="projects" className="section section--muted">
            <div className="container">
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 44 }}>
                <div className="section-heading" style={{ marginBottom: 0 }}>
                  <span className="section-heading__eyebrow">{copy.projects_eyebrow || 'Projects & Blueprints'}</span>
                  <h2 className="section-heading__title">{copy.projects_title}</h2>
                  <p className="section-heading__sub">{copy.projects_subtitle}</p>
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
        );

      case 'testimonials':
        if (activeTestimonials.length === 0) return null;
        return (
          <section key="testimonials" className="section section--light">
            <div className="container">
              <div className="section-heading section-heading--center">
                <span className="section-heading__eyebrow">{copy.testimonials_eyebrow || 'Client Feedback'}</span>
                <h2 className="section-heading__title">{copy.testimonials_title}</h2>
              </div>
              <div className="grid-3">
                {activeTestimonials.map((t) => (
                  <div key={t.id} className="feature-card">
                    <div style={{ display: 'flex', gap: 3, color: '#f59e0b', marginBottom: 12 }}>
                      {Array.from({ length: t.rating || 5 }).map((_, idx) => (
                        <Star key={idx} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p style={{ fontStyle: 'italic', color: 'var(--ink)', marginBottom: 16 }}>"{t.quote}"</p>
                    <strong style={{ display: 'block', color: 'var(--navy)', fontSize: 14.5 }}>{t.author}</strong>
                    <span style={{ fontSize: 13, color: '#64748b' }}>{t.role_org}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'cta':
        return (
          <section key="cta" className="section section--light">
            <div className="container">
              <Reveal>
                <div className="cta-banner">
                  <div>
                    <h2>{copy.cta_title}</h2>
                    <p>{copy.cta_subtitle}</p>
                  </div>
                  <div className="cta-banner__actions">
                    <SmartBtn url={copy.cta_primary_url || '/contact'} className="btn btn-primary btn-lg">
                      {copy.cta_primary_label || 'Get a Free Quote'} <ArrowRight className="arrow" />
                    </SmartBtn>
                    <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="btn btn-outline-light btn-lg">
                      {settings.phone}
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Seo
        title={godConfig.seo?.default_title || `${settings.brand_name} | ICT, Software & Security Solutions Kenya`}
        description={godConfig.seo?.default_description}
        path="/"
        image={godConfig.seo?.og_image || '/hero.png'}
      />

      {sections.map(renderSection)}

      {/* God Mode Custom Homepage Blocks */}
      {customBlocks.map((block) => {
        const bgClass =
          block.style === 'dark'
            ? 'section--dark'
            : block.style === 'muted'
            ? 'section--muted'
            : 'section--light';
        return (
          <section key={block.id} className={`section ${bgClass}`}>
            <div className="container">
              <div className="grid-2" style={{ gap: 40, alignItems: 'center' }}>
                <div>
                  {block.eyebrow && <span className="section-heading__eyebrow">{block.eyebrow}</span>}
                  <h2 className="section-heading__title">{block.title}</h2>
                  {block.body && <p className="section-heading__sub">{block.body}</p>}
                  {Array.isArray(block.bullets) && block.bullets.length > 0 && (
                    <ul className="check-list" style={{ marginTop: 18 }}>
                      {block.bullets.map((b) => (
                        <li key={b} style={block.style === 'dark' ? { color: '#e2e8f0' } : undefined}>
                          <CheckCircle2 /><span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {block.cta_label && block.cta_url && (
                    <div style={{ marginTop: 24 }}>
                      <SmartBtn
                        url={block.cta_url}
                        className={`btn ${block.style === 'dark' ? 'btn-primary' : 'btn-navy'}`}
                      >
                        {block.cta_label} <ArrowRight className="arrow" />
                      </SmartBtn>
                    </div>
                  )}
                </div>
                {block.image_url && (
                  <img
                    src={block.image_url}
                    alt={block.title}
                    style={{ width: '100%', maxHeight: 380, objectFit: 'cover', borderRadius: 16, boxShadow: '0 20px 50px -20px rgba(0,0,0,0.28)' }}
                  />
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
