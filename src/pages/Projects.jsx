import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';

export default function Projects() {
  const { projects, settings } = useSite();
  const [filter, setFilter] = useState('All');
  const sectors = ['All', ...new Set(projects.map((p) => p.sector))];
  const visible = filter === 'All' ? projects : projects.filter((p) => p.sector === filter);

  return (
    <>
      <Seo
        title={`Projects & Blueprints | ${settings.brand_name}`}
        description="ICT deployment blueprints and reference architectures for hospitals, corporates, schools, and SMEs across Kenya."
        path="/projects"
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Projects</span></div>
          <h1>Projects &amp; Reference Architectures</h1>
          <p>Real deployment blueprints showing how {settings.short_name} integrates software, networking, security, and cloud across sectors.</p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="alert-info" style={{ marginBottom: 28 }}>
            <strong>Client confidentiality:</strong> We never publish private IP diagrams or camera layouts online. Direct client references are available during scoping via <strong>{settings.email}</strong>.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {sectors.map((sec) => (
              <button
                key={sec}
                type="button"
                className={`btn btn-sm ${filter === sec ? 'btn-navy' : 'btn-outline-dark'}`}
                onClick={() => setFilter(sec)}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 70}>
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
                        {p.outcomes.map((o) => (
                          <li key={o}><CheckCircle2 /><span>{o}</span></li>
                        ))}
                      </ul>
                    )}
                    <div className="tag-list" style={{ marginTop: 'auto', paddingTop: 12 }}>
                      {(p.tags || []).map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/contact" className="btn btn-primary btn-lg">Scope a Similar Project <ArrowRight className="arrow" /></Link>
        </div>
      </section>
    </>
  );
}
