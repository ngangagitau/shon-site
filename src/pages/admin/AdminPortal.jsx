import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  Crown,
  Settings,
  Wrench,
  FolderKanban,
  Handshake,
  MessageSquareQuote,
  Inbox,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  ExternalLink,
  RotateCcw,
  CheckCircle2,
  Database,
  Mail,
  MessageCircle
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { ICON_NAMES, ServiceIcon } from '../../lib/icons';
import Seo from '../../components/Seo';
import ImageUploader from '../../components/ImageUploader';
import GodModeStudio from './GodModeStudio';

const EMPTY_SERVICE = {
  slug: '',
  code: '09',
  title: '',
  short_scope: '',
  summary: '',
  description: '',
  icon: 'Code2',
  timeline: '2–6 weeks',
  ecosystems: '',
  deliverables: [],
  tags: [],
  sort_order: 9,
  featured: true,
  is_active: true
};

const EMPTY_PROJECT = {
  title: '',
  sector: 'Corporate',
  client_label: 'Completed Project',
  summary: '',
  outcomes: [],
  tags: [],
  image_url: '',
  is_featured: true,
  sort_order: 1
};

const EMPTY_PARTNER = {
  name: '',
  category: 'Networking',
  description: '',
  website_url: '',
  logo_url: '',
  sort_order: 1
};

const EMPTY_TESTIMONIAL = {
  author: '',
  role_org: '',
  quote: '',
  rating: 5,
  is_active: true
};

