import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Seo from '../components/Seo';

export default function CustomPage() {
  const { slug } = useParams();
  const { godConfig, settings } = useSite();
  const page = (godConfig.custom_pages || []).find(
    (p) => p.slug === slug && p.is_published !== false
  );

  if (!page) {
    return (
      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Page not found</h1>
          <p style={{ color: '#64748b', margin: '12px 0 24px' }}>This custom page does not exist or is unpublished.</p>
          <Link to="/" className="btn btn-navy"><ArrowLeft size={16} /> Back Home</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <Seo
        title={`${page.title} | ${settings.brand_name}`}
        description={page.subtitle || page.body?.slice(0, 150)}
        path={`/p/${page.slug}`}
        image={page.image_url || '/hero.png'}
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>{page.title}</span></div>
          <h1>{page.title}</h1>
          {page.subtitle && <p>{page.subtitle}</p>}
        </div>
      </section>

      <section className="section section--light">
        <div className="container" style={{ maxWidth: 880 }}>
          {page.image_url && (
            <img
              src={page.image_url}
              alt={page.title}
              style={{ width: '100%', maxHeight: 420, objectFit: 'cover', borderRadius: 16, marginBottom: 32, boxShadow: '0 20px 44px -20px rgba(0,0,0,0.2)' }}
            />
          )}
          {page.body && (
            <div style={{ fontSize: '1.05rem', lineHeight: 1.78, color: 'var(--ink-muted)', whiteSpace: 'pre-line' }}>
              {page.body}
            </div>
          )}
          {Array.isArray(page.bullets) && page.bullets.length > 0 && (
            <ul className="check-list" style={{ marginTop: 28 }}>
              {page.bullets.map((b) => (
                <li key={b} style={{ background: 'var(--bg-muted)', padding: '14px 16px', borderRadius: 10 }}>
                  <CheckCircle2 /><span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {page.cta_label && page.cta_url && (
            <div style={{ marginTop: 34 }}>
              <Link to={page.cta_url} className="btn btn-primary btn-lg">
                {page.cta_label} <ArrowRight className="arrow" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
