import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ServiceIcon } from '../lib/icons';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

function handleSpotlightMove(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export default function Services() {
  const { services } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);

  return (
    <>
      <Seo
        title="Services | SHON Networking & Technologies"
        description="Explore all 8 ICT divisions: Software Solutions (HMIS, ERP), Networking & Infrastructure, Security Systems (CCTV, Biometrics), Managed IT & AMC, Web & SEO, Cloud & Data (AWS, Azure), PBX/VoIP, and ICT Consultancy & Supply."
        path="/services"
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Services</span></div>
          <h1>Our ICT, Software &amp; Security Services</h1>
          <p>Explore all {activeServices.length} specialized divisions. Select any service below for full deliverables, timelines, and ecosystems.</p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="grid-4">
            {activeServices.map((s, idx) => (
              <Reveal key={s.id || s.slug} delay={(idx % 4) * 60}>
                <Link
                  to={`/services/${s.slug}`}
                  className="svc-card svc-card--light"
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
                  <p>{s.summary || s.short_scope}</p>
                  <div className="tag-list">
                    {(s.tags || []).slice(0, 3).map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <div className="svc-card__foot">
                    <span>View Full Details</span>
                    <ArrowRight size={15} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Need Multiple Services Combined?</h2>
              <p>We bundle cabling, CCTV, VoIP, software, cloud backups, and AMC into one itemized quote and single SLA.</p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-lg">Request Combined Quote <ArrowRight className="arrow" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