function toLines(arr) {
  return Array.isArray(arr) ? arr.join('\n') : '';
}
function fromLines(str) {
  return str
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}
function toCsv(arr) {
  return Array.isArray(arr) ? arr.join(', ') : '';
}
function fromCsv(str) {
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function AdminPortal() {
  const {
    isSupabaseConfigured,
    isAdmin,
    signIn,
    signOut,
    settings,
    services,
    projects,
    partners,
    testimonials,
    inquiries,
    saveSettings,
    upsertService,
    deleteService,
    upsertProject,
    deleteProject,
    upsertPartner,
    deletePartner,
    upsertTestimonial,
    deleteTestimonial,
    updateInquiry,
    deleteInquiry,
    resetLocalDemo
  } = useSite();

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  // Dashboard state
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') === 'godmode' ? 'godmode' : 'dashboard');

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'godmode') setTab('godmode');
  }, [searchParams]);
  const [toast, setToast] = useState('');
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Modals
  const [svcModal, setSvcModal] = useState(null);
  const [prjModal, setPrjModal] = useState(null);
  const [ptModal, setPtModal] = useState(null);
  const [tmModal, setTmModal] = useState(null);
  const [inqFilter, setInqFilter] = useState('all');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginErr('');
    try {
      await signIn(loginEmail, loginPass);
      setSettingsDraft(settings);
    } catch (err) {
      setLoginErr(err.message || 'Invalid credentials');
    } finally {
      setLoginBusy(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="admin-login-wrap">
        <Seo title="Admin Login | SHON Networking & Technologies" path="/admin" noindex />
        <div className="admin-login-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
            <img src="/favicon.png" alt="SHON" width="44" />
            <div>
              <h1 style={{ fontSize: '1.35rem', color: '#0b1f33' }}>SHON Admin Portal</h1>
              <span style={{ fontSize: 12.5, color: '#64748b' }}>Website cPanel &amp; Content Manager</span>
            </div>
          </div>

          <div className="alert-info" style={{ marginBottom: 20 }}>
            {isSupabaseConfigured ? (
              <>
                <strong>Supabase Connected.</strong> Sign in with your Supabase Auth admin email and password.
              </>
            ) : (
              <>
                <strong>Preview Mode (.env keys not set yet).</strong> Click{' '}
                <em>Enter Preview Admin</em> to test editing everything locally. Add{' '}
                <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to <code>.env</code> for live cloud database &amp; auth.
              </>
            )}
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {isSupabaseConfigured && (
              <>
                <div className="field">
                  <label htmlFor="adm-email">Admin Email</label>
                  <input
                    id="adm-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@shonnetworking.co.ke"
                  />
                </div>
                <div className="field">
                  <label htmlFor="adm-pass">Password</label>
                  <input
                    id="adm-pass"
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </>
            )}
            <button type="submit" className="btn btn-primary btn-lg" disabled={loginBusy}>
              {loginBusy
                ? 'Signing in...'
                : isSupabaseConfigured
                ? 'Sign In to Admin Portal'
                : 'Enter Preview Admin'}
            </button>
          </form>

          {loginErr && <div className="alert-error">{loginErr}</div>}

          <div style={{ marginTop: 22, textAlign: 'center' }}>
            <Link to="/" style={{ fontSize: 13.5, color: '#2563eb', fontWeight: 600 }}>
              &larr; Back to Live Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const newInqCount = inquiries.filter((i) => i.status === 'new').length;
  const visibleInquiries =
    inqFilter === 'all' ? inquiries : inquiries.filter((i) => i.status === inqFilter);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'godmode', label: 'God Mode', icon: Crown, highlight: true },
    { id: 'settings', label: 'Site Settings', icon: Settings },
    { id: 'services', label: 'Services', icon: Wrench, badge: services.length },
    { id: 'projects', label: 'Projects', icon: FolderKanban, badge: projects.length },
    { id: 'partners', label: 'Partners', icon: Handshake, badge: partners.length },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, badge: testimonials.length },
    { id: 'inquiries', label: 'Inquiries Inbox', icon: Inbox, badge: newInqCount, urgent: newInqCount > 0 }
  ];

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await saveSettings(settingsDraft);
      notify('Site settings saved!');
    } catch (err) {
      notify(`Error: ${err.message}`);
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="admin-shell">
      <Seo title="Admin Portal | SHON Networking & Technologies" path="/admin" noindex />
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <div className="pill"><img src="/favicon.png" alt="SHON" /></div>
          <div>
            <strong>{settings.short_name} cPanel</strong>
            <small>{isSupabaseConfigured ? 'Supabase Live' : 'Local Preview'}</small>
          </div>
        </div>

        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`admin-nav-btn ${tab === item.id ? 'active' : ''} ${item.highlight && tab !== item.id ? 'admin-nav-btn--god' : ''}`}
            onClick={() => {
              setTab(item.id);
              if (item.id === 'settings') setSettingsDraft(settings);
            }}
          >
            <span className="admin-nav-btn__left">
              <item.icon size={17} /> {item.label}
            </span>
            {item.badge > 0 && (
              <span className={`admin-badge ${item.urgent ? 'admin-badge--new' : ''}`}>
                {item.badge}
              </span>
            )}
          </button>
        ))}

        <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Link to="/" className="admin-nav-btn" target="_blank" rel="noopener noreferrer">
            <span className="admin-nav-btn__left"><ExternalLink size={16} /> View Live Site</span>
          </Link>
          {!isSupabaseConfigured && (
            <button
              type="button"
              className="admin-nav-btn"
              onClick={() => {
                if (window.confirm('Reset local demo changes back to default SHON content?')) {
                  resetLocalDemo();
                  notify('Demo data reset to defaults.');
                }
              }}
            >
              <span className="admin-nav-btn__left"><RotateCcw size={16} /> Reset Demo Data</span>
            </button>
          )}
          <button type="button" className="admin-nav-btn" onClick={signOut}>
            <span className="admin-nav-btn__left"><LogOut size={16} /> Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>{navItems.find((n) => n.id === tab)?.label}</h1>
            <p style={{ fontSize: 13.5, color: '#64748b' }}>
              Edit your website content directly without touching source code.
            </p>
          </div>
          <span className={`conn-pill ${isSupabaseConfigured ? 'conn-pill--live' : 'conn-pill--demo'}`}>
            <Database size={14} />
            {isSupabaseConfigured ? 'Supabase Connected' : 'Local Preview (.env empty)'}
          </span>
        </div>

        {toast && (
          <div className="alert-success" style={{ marginBottom: 18, marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircle2 size={17} /> {toast}
          </div>
        )}

        {/* OVERVIEW */}
        {tab === 'dashboard' && (
          <>
            <div className="admin-kpi-grid">
              <div className="admin-kpi"><span>Services</span><strong>{services.length}</strong></div>
              <div className="admin-kpi"><span>Projects</span><strong>{projects.length}</strong></div>
              <div className="admin-kpi"><span>Partners</span><strong>{partners.length}</strong></div>
              <div className="admin-kpi"><span>New Inquiries</span><strong style={{ color: newInqCount ? '#dc2626' : '#0b1f33' }}>{newInqCount}</strong></div>
            </div>

            <div className="admin-card">
              <h2 style={{ fontSize: '1.15rem', marginBottom: 10 }}>Quick Actions</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setTab('godmode')}><Crown size={14} /> Open God Mode Studio</button>
                <button type="button" className="btn btn-navy btn-sm" onClick={() => { setSettingsDraft(settings); setTab('settings'); }}>Edit Hero &amp; Contact Info</button>
                <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => { setTab('services'); setSvcModal({ ...EMPTY_SERVICE, code: String(services.length + 1).padStart(2, '0'), sort_order: services.length + 1, deliverablesText: '', tagsText: '' }); }}>+ Add Service</button>
                <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => { setTab('projects'); setPrjModal({ ...EMPTY_PROJECT, sort_order: projects.length + 1, outcomesText: '', tagsText: '' }); }}>+ Add Project</button>
                <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setTab('inquiries')}>Open Quote Inbox ({inquiries.length})</button>
              </div>
            </div>

            {!isSupabaseConfigured && (
              <div className="admin-card" style={{ borderLeft: '4px solid #f59e0b' }}>
                <h2 style={{ fontSize: '1.1rem', marginBottom: 8 }}>How to Connect Your Live Supabase Database</h2>
                <ol style={{ paddingLeft: 18, color: '#475569', fontSize: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li>Create a free project at supabase.com.</li>
                  <li>Open <strong>SQL Editor</strong> and run the entire script in <code>supabase/schema.sql</code>.</li>
                  <li>In <strong>Authentication &rarr; Users</strong>, create your admin user (email + password) and turn off public signups.</li>
                  <li>Paste <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> into your <code>.env</code> file and restart <code>npm run dev</code> (or redeploy).</li>
                </ol>
              </div>
            )}
          </>
        )}

        {/* GOD MODE STUDIO */}
        {tab === 'godmode' && <GodModeStudio notify={notify} />}

        {/* SITE SETTINGS */}
        {tab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="admin-card">
            <div className="form-grid">
              <div className="field"><label>Brand Name</label><input value={settingsDraft.brand_name || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, brand_name: e.target.value })} /></div>
              <div className="field"><label>Short Name</label><input value={settingsDraft.short_name || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, short_name: e.target.value })} /></div>
              <div className="field"><label>Tagline</label><input value={settingsDraft.tagline || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, tagline: e.target.value })} /></div>
              <div className="field"><label>Hero Badge</label><input value={settingsDraft.hero_badge || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_badge: e.target.value })} /></div>
              <div className="field field--full"><label>Hero Headline</label><input value={settingsDraft.hero_title || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_title: e.target.value })} /></div>
              <div className="field field--full"><label>Hero Subtitle</label><textarea rows={3} value={settingsDraft.hero_subtitle || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_subtitle: e.target.value })} /></div>
              <div className="field"><label>Hero Primary CTA</label><input value={settingsDraft.hero_cta_primary || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_cta_primary: e.target.value })} /></div>
              <div className="field"><label>Hero Secondary CTA</label><input value={settingsDraft.hero_cta_secondary || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hero_cta_secondary: e.target.value })} /></div>
              <div className="field field--full"><label>Intro Section Heading</label><input value={settingsDraft.intro_title || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, intro_title: e.target.value })} /></div>
              <div className="field field--full"><label>Intro / About Body</label><textarea rows={3} value={settingsDraft.intro_body || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, intro_body: e.target.value })} /></div>
              <div className="field"><label>Phone</label><input value={settingsDraft.phone || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, phone: e.target.value })} /></div>
              <div className="field"><label>WhatsApp (digits only, e.g. 254794521982)</label><input value={settingsDraft.whatsapp || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsapp: e.target.value })} /></div>
              <div className="field"><label>Primary Email</label><input value={settingsDraft.email || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })} /></div>
              <div className="field"><label>Support Email</label><input value={settingsDraft.support_email || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, support_email: e.target.value })} /></div>
              <div className="field"><label>Service Area</label><input value={settingsDraft.address || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, address: e.target.value })} /></div>
              <div className="field"><label>Support Hours</label><input value={settingsDraft.hours || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, hours: e.target.value })} /></div>
              <div className="field"><label>Founder Name</label><input value={settingsDraft.founder_name || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, founder_name: e.target.value })} /></div>
              <div className="field"><label>Founder Role</label><input value={settingsDraft.founder_role || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, founder_role: e.target.value })} /></div>
              <div className="field field--full"><label>Founder Bio</label><textarea rows={2} value={settingsDraft.founder_bio || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, founder_bio: e.target.value })} /></div>
              <div className="field"><label>Stat 1 Value / Label</label><div style={{ display: 'flex', gap: 8 }}><input style={{ width: 90 }} value={settingsDraft.stat_1_value || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_1_value: e.target.value })} /><input style={{ flex: 1 }} value={settingsDraft.stat_1_label || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_1_label: e.target.value })} /></div></div>
              <div className="field"><label>Stat 2 Value / Label</label><div style={{ display: 'flex', gap: 8 }}><input style={{ width: 90 }} value={settingsDraft.stat_2_value || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_2_value: e.target.value })} /><input style={{ flex: 1 }} value={settingsDraft.stat_2_label || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_2_label: e.target.value })} /></div></div>
              <div className="field"><label>Stat 3 Value / Label</label><div style={{ display: 'flex', gap: 8 }}><input style={{ width: 90 }} value={settingsDraft.stat_3_value || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_3_value: e.target.value })} /><input style={{ flex: 1 }} value={settingsDraft.stat_3_label || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_3_label: e.target.value })} /></div></div>
              <div className="field"><label>Stat 4 Value / Label</label><div style={{ display: 'flex', gap: 8 }}><input style={{ width: 90 }} value={settingsDraft.stat_4_value || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_4_value: e.target.value })} /><input style={{ flex: 1 }} value={settingsDraft.stat_4_label || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, stat_4_label: e.target.value })} /></div></div>
              <div className="field field--full">
                <button type="submit" className="btn btn-primary" disabled={savingSettings}>
                  {savingSettings ? 'Saving...' : 'Save Site Settings'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* SERVICES CRUD */}
        {tab === 'services' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.15rem' }}>Manage Services ({services.length})</h2>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSvcModal({ ...EMPTY_SERVICE, code: String(services.length + 1).padStart(2, '0'), sort_order: services.length + 1, deliverablesText: '', tagsText: '' })}
              >
                <Plus size={15} /> Add Service
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>#</th><th>Service</th><th>What It Covers</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.id || s.slug}>
                      <td><strong>{s.code}</strong></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <ServiceIcon name={s.icon} size={16} />
                          <strong>{s.title}</strong>
                        </div>
                        <small style={{ color: '#64748b' }}>/services/{s.slug}</small>
                      </td>
                      <td>{s.short_scope}</td>
                      <td><span className={`status-pill ${s.is_active !== false ? 'status-closed' : 'status-contacted'}`}>{s.is_active !== false ? 'Active' : 'Hidden'}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSvcModal({ ...s, deliverablesText: toLines(s.deliverables), tagsText: toCsv(s.tags) })}><Pencil size={13} /></button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={async () => { if (window.confirm(`Delete "${s.title}"?`)) { await deleteService(s.id); notify('Service deleted.'); } }}><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PROJECTS CRUD */}
        {tab === 'projects' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.15rem' }}>Projects &amp; Blueprints ({projects.length})</h2>
              <button type="button" className="btn btn-navy btn-sm" onClick={() => setPrjModal({ ...EMPTY_PROJECT, sort_order: projects.length + 1, outcomesText: '', tagsText: '' })}>
                <Plus size={15} /> Add Project
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Photo</th><th>Title</th><th>Sector</th><th>Label</th><th>Actions</th></tr></thead>
                <tbody>
                  {projects.map((p) => (
                    <tr key={p.id}>
                      <td style={{ width: 76 }}>
                        {p.image_url ? (
                          <img src={p.image_url} alt={p.title} className="admin-thumb" />
                        ) : (
                          <div className="admin-thumb admin-thumb--empty">—</div>
                        )}
                      </td>
                      <td><strong>{p.title}</strong></td>
                      <td>{p.sector}</td>
                      <td>{p.client_label}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setPrjModal({ ...p, outcomesText: toLines(p.outcomes), tagsText: toCsv(p.tags) })}><Pencil size={13} /></button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={async () => { if (window.confirm(`Delete "${p.title}"?`)) { await deleteProject(p.id); notify('Project deleted.'); } }}><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PARTNERS CRUD */}
        {tab === 'partners' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.15rem' }}>Partners &amp; Ecosystems ({partners.length})</h2>
              <button type="button" className="btn btn-navy btn-sm" onClick={() => setPtModal({ ...EMPTY_PARTNER, sort_order: partners.length + 1 })}>
                <Plus size={15} /> Add Partner
              </button>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Photo</th><th>Name</th><th>Category</th><th>Description</th><th>Actions</th></tr></thead>
                <tbody>
                  {partners.map((p) => (
                    <tr key={p.id}>
                      <td style={{ width: 76 }}>
                        {p.logo_url ? (
                          <img src={p.logo_url} alt={p.name} className="admin-thumb admin-thumb--contain" />
                        ) : (
                          <div className="admin-thumb admin-thumb--empty">—</div>
                        )}
                      </td>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.category}</td>
                      <td>{p.description}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setPtModal({ ...p })}><Pencil size={13} /></button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={async () => { if (window.confirm(`Delete "${p.name}"?`)) { await deletePartner(p.id); notify('Partner deleted.'); } }}><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TESTIMONIALS CRUD */}
        {tab === 'testimonials' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.15rem' }}>Client Testimonials ({testimonials.length})</h2>
              <button type="button" className="btn btn-navy btn-sm" onClick={() => setTmModal({ ...EMPTY_TESTIMONIAL })}>
                <Plus size={15} /> Add Testimonial
              </button>
            </div>
            {testimonials.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 14 }}>No testimonials published yet. Add real client reviews here and they appear automatically on the homepage.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Author</th><th>Quote</th><th>Rating</th><th>Actions</th></tr></thead>
                  <tbody>
                    {testimonials.map((t) => (
                      <tr key={t.id}>
                        <td><strong>{t.author}</strong><br /><small style={{ color: '#64748b' }}>{t.role_org}</small></td>
                        <td style={{ maxWidth: 360 }}>{t.quote}</td>
                        <td>{t.rating}/5</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setTmModal({ ...t })}><Pencil size={13} /></button>
                            <button type="button" className="btn btn-danger btn-sm" onClick={async () => { if (window.confirm('Delete testimonial?')) { await deleteTestimonial(t.id); notify('Testimonial deleted.'); } }}><Trash2 size={13} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* INQUIRIES INBOX */}
        {tab === 'inquiries' && (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
              <h2 style={{ fontSize: '1.15rem' }}>Quote &amp; Contact Inbox ({visibleInquiries.length})</h2>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['all', 'new', 'contacted', 'quoted', 'closed'].map((st) => (
                  <button key={st} type="button" className={`btn btn-sm ${inqFilter === st ? 'btn-navy' : 'btn-outline-dark'}`} onClick={() => setInqFilter(st)} style={{ textTransform: 'capitalize' }}>{st}</button>
                ))}
              </div>
            </div>
            {visibleInquiries.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 14 }}>No inquiries yet. Submissions from the /contact page show up right here.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Contact</th><th>Service</th><th>Message</th><th>Status</th><th>Reply / Delete</th></tr></thead>
                  <tbody>
                    {visibleInquiries.map((inq) => (
                      <tr key={inq.id}>
                        <td>
                          <strong>{inq.name}</strong>
                          {inq.organization && <div style={{ fontSize: 12, color: '#64748b' }}>{inq.organization}</div>}
                          <div style={{ fontSize: 12 }}>{inq.phone}</div>
                          <div style={{ fontSize: 12, color: '#2563eb' }}>{inq.email}</div>
                          {inq.location && <div style={{ fontSize: 11.5, color: '#64748b' }}>{inq.location}</div>}
                        </td>
                        <td><strong>{inq.service}</strong></td>
                        <td style={{ maxWidth: 280 }}>{inq.message}</td>
                        <td>
                          <select
                            value={inq.status || 'new'}
                            onChange={async (e) => { await updateInquiry(inq.id, { status: e.target.value }); notify('Status updated.'); }}
                            style={{ padding: '6px 8px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 12.5 }}
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="quoted">Quoted</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <a href={`https://wa.me/${(inq.phone || '').replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm" title="WhatsApp"><MessageCircle size={13} /></a>
                            <a href={`mailto:${inq.email}?subject=${encodeURIComponent('Re: ' + inq.service)}`} className="btn btn-outline-dark btn-sm" title="Email"><Mail size={13} /></a>
                            <button type="button" className="btn btn-danger btn-sm" onClick={async () => { if (window.confirm('Delete inquiry?')) { await deleteInquiry(inq.id); notify('Inquiry deleted.'); } }}><Trash2 size={13} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* SERVICE MODAL */}
      {svcModal && (
        <div className="admin-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setSvcModal(null); }}>
          <div className="admin-modal">
            <div className="admin-modal__head">
              <h3>{svcModal.id ? 'Edit Service' : 'New Service'}</h3>
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSvcModal(null)}><X size={16} /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const { deliverablesText, tagsText, ...rest } = svcModal;
                await upsertService({
                  ...rest,
                  slug: rest.slug || rest.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
                  deliverables: fromLines(deliverablesText || ''),
                  tags: fromCsv(tagsText || '')
                });
                setSvcModal(null);
                notify('Service saved!');
              }}
              className="form-grid"
            >
              <div className="field"><label>Title *</label><input required value={svcModal.title} onChange={(e) => setSvcModal({ ...svcModal, title: e.target.value })} /></div>
              <div className="field"><label>URL Slug</label><input value={svcModal.slug} onChange={(e) => setSvcModal({ ...svcModal, slug: e.target.value })} placeholder="auto-generated" /></div>
              <div className="field"><label>Code (e.g. 01)</label><input value={svcModal.code} onChange={(e) => setSvcModal({ ...svcModal, code: e.target.value })} /></div>
              <div className="field"><label>Icon</label><select value={svcModal.icon} onChange={(e) => setSvcModal({ ...svcModal, icon: e.target.value })}>{ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}</select></div>
              <div className="field field--full"><label>Short Scope (Menu subtitle) *</label><input required value={svcModal.short_scope} onChange={(e) => setSvcModal({ ...svcModal, short_scope: e.target.value })} /></div>
              <div className="field field--full"><label>Card Summary *</label><input required value={svcModal.summary} onChange={(e) => setSvcModal({ ...svcModal, summary: e.target.value })} /></div>
              <div className="field field--full"><label>Full Description</label><textarea rows={3} value={svcModal.description} onChange={(e) => setSvcModal({ ...svcModal, description: e.target.value })} /></div>
              <div className="field"><label>Timeline</label><input value={svcModal.timeline} onChange={(e) => setSvcModal({ ...svcModal, timeline: e.target.value })} /></div>
              <div className="field"><label>Platforms / Ecosystems</label><input value={svcModal.ecosystems} onChange={(e) => setSvcModal({ ...svcModal, ecosystems: e.target.value })} /></div>
              <div className="field field--full"><label>Deliverables (one per line)</label><textarea rows={4} value={svcModal.deliverablesText} onChange={(e) => setSvcModal({ ...svcModal, deliverablesText: e.target.value })} /></div>
              <div className="field field--full"><label>Tags (comma separated)</label><input value={svcModal.tagsText} onChange={(e) => setSvcModal({ ...svcModal, tagsText: e.target.value })} /></div>
              <div className="field"><label>Sort Order</label><input type="number" value={svcModal.sort_order} onChange={(e) => setSvcModal({ ...svcModal, sort_order: Number(e.target.value) })} /></div>
              <div className="field" style={{ justifyContent: 'center' }}><label style={{ display: 'flex', alignItems: 'center', gap: 8 }}><input type="checkbox" checked={svcModal.is_active !== false} onChange={(e) => setSvcModal({ ...svcModal, is_active: e.target.checked })} /> Visible on website</label></div>
              <div className="field field--full"><button type="submit" className="btn btn-primary">Save Service</button></div>
            </form>
          </div>
        </div>
      )}

      {/* PROJECT MODAL */}
      {prjModal && (
        <div className="admin-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setPrjModal(null); }}>
          <div className="admin-modal">
            <div className="admin-modal__head">
              <h3>{prjModal.id ? 'Edit Project' : 'New Project'}</h3>
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setPrjModal(null)}><X size={16} /></button>
            </div>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const { outcomesText, tagsText, ...rest } = prjModal;
                await upsertProject({ ...rest, outcomes: fromLines(outcomesText || ''), tags: fromCsv(tagsText || '') });
                setPrjModal(null);
                notify('Project saved!');
              }}
              className="form-grid"
            >
              <div className="field field--full"><label>Title *</label><input required value={prjModal.title} onChange={(e) => setPrjModal({ ...prjModal, title: e.target.value })} /></div>
              <div className="field"><label>Sector *</label><input required value={prjModal.sector} onChange={(e) => setPrjModal({ ...prjModal, sector: e.target.value })} /></div>
              <div className="field"><label>Client / Label</label><input value={prjModal.client_label} onChange={(e) => setPrjModal({ ...prjModal, client_label: e.target.value })} /></div>
              <ImageUploader
                label="Project Photo"
                value={prjModal.image_url || ''}
                onChange={(url) => setPrjModal({ ...prjModal, image_url: url })}
                folder="projects"
                fit="cover"
              />
              <div className="field field--full"><label>Summary *</label><textarea rows={3} required value={prjModal.summary} onChange={(e) => setPrjModal({ ...prjModal, summary: e.target.value })} /></div>
              <div className="field field--full"><label>Outcomes (one per line)</label><textarea rows={3} value={prjModal.outcomesText} onChange={(e) => setPrjModal({ ...prjModal, outcomesText: e.target.value })} /></div>
              <div className="field field--full"><label>Tags (comma separated)</label><input value={prjModal.tagsText} onChange={(e) => setPrjModal({ ...prjModal, tagsText: e.target.value })} /></div>
              <div className="field field--full"><button type="submit" className="btn btn-primary">Save Project</button></div>
            </form>
          </div>
        </div>
      )}

      {/* PARTNER MODAL */}
      {ptModal && (
        <div className="admin-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setPtModal(null); }}>
          <div className="admin-modal">
            <div className="admin-modal__head">
              <h3>{ptModal.id ? 'Edit Partner' : 'New Partner'}</h3>
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setPtModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={async (e) => { e.preventDefault(); await upsertPartner(ptModal); setPtModal(null); notify('Partner saved!'); }} className="form-grid">
              <div className="field"><label>Name *</label><input required value={ptModal.name} onChange={(e) => setPtModal({ ...ptModal, name: e.target.value })} /></div>
              <div className="field"><label>Category</label><input value={ptModal.category} onChange={(e) => setPtModal({ ...ptModal, category: e.target.value })} /></div>
              <div className="field field--full"><label>Description</label><input value={ptModal.description} onChange={(e) => setPtModal({ ...ptModal, description: e.target.value })} /></div>
              <ImageUploader
                label="Partner Logo / Photo"
                value={ptModal.logo_url || ''}
                onChange={(url) => setPtModal({ ...ptModal, logo_url: url })}
                folder="partners"
                fit="contain"
              />
              <div className="field field--full"><button type="submit" className="btn btn-primary">Save Partner</button></div>
            </form>
          </div>
        </div>
      )}

      {/* TESTIMONIAL MODAL */}
      {tmModal && (
        <div className="admin-modal-bg" onClick={(e) => { if (e.target === e.currentTarget) setTmModal(null); }}>
          <div className="admin-modal">
            <div className="admin-modal__head">
              <h3>{tmModal.id ? 'Edit Testimonial' : 'New Testimonial'}</h3>
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setTmModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={async (e) => { e.preventDefault(); await upsertTestimonial(tmModal); setTmModal(null); notify('Testimonial saved!'); }} className="form-grid">
              <div className="field"><label>Author Name *</label><input required value={tmModal.author} onChange={(e) => setTmModal({ ...tmModal, author: e.target.value })} /></div>
              <div className="field"><label>Role / Organization</label><input value={tmModal.role_org} onChange={(e) => setTmModal({ ...tmModal, role_org: e.target.value })} /></div>
              <div className="field field--full"><label>Quote *</label><textarea rows={3} required value={tmModal.quote} onChange={(e) => setTmModal({ ...tmModal, quote: e.target.value })} /></div>
              <div className="field"><label>Rating (1-5)</label><input type="number" min="1" max="5" value={tmModal.rating} onChange={(e) => setTmModal({ ...tmModal, rating: Number(e.target.value) })} /></div>
              <div className="field field--full"><button type="submit" className="btn btn-primary">Save Testimonial</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
