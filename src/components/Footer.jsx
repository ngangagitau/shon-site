import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Lock } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, services } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const half = Math.ceil(activeServices.length / 2);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <Link to="/" className="footer__brand-pill">
                <img src="/favicon.png" alt={settings.short_name} width="32" height="25" />
                <strong>{settings.short_name}</strong>
              </Link>
              <p style={{ fontSize: 14, lineHeight: 1.65, maxWidth: '34ch', color: '#94a3b8' }}>
                {settings.brand_name}. {settings.tagline} &mdash; {settings.address}.
              </p>
              <p style={{ marginTop: 14, fontSize: 14, fontWeight: 600, color: '#fff' }}>
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
              </p>
              <p style={{ marginTop: 4, fontSize: 13.5 }}>
                <a href={`mailto:${settings.email}`} style={{ color: '#38bdf8' }}>{settings.email}</a>
              </p>
            </div>

            <div>
              <h4>Services</h4>
              <ul>
                {activeServices.slice(0, half).map((s) => (
                  <li key={s.id || s.slug}>
                    <Link to={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>More Services</h4>
              <ul>
                {activeServices.slice(half).map((s) => (
                  <li key={s.id || s.slug}>
                    <Link to={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Company</h4>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/projects">Projects &amp; Blueprints</Link></li>
                <li><Link to="/partners">Partners</Link></li>
                <li><Link to="/contact">Contact &amp; Quote</Link></li>
                <li>
                  <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#94a3b8' }}>
                    <Lock size={13} /> Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>&copy; {new Date().getFullYear()} {settings.brand_name}. All rights reserved.</span>
            <span>{settings.address}</span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${settings.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-fab"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={19} />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
