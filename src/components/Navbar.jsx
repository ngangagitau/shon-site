import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, Mail, MapPin, Lock, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ServiceIcon } from '../lib/icons';

export default function Navbar() {
  const { settings, services } = useSite();
  const activeServices = services.filter((s) => s.is_active !== false);
  const [dropOpen, setDropOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDropOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDropOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');
  const telHref = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__group">
            <span className="topbar__item"><MapPin size={13} /> {settings.address}</span>
            <span className="topbar__item">{settings.hours}</span>
          </div>
          <div className="topbar__group">
            <a href={`mailto:${settings.email}`} className="topbar__item"><Mail size={13} /> {settings.email}</a>
            <a href={telHref} className="topbar__item"><Phone size={13} /> {settings.phone}</a>
          </div>
        </div>
      </div>

      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" className="brand">
            <img src="/favicon.png" alt={settings.short_name} width="42" height="33" />
            <span className="brand__text">
              <strong>{settings.short_name}</strong>
              <small>{settings.tagline}</small>
            </span>
          </Link>

          <nav className="nav__menu" aria-label="Primary navigation">
            <ul>
              <li className="nav__item">
                <NavLink to="/" end className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  Home
                </NavLink>
              </li>
              <li className="nav__item">
                <NavLink to="/about" className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  About Us
                </NavLink>
              </li>
              <li className={`nav__item ${dropOpen ? 'is-open' : ''}`} ref={dropRef}>
                <button
                  type="button"
                  className={`nav__link ${isServicesActive ? 'is-active' : ''}`}
                  aria-expanded={dropOpen}
                  onClick={() => setDropOpen((o) => !o)}
                >
                  Services <ChevronDown size={14} className="caret" />
                </button>
                <div className="nav__dropdown" role="menu">
                  {activeServices.map((s) => (
                    <Link key={s.id || s.slug} to={`/services/${s.slug}`} className="drop-item">
                      <span className="drop-item__icon">
                        <ServiceIcon name={s.icon} size={18} />
                      </span>
                      <span>
                        <div className="drop-item__title">{s.title}</div>
                        <div className="drop-item__desc">{s.short_scope}</div>
                      </span>
                    </Link>
                  ))}
                  <div style={{ gridColumn: '1 / -1', borderTop: '1px solid #e2e8f0', paddingTop: 10, marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingInline: 8 }}>
                    <span style={{ fontSize: 12.5, color: '#64748b' }}>Need multiple services under one quote?</span>
                    <Link to="/services" style={{ fontSize: 13, fontWeight: 700, color: '#2563eb', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      All Services <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </li>
              <li className="nav__item">
                <NavLink to="/projects" className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  Projects
                </NavLink>
              </li>
              <li className="nav__item">
                <NavLink to="/partners" className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  Partners
                </NavLink>
              </li>
              <li className="nav__item">
                <NavLink to="/contact" className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="nav__actions">
            <Link to="/admin" className="nav__admin-link" title="Admin Portal">
              <Lock size={12} /> Admin
            </Link>
            <Link to="/contact" className="btn btn-primary btn-sm">
              Get a Quote
            </Link>
            <button type="button" className="nav__toggle" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer" onClick={(e) => { if (e.target === e.currentTarget) setDrawerOpen(false); }}>
          <div className="drawer__panel">
            <div className="drawer__head">
              <Link to="/" className="brand">
                <img src="/favicon.png" alt={settings.short_name} width="34" height="27" />
                <span className="brand__text">
                  <strong>{settings.short_name}</strong>
                  <small>Menu</small>
                </span>
              </Link>
              <button type="button" className="nav__toggle" style={{ display: 'inline-flex' }} onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>

            <div>
              <div className="drawer__label">Pages</div>
              <Link to="/" className="drawer__link">Home</Link>
              <Link to="/about" className="drawer__link">About Us</Link>
              <Link to="/services" className="drawer__link">All Services</Link>
              <Link to="/projects" className="drawer__link">Projects &amp; Blueprints</Link>
              <Link to="/partners" className="drawer__link">Partners</Link>
              <Link to="/contact" className="drawer__link">Contact &amp; Quote</Link>
              <Link to="/admin" className="drawer__link"><span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Lock size={14} /> Admin Portal (cPanel)</span></Link>
            </div>

            <div>
              <div className="drawer__label">Services ({activeServices.length})</div>
              {activeServices.map((s) => (
                <Link key={s.id || s.slug} to={`/services/${s.slug}`} className="drawer__link">
                  <span>{s.title}<small>{s.short_scope}</small></span>
                </Link>
              ))}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
