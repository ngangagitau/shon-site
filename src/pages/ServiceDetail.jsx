import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Layers } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ServiceIcon } from '../lib/icons';
import Seo from '../components/Seo';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services, settings } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const service = activeServices.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Service not found</h1>
          <p style={{ margin: '12px 0 24px', color: '#475569' }}>Browse all available services below.</p>
          <Link to="/services" className="btn btn-navy"><ArrowLeft size={16} /> All Services</Link>
        </div>
      </section>
    );
  }

  const others = activeServices.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.description || service.summary,
        serviceType: service.short_scope,
        areaServed: { '@type': 'Country', name: 'Kenya' },
        provider: { '@id': 'https://shonnetworking.co.ke/#organization' },
        url: `https://shonnetworking.co.ke/services/${service.slug}`
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shonnetworking.co.ke/' },
          { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://shonnetworking.co.ke/services' },
          { '@type': 'ListItem', position: 3, name: service.title, item: `https://shonnetworking.co.ke/services/${service.slug}` }
        ]
      }
    ]
  };

  return (
    <>
      <Seo
        title={`${service.title} | ${settings.brand_name}`}
        description={`${service.short_scope}. ${service.summary}`}
        path={`/services/${service.slug}`}
        jsonLd={serviceJsonLd}
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/services">Services</Link> / <span>{service.title}</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span className="svc-card__icon" style={{ width: 52, height: 52 }}>
              <ServiceIcon name={service.icon} size={26} />
            </span>
            <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Division {service.code} &middot; {service.short_scope}
            </span>
          </div>
          <h1>{service.title}</h1>
          <p>{service.summary}</p>
          <div className="hero__actions">
            <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn btn-primary btn-lg">
              Request a Quote <ArrowRight className="arrow" />
            </Link>
            <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="btn btn-outline-light btn-lg">
              Call {settings.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: 'start' }}>
            <div>
              <span className="section-heading__eyebrow">Overview</span>
              <h2 className="section-heading__title" style={{ fontSize: '2rem' }}>What We Deliver</h2>
              <p style={{ marginTop: 14, color: '#475569', lineHeight: 1.72, fontSize: '1.02rem' }}>
                {service.description}
              </p>

              <h3 style={{ marginTop: 32, marginBottom: 14, color: '#0b1f33' }}>Key Deliverables</h3>
              <ul className="check-list">
                {(service.deliverables || []).map((item) => (
                  <li key={item} style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: 10, border: '1px solid #e2e8f0' }}>
                    <CheckCircle2 />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="info-card">
                <h2>Quick Specifications</h2>
                <div className="info-row">
                  <div className="info-row__icon"><Clock size={19} /></div>
                  <div>
                    <small>Typical Timeline</small>
                    <p>{service.timeline}</p>
                  </div>
                </div>
                {service.ecosystems && (
                  <div className="info-row">
                    <div className="info-row__icon"><Layers size={19} /></div>
                    <div>
                      <small>Platforms &amp; Ecosystems</small>
                      <p style={{ fontSize: 14, color: '#cbd5e1' }}>{service.ecosystems}</p>
                    </div>
                  </div>
                )}
                <div>
                  <small style={{ color: '#38bdf8', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Capabilities</small>
                  <div className="tag-list" style={{ marginTop: 10 }}>
                    {(service.tags || []).map((t) => (
                      <span key={t} className="tag tag--dark">{t}</span>
                    ))}
                  </div>
                </div>
                <Link to={`/contact?service=${encodeURIComponent(service.title)}`} className="btn btn-primary">
                  Get an Itemized Quote <ArrowRight className="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <h2 className="section-heading__title" style={{ fontSize: '1.75rem', marginBottom: 26 }}>Explore Other Divisions</h2>
          <div className="grid-4">
            {others.slice(0, 4).map((s) => (
              <Link key={s.id || s.slug} to={`/services/${s.slug}`} className="feature-card">
                <div className="feature-card__icon"><ServiceIcon name={s.icon} size={20} /></div>
                <h3>{s.title}</h3>
                <p style={{ fontSize: 13.5 }}>{s.short_scope}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
