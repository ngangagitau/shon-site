import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MessageCircle, ShieldAlert, Sliders, Crown, Eye } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const { godConfig, settings, isAdmin } = useSite();
  const toggles = godConfig.toggles || {};
  const maintenance = godConfig.maintenance || {};

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (maintenance.enabled && !isAdmin) {
    return (
      <div className="maintenance-screen">
        <div className="maintenance-card">
          <div className="maintenance-icon">
            <ShieldAlert size={30} />
          </div>
          <img
            src={godConfig.theme?.brand_banner_url || '/hero.png'}
            alt={settings.brand_name}
            style={{ maxWidth: 220, margin: '0 auto 20px' }}
          />
          <h1>{maintenance.title || "We're Upgrading Our Platform"}</h1>
          <p>{maintenance.message}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 24 }}>
            <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="btn btn-primary btn-sm">
              <Phone size={15} /> {settings.phone}
            </a>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
              <MessageCircle size={15} /> WhatsApp
            </a>
            <a href={`mailto:${settings.email}`} className="btn btn-outline-light btn-sm">
              <Mail size={15} /> {settings.email}
            </a>
          </div>
          <div style={{ marginTop: 24 }}>
            <Link to="/admin" style={{ fontSize: 12, color: '#94a3b8' }}>Admin Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {toggles.show_scroll_progress !== false && (
        <div className="scroll-progress" id="scroll-progress" />
      )}
      <Navbar />
      <main>{children}</main>
      <Footer />

      {/* Floating God Mode Quick Bar for signed-in Admin browsing live site */}
      {isAdmin && (
        <div className="god-live-bar" role="region" aria-label="God Mode Admin Bar">
          <span className="god-live-bar__badge">
            <Crown size={14} /> God Mode
          </span>
          {maintenance.enabled && (
            <span style={{ fontSize: 11.5, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Eye size={13} /> Maintenance ON
            </span>
          )}
          <Link to="/admin?tab=godmode" className="god-live-bar__btn">
            <Sliders size={13} /> Open Studio
          </Link>
          <Link to="/admin" className="god-live-bar__btn god-live-bar__btn--alt">
            cPanel
          </Link>
        </div>
      )}
    </>
  );
}
