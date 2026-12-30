import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Seo from '../components/Seo';

export default function Contact() {
  const { settings, services, submitInquiry, isSupabaseConfigured } = useSite();
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    location: '',
    service: params.get('service') || '',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const svc = params.get('service');
    if (svc) setForm((f) => ({ ...f, service: svc }));
  }, [params]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setResult(null);
    try {
      const res = await submitInquiry(form);
      const summary = [
        `Hello ${settings.brand_name},`,
        `Name: ${form.name}`,
        form.organization ? `Organization: ${form.organization}` : null,
        `Phone: ${form.phone}`,
        `Email: ${form.email}`,
        form.location ? `Location: ${form.location}` : null,
        `Service: ${form.service}`,
        '',
        form.message
      ].filter((x) => x !== null).join('\n');

      setResult({
        savedTo: res.savedTo,
        waUrl: `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(summary)}`
      });
      setForm({ name: '', organization: '', email: '', phone: '', location: '', service: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not submit inquiry. Please use WhatsApp or email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title={`Contact & Request a Quote | ${settings.brand_name}`}
        description="Request an ICT site survey, itemized quote, custom software consultation, or AMC support contract. On-site and remote service delivery across Kenya."
        path="/contact"
      />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link to="/">Home</Link> / <span>Contact</span></div>
          <h1>Get a Quote or Book a Site Survey</h1>
          <p>We operate remotely and dispatch engineers directly to client sites across Kenya &mdash; reach out by phone, WhatsApp, email, or the form below.</p>
        </div>
      </section>

      <section className="section section--muted">
        <div className="container">
          <div className="contact-grid">
            <div className="info-card">
              <h2>Contact Information</h2>
              <div className="info-row">
                <div className="info-row__icon"><Phone size={19} /></div>
                <div>
                  <small>Phone &amp; WhatsApp</small>
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
                </div>
              </div>
              <div className="info-row">
                <div className="info-row__icon"><Mail size={19} /></div>
                <div>
                  <small>Email</small>
                  <p><a href={`mailto:${settings.email}`}>{settings.email}</a></p>
                  <p style={{ fontSize: 13.5, color: '#94a3b8' }}>Support: {settings.support_email}</p>
                </div>
              </div>
              <div className="info-row">
                <div className="info-row__icon"><MapPin size={19} /></div>
                <div>
                  <small>Service Coverage</small>
                  <p>{settings.address}</p>
                  <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 3 }}>
                    Online consultations &amp; on-site technician dispatch by appointment.
                  </p>
                </div>
              </div>
              <div className="info-row">
                <div className="info-row__icon"><Clock size={19} /></div>
                <div>
                  <small>Support Hours</small>
                  <p style={{ fontSize: 14 }}>{settings.hours}</p>
                </div>
              </div>
              <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <MessageCircle size={17} /> Chat on WhatsApp
              </a>
            </div>

            <div className="form-card">
              <h2 style={{ color: '#0b1f33', marginBottom: 6 }}>Send Us Your Requirements</h2>
              <p style={{ fontSize: 14, color: '#64748b', marginBottom: 22 }}>
                {isSupabaseConfigured
                  ? 'Connected live to our quote desk inbox.'
                  : 'Saves into the Admin Portal inbox (local demo mode until Supabase .env is connected).'}
              </p>

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="field">
                  <label htmlFor="c-name">Full Name *</label>
                  <input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" />
                </div>
                <div className="field">
                  <label htmlFor="c-org">Company / Institution</label>
                  <input id="c-org" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} placeholder="Optional" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email *</label>
                  <input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.co.ke" />
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Phone / WhatsApp *</label>
                  <input id="c-phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+254 7XX XXX XXX" />
                </div>
                <div className="field">
                  <label htmlFor="c-loc">Site Location</label>
                  <input id="c-loc" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Nyeri, Nanyuki, Nairobi" />
                </div>
                <div className="field">
                  <label htmlFor="c-svc">Service Needed *</label>
                  <select id="c-svc" required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s.id || s.slug} value={s.title}>{s.title}</option>
                    ))}
                    <option value="Multiple Services / Combined">Multiple Services / Combined</option>
                  </select>
                </div>
                <div className="field field--full">
                  <label htmlFor="c-msg">Project Details *</label>
                  <textarea id="c-msg" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe what you need installed, built, supplied, or maintained..." />
                </div>
                <div className="field field--full">
                  <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ width: '100%' }}>
                    <Send size={16} /> {submitting ? 'Sending...' : 'Submit Quote Request'}
                  </button>
                </div>
              </form>

              {error && <div className="alert-error">{error}</div>}
              {result && (
                <div className="alert-success">
                  <strong>Thank you! Your inquiry has been received</strong>{' '}
                  ({result.savedTo === 'supabase' ? 'saved to Supabase inbox' : 'saved in Admin Portal inbox'}).
                  <div style={{ marginTop: 10 }}>
                    <a href={result.waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
                      <MessageCircle size={15} /> Also send via WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
