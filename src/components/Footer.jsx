import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Lock } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, services, godConfig } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const half = Math.ceil(activeServices.length / 2);
  const toggles = godConfig.toggles || {};
  const logoSrc = godConfig.theme?.logo_url || '/favicon.png';
  const customFooterPages = (godConfig.custom_pages || []).filter(
    (p) => p.show_in_footer && p.is_published !== false
  );
  const socials = [
    { label: 'Facebook', url: settings.facebook_url },
    { label: 'LinkedIn', url: settings.linkedin_url },
    { label: 'X / Twitter', url: settings.twitter_url },
    { label: 'Instagram', url: settings.instagram_url }
  ].filter((s) => s.url && s.url.trim());

  const copyrightText =
    godConfig.copy?.footer_copyright?.trim() ||
    `© ${new Date().getFullYear()} ${settings.brand_name}. All rights reserved.`;

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <Link to="/" className="footer__brand-pill">
                <img src={logoSrc} alt={settings.short_name} width="32" height="25" />
                <strong>{settings.short_name}</strong>
              </Link>
              <p style={{ fontSize: 14, lineHeight: 1.65, maxWidth: '34ch', color: '#94a3b8' }}>
                {settings.brand_name}. {settings.tagline} &mdash; {settings.address}.
              </p>
              <p style={{ marginTop: 14, fontSize: 14, fontWeight: 600, color: '#fff' }}>
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
              </p>
              <p style={{ marginTop: 4, fontSize: 13.5 }}>
                <a href={`mailto:${settings.email}`} style={{ color: 'var(--accent-bright)' }}>{settings.email}</a>
              </p>
              {socials.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 12.5, padding: '4px 10px', borderRadius: 6, background: 'rgba(255,255,255,0.08)', color: '#e2e8f0' }}
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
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
                {customFooterPages.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/p/${p.slug}`}>{p.title}</Link>
                  </li>
                ))}
                {toggles.show_admin_link_footer !== false && (
                  <li>
                    <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#94a3b8' }}>
                      <Lock size={13} /> Admin Portal
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>{copyrightText}</span>
            <span>{settings.address}</span>
          </div>
        </div>
      </footer>

      {toggles.show_whatsapp_fab !== false && (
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
      )}
    </>
  );
}
