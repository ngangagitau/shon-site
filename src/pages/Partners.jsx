import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

export default function Partners() {
  const { partners } = useSite();

  return (
    <>
      <Seo
        title="Technology Partners & Ecosystems | SHON Networking & Technologies"
        description="Enterprise networking, security, cloud, communication, and hardware ecosystems deployed and supported by SHON Networking & Technologies across Kenya."
        path="/partners"
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Partners</span></div>
          <h1>Technology Ecosystems &amp; Hardware Partners</h1>
          <p>We specify and supply genuine, warranty-backed hardware and proven cloud platforms suited for Kenyan business operations.</p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="grid-3">
            {partners.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 60}>
                <div className="feature-card" style={{ height: '100%' }}>
                  {p.logo_url ? (
                    <div className="partner-logo-box">
                      <img src={p.logo_url} alt={p.name} loading="lazy" />
                    </div>
                  ) : (
                    <div className="feature-card__icon"><Layers size={20} /></div>
                  )}
                  <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#2563eb' }}>
                    {p.category}
                  </span>
                  <h3 style={{ marginTop: 4 }}>{p.name}</h3>
                  <p>{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/contact?service=Consultancy%20%26%20Supply" className="btn btn-primary btn-lg">
            Request Hardware Quote <ArrowRight className="arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
