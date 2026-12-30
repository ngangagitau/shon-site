import React, { useState, useEffect, useRef } from 'react';
import {
  Palette,
  LayoutTemplate,
  FilePlus2,
  Navigation,
  ToggleRight,
  Search,
  DatabaseBackup,
  Save,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  Crown,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { THEME_PRESETS, FONT_PAIRINGS } from '../../data/godConfig';
import { ICON_NAMES } from '../../lib/icons';
import ImageUploader from '../../components/ImageUploader';

const SUB_TABS = [
  { id: 'theme', label: 'Theme & Brand', icon: Palette },
  { id: 'layout', label: 'Layout & Copy', icon: LayoutTemplate },
  { id: 'builder', label: 'Blocks & Pages', icon: FilePlus2 },
  { id: 'nav', label: 'Navigation', icon: Navigation },
  { id: 'switches', label: 'Banners & Switches', icon: ToggleRight },
  { id: 'seo', label: 'SEO & Custom CSS', icon: Search },
  { id: 'backup', label: 'Backup & Raw JSON', icon: DatabaseBackup }
];

const GOD_SQL_SNIPPET = `create table if not exists public.god_config (
  id integer primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
grant select on public.god_config to anon, authenticated;
grant all on public.god_config to authenticated;
alter table public.god_config enable row level security;
drop policy if exists "Public read god_config" on public.god_config;
create policy "Public read god_config" on public.god_config for select to anon, authenticated using (true);
drop policy if exists "Auth manage god_config" on public.god_config;
create policy "Auth manage god_config" on public.god_config for all to authenticated using (true) with check (true);
insert into public.god_config (id, config) values (1, '{}'::jsonb) on conflict (id) do nothing;`;

function slugify(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `page-${Date.now()}`;
}

export default function GodModeStudio({ notify }) {
  const {
    isSupabaseConfigured,
    godTableReady,
    godConfig,
    settings,
    saveSettings,
    saveGodConfig,
    resetGodConfig,
    exportSiteSnapshot,
    importSiteSnapshot
  } = useSite();

  const [sub, setSub] = useState('theme');
  const [draft, setDraft] = useState(() => JSON.parse(JSON.stringify(godConfig)));
  const [socials, setSocials] = useState({
    facebook_url: settings.facebook_url || '',
    linkedin_url: settings.linkedin_url || '',
    twitter_url: settings.twitter_url || '',
    instagram_url: settings.instagram_url || ''
  });
  const [saving, setSaving] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [rawJson, setRawJson] = useState(() => JSON.stringify(godConfig, null, 2));
  const [rawErr, setRawErr] = useState('');
  const importRef = useRef(null);

  useEffect(() => {
    setDraft(JSON.parse(JSON.stringify(godConfig)));
    setRawJson(JSON.stringify(godConfig, null, 2));
  }, [godConfig]);

  const setSection = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const patchNested = (key, patch) => {
    setDraft((prev) => ({ ...prev, [key]: { ...(prev[key] || {}), ...patch } }));
  };

  const handleSave = async (override = null) => {
    setSaving(true);
    try {
      const payload = override || draft;
      const res = await saveGodConfig(payload);
      if (sub === 'nav') {
        await saveSettings(socials);
      }
      if (res.savedTo === 'supabase') {
        notify('God Mode published live to Supabase!');
      } else if (res.error) {
        notify('Applied locally! Run supabase/god-mode.sql to sync live to all visitors.');
      } else {
        notify('God Mode changes applied live!');
      }
    } catch (err) {
      notify(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const moveItem = (arr, index, delta) => {
    const next = [...arr];
    const target = index + delta;
    if (target < 0 || target >= next.length) return arr;
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    return next;
  };

  const handleExport = () => {
    const snap = exportSiteSnapshot();
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shon-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Full site backup downloaded.');
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      await importSiteSnapshot(parsed);
      notify('Site backup restored!');
    } catch (err) {
      notify(`Import failed: ${err.message}`);
    } finally {
      e.target.value = '';
    }
  };

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(GOD_SQL_SNIPPET);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      notify('Copy failed — run supabase/god-mode.sql manually.');
    }
  };

  return (
    <div className="god-studio">
      {/* Header Control Bar */}
      <div className="god-studio__bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="god-crown"><Crown size={18} /></span>
          <div>
            <strong style={{ fontSize: 16, color: '#0b1f33', display: 'block', lineHeight: 1.15 }}>
              God Mode Studio
            </strong>
            <small style={{ color: '#64748b', fontSize: 12 }}>
              Control colors, fonts, layout order, custom pages, toggles, banners &amp; CSS live.
            </small>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm">
            <ExternalLink size={14} /> Preview Site
          </a>
          <button type="button" className="btn btn-primary btn-sm" disabled={saving} onClick={() => handleSave()}>
            <Save size={14} /> {saving ? 'Publishing...' : 'Publish Changes'}
          </button>
        </div>
      </div>

      {/* Supabase table warning if migration hasn't been run yet */}
      {isSupabaseConfigured && !godTableReady && (
        <div className="admin-card" style={{ borderLeft: '4px solid #f59e0b', background: '#fffbeb' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <strong style={{ color: '#92400e', fontSize: 14 }}>One-time SQL needed to sync God Mode to all visitors</strong>
              <p style={{ fontSize: 13, color: '#78350f', marginTop: 4 }}>
                Changes currently apply locally in this browser. Run <code>supabase/god-mode.sql</code> in Supabase SQL Editor so every visitor sees your theme, sections, and custom pages globally.
              </p>
            </div>
            <button type="button" className="btn btn-navy btn-sm" onClick={copySql}>
              {copiedSql ? <><Check size={14} /> Copied SQL</> : <><Copy size={14} /> Copy SQL</>}
            </button>
          </div>
        </div>
      )}

      {/* Sub-navigation pills */}
      <div className="god-tabs">
        {SUB_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`god-tab ${sub === t.id ? 'active' : ''}`}
            onClick={() => setSub(t.id)}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {/* 1. THEME & BRAND */}
      {sub === 'theme' && (
        <>
          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>1-Click Color Theme Presets</h3>
            <div className="preset-grid">
              {THEME_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`preset-card ${draft.theme.preset === p.id ? 'active' : ''}`}
                  onClick={() => patchNested('theme', { ...p.theme, preset: p.id })}
                >
                  <div className="preset-swatches">
                    <span style={{ background: p.theme.navy_deep }} />
                    <span style={{ background: p.theme.navy }} />
                    <span style={{ background: p.theme.accent_blue }} />
                    <span style={{ background: p.theme.accent_bright }} />
                  </div>
                  <strong>{p.name}</strong>
                  <small>{p.description}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Custom Palette, Fonts &amp; Corners</h3>
            <div className="color-grid">
              {[
                ['navy_deep', 'Deep Navy'],
                ['navy', 'Primary Navy'],
                ['navy_mid', 'Secondary Navy'],
                ['accent_blue', 'Primary Action Blue'],
                ['accent', 'Accent'],
                ['accent_bright', 'Bright Glow Accent'],
                ['bg_light', 'Light Surface'],
                ['bg_muted', 'Muted Surface'],
                ['ink', 'Heading / Body Text'],
                ['ink_muted', 'Muted Body Text']
              ].map(([key, label]) => (
                <label key={key} className="color-field">
                  <span>{label}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input
                      type="color"
                      value={draft.theme[key] || '#0b1f33'}
                      onChange={(e) => patchNested('theme', { [key]: e.target.value, preset: 'custom' })}
                    />
                    <input
                      type="text"
                      value={draft.theme[key] || ''}
                      onChange={(e) => patchNested('theme', { [key]: e.target.value, preset: 'custom' })}
                      style={{ width: 92, padding: '6px 8px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 12.5 }}
                    />
                  </div>
                </label>
              ))}
            </div>

            <div className="form-grid" style={{ marginTop: 20 }}>
              <div className="field">
                <label>Font Pairing</label>
                <select
                  value={draft.theme.font_pairing}
                  onChange={(e) => patchNested('theme', { font_pairing: e.target.value })}
                >
                  {FONT_PAIRINGS.map((f) => (
                    <option key={f.id} value={f.id}>{f.label}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Corner Roundness</label>
                <select
                  value={draft.theme.radius_style}
                  onChange={(e) => patchNested('theme', { radius_style: e.target.value })}
                >
                  <option value="sharp">Sharp &amp; Architectural</option>
                  <option value="rounded">Balanced Rounded (Default)</option>
                  <option value="soft">Soft &amp; Pill Buttons</option>
                </select>
              </div>
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Brand Assets &amp; Photography</h3>
            <div className="form-grid">
              <ImageUploader
                label="Header & Footer Logo Mark"
                value={draft.theme.logo_url || ''}
                onChange={(url) => patchNested('theme', { logo_url: url || '/favicon.png' })}
                folder="brand"
                fit="contain"
              />
              <ImageUploader
                label="Brand Wordmark / Intro Banner"
                value={draft.theme.brand_banner_url || ''}
                onChange={(url) => patchNested('theme', { brand_banner_url: url || '/hero.png' })}
                folder="brand"
                fit="contain"
              />
              <ImageUploader
                label="Hero Background Photo (Optional)"
                value={draft.theme.hero_bg_url || ''}
                onChange={(url) => patchNested('theme', { hero_bg_url: url })}
                folder="brand"
                fit="cover"
              />
              <ImageUploader
                label="Founder / Leadership Photo (Optional)"
                value={draft.theme.founder_photo_url || ''}
                onChange={(url) => patchNested('theme', { founder_photo_url: url })}
                folder="brand"
                fit="cover"
              />
            </div>
          </div>
        </>
      )}

      {/* 2. LAYOUT & COPY */}
      {sub === 'layout' && (
        <>
          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>Homepage Section Order &amp; Visibility</h3>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 14 }}>Move sections up/down or hide any section from the homepage.</p>
            <div className="reorder-list">
              {draft.home_sections.map((sec, idx) => (
                <div key={sec.id} className={`reorder-row ${sec.enabled === false ? 'is-off' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="reorder-index">{idx + 1}</span>
                    <strong>{sec.label}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSection('home_sections', moveItem(draft.home_sections, idx, -1))} disabled={idx === 0}><ArrowUp size={14} /></button>
                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSection('home_sections', moveItem(draft.home_sections, idx, 1))} disabled={idx === draft.home_sections.length - 1}><ArrowDown size={14} /></button>
                    <button
                      type="button"
                      className={`btn btn-sm ${sec.enabled === false ? 'btn-outline-dark' : 'btn-navy'}`}
                      onClick={() => {
                        const next = draft.home_sections.map((s, i) => (i === idx ? { ...s, enabled: s.enabled === false } : s));
                        setSection('home_sections', next);
                      }}
                    >
                      {sec.enabled === false ? <><EyeOff size={14} /> Hidden</> : <><Eye size={14} /> Visible</>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Homepage Section Headlines &amp; CTAs</h3>
            <div className="form-grid">
              {[
                ['hero_panel_title', 'Hero Right Panel Title'],
                ['hero_panel_hint', 'Hero Right Panel Hint'],
                ['intro_eyebrow', 'Intro Eyebrow'],
                ['services_eyebrow', 'Services Eyebrow'],
                ['services_title', 'Services Title'],
                ['services_subtitle', 'Services Subtitle'],
                ['why_eyebrow', 'Why Us Eyebrow'],
                ['why_title', 'Why Us Title'],
                ['why_subtitle', 'Why Us Subtitle'],
                ['projects_eyebrow', 'Projects Eyebrow'],
                ['projects_title', 'Projects Title'],
                ['projects_subtitle', 'Projects Subtitle'],
                ['testimonials_eyebrow', 'Testimonials Eyebrow'],
                ['testimonials_title', 'Testimonials Title'],
                ['cta_title', 'CTA Banner Title'],
                ['cta_subtitle', 'CTA Banner Subtitle'],
                ['cta_primary_label', 'Primary Button Label'],
                ['cta_primary_url', 'Primary Button Link (e.g. /contact)']
              ].map(([k, lbl]) => (
                <div key={k} className="field">
                  <label>{lbl}</label>
                  <input value={draft.copy[k] || ''} onChange={(e) => patchNested('copy', { [k]: e.target.value })} />
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.05rem' }}>"Why Choose Us" Feature Cards ({draft.why_features.length})</h3>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSection('why_features', [...draft.why_features, { id: `w-${Date.now()}`, icon: 'Sparkles', title: 'New Benefit', text: 'Describe why clients trust SHON.' }])}
              >
                <Plus size={14} /> Add Card
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {draft.why_features.map((item, idx) => (
                <div key={item.id} className="mini-editor-row">
                  <div className="form-grid">
                    <div className="field">
                      <label>Icon</label>
                      <select
                        value={item.icon}
                        onChange={(e) => setSection('why_features', draft.why_features.map((w, i) => (i === idx ? { ...w, icon: e.target.value } : w)))}
                      >
                        {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>Title</label>
                      <input
                        value={item.title}
                        onChange={(e) => setSection('why_features', draft.why_features.map((w, i) => (i === idx ? { ...w, title: e.target.value } : w)))}
                      />
                    </div>
                    <div className="field field--full">
                      <label>Description</label>
                      <input
                        value={item.text}
                        onChange={(e) => setSection('why_features', draft.why_features.map((w, i) => (i === idx ? { ...w, text: e.target.value } : w)))}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setSection('why_features', draft.why_features.filter((_, i) => i !== idx))}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.05rem' }}>About Page Timeline ({draft.timeline.length})</h3>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSection('timeline', [...draft.timeline, { id: `tl-${Date.now()}`, year: '2026', title: 'New Milestone', desc: 'Milestone summary...' }])}
              >
                <Plus size={14} /> Add Milestone
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {draft.timeline.map((item, idx) => (
                <div key={item.id} className="mini-editor-row">
                  <div className="form-grid">
                    <div className="field"><label>Year</label><input value={item.year} onChange={(e) => setSection('timeline', draft.timeline.map((t, i) => (i === idx ? { ...t, year: e.target.value } : t)))} /></div>
                    <div className="field"><label>Title</label><input value={item.title} onChange={(e) => setSection('timeline', draft.timeline.map((t, i) => (i === idx ? { ...t, title: e.target.value } : t)))} /></div>
                    <div className="field field--full"><label>Description</label><input value={item.desc} onChange={(e) => setSection('timeline', draft.timeline.map((t, i) => (i === idx ? { ...t, desc: e.target.value } : t)))} /></div>
                  </div>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => setSection('timeline', draft.timeline.filter((_, i) => i !== idx))}><Trash2 size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* 3. CUSTOM BLOCKS & PAGES */}
      {sub === 'builder' && (
        <>
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ fontSize: '1.05rem' }}>Custom Homepage Blocks ({draft.custom_blocks.length})</h3>
                <p style={{ fontSize: 13, color: '#64748b' }}>Add extra promo, pricing, offer, or feature sections straight onto your homepage.</p>
              </div>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() =>
                  setSection('custom_blocks', [
                    ...draft.custom_blocks,
                    {
                      id: `blk-${Date.now()}`,
                      eyebrow: 'Special Offer',
                      title: 'New Custom Section',
                      body: 'Describe your new service, campaign, or offer here.',
                      bullets: ['Highlight one', 'Highlight two'],
                      cta_label: 'Contact Us',
                      cta_url: '/contact',
                      image_url: '',
                      style: 'dark',
                      enabled: true
                    }
                  ])
                }
              >
                <Plus size={14} /> Add Block
              </button>
            </div>

            {draft.custom_blocks.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 13.5 }}>No custom homepage blocks yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {draft.custom_blocks.map((b, idx) => (
                  <div key={b.id} className="mini-editor-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong>Block #{idx + 1}: {b.title}</strong>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className={`btn btn-sm ${b.enabled === false ? 'btn-outline-dark' : 'btn-navy'}`} onClick={() => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, enabled: x.enabled === false } : x)))}>
                          {b.enabled === false ? 'Hidden' : 'Visible'}
                        </button>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => setSection('custom_blocks', draft.custom_blocks.filter((_, i) => i !== idx))}><Trash2 size={13} /></button>
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="field"><label>Eyebrow</label><input value={b.eyebrow || ''} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, eyebrow: e.target.value } : x)))} /></div>
                      <div className="field"><label>Background Style</label><select value={b.style || 'dark'} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, style: e.target.value } : x)))}><option value="dark">Dark Navy</option><option value="light">White</option><option value="muted">Muted Grey</option></select></div>
                      <div className="field field--full"><label>Title</label><input value={b.title || ''} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))} /></div>
                      <div className="field field--full"><label>Body Text</label><textarea rows={2} value={b.body || ''} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, body: e.target.value } : x)))} /></div>
                      <div className="field field--full"><label>Bullet Points (one per line)</label><textarea rows={2} value={(b.bullets || []).join('\n')} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, bullets: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) } : x)))} /></div>
                      <div className="field"><label>Button Label</label><input value={b.cta_label || ''} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, cta_label: e.target.value } : x)))} /></div>
                      <div className="field"><label>Button URL</label><input value={b.cta_url || ''} onChange={(e) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, cta_url: e.target.value } : x)))} /></div>
                      <ImageUploader label="Block Photo (Optional)" value={b.image_url || ''} onChange={(url) => setSection('custom_blocks', draft.custom_blocks.map((x, i) => (i === idx ? { ...x, image_url: url } : x)))} folder="blocks" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ fontSize: '1.05rem' }}>Custom Pages (/p/:slug) ({draft.custom_pages.length})</h3>
                <p style={{ fontSize: 13, color: '#64748b' }}>Create brand-new pages like Pricing, AMC Packages, Privacy Policy, or Terms.</p>
              </div>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() =>
                  setSection('custom_pages', [
                    ...draft.custom_pages,
                    {
                      slug: `new-page-${draft.custom_pages.length + 1}`,
                      title: 'New Page',
                      subtitle: 'Short page description',
                      body: 'Write your page content here.',
                      bullets: [],
                      cta_label: 'Contact Us',
                      cta_url: '/contact',
                      image_url: '',
                      show_in_nav: false,
                      show_in_footer: true,
                      is_published: true
                    }
                  ])
                }
              >
                <Plus size={14} /> Create Page
              </button>
            </div>

            {draft.custom_pages.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: 13.5 }}>No custom pages created yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {draft.custom_pages.map((pg, idx) => (
                  <div key={idx} className="mini-editor-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                      <strong>/p/{pg.slug}</strong>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <a href={`/p/${pg.slug}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm"><ExternalLink size={13} /> Open</a>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => setSection('custom_pages', draft.custom_pages.filter((_, i) => i !== idx))}><Trash2 size={13} /></button>
                      </div>
                    </div>
                    <div className="form-grid">
                      <div className="field"><label>Page Title</label><input value={pg.title || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))} /></div>
                      <div className="field"><label>URL Slug</label><input value={pg.slug || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, slug: slugify(e.target.value) } : x)))} /></div>
                      <div className="field field--full"><label>Subtitle</label><input value={pg.subtitle || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, subtitle: e.target.value } : x)))} /></div>
                      <div className="field field--full"><label>Body Content</label><textarea rows={4} value={pg.body || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, body: e.target.value } : x)))} /></div>
                      <div className="field field--full"><label>Bullet List (one per line)</label><textarea rows={2} value={(pg.bullets || []).join('\n')} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, bullets: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) } : x)))} /></div>
                      <div className="field"><label>CTA Label</label><input value={pg.cta_label || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, cta_label: e.target.value } : x)))} /></div>
                      <div className="field"><label>CTA URL</label><input value={pg.cta_url || ''} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, cta_url: e.target.value } : x)))} /></div>
                      <div className="field field--full" style={{ flexDirection: 'row', gap: 18, flexWrap: 'wrap' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}><input type="checkbox" checked={pg.is_published !== false} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, is_published: e.target.checked } : x)))} /> Published</label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}><input type="checkbox" checked={Boolean(pg.show_in_nav)} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, show_in_nav: e.target.checked } : x)))} /> Show in Header Nav</label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}><input type="checkbox" checked={Boolean(pg.show_in_footer)} onChange={(e) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, show_in_footer: e.target.checked } : x)))} /> Show in Footer</label>
                      </div>
                      <ImageUploader label="Page Banner Photo (Optional)" value={pg.image_url || ''} onChange={(url) => setSection('custom_pages', draft.custom_pages.map((x, i) => (i === idx ? { ...x, image_url: url } : x)))} folder="pages" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* 4. NAVIGATION & SOCIAL */}
      {sub === 'nav' && (
        <>
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.05rem' }}>Header Menu Links</h3>
              <button
                type="button"
                className="btn btn-navy btn-sm"
                onClick={() => setSection('nav_links', [...draft.nav_links, { id: `nav-${Date.now()}`, label: 'New Link', url: '/', visible: true, is_services_dropdown: false }])}
              >
                <Plus size={14} /> Add Link
              </button>
            </div>
            <div className="reorder-list">
              {draft.nav_links.map((l, idx) => (
                <div key={l.id} className="reorder-row" style={{ flexWrap: 'wrap', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 8, flex: 1, minWidth: 240 }}>
                    <input value={l.label} onChange={(e) => setSection('nav_links', draft.nav_links.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x)))} placeholder="Label" style={{ width: 150, padding: '7px 10px', borderRadius: 7, border: '1px solid #cbd5e1' }} />
                    <input value={l.url} onChange={(e) => setSection('nav_links', draft.nav_links.map((x, i) => (i === idx ? { ...x, url: e.target.value } : x)))} placeholder="/path or https://" style={{ flex: 1, padding: '7px 10px', borderRadius: 7, border: '1px solid #cbd5e1' }} />
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSection('nav_links', moveItem(draft.nav_links, idx, -1))} disabled={idx === 0}><ArrowUp size={13} /></button>
                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSection('nav_links', moveItem(draft.nav_links, idx, 1))} disabled={idx === draft.nav_links.length - 1}><ArrowDown size={13} /></button>
                    <button type="button" className={`btn btn-sm ${l.visible === false ? 'btn-outline-dark' : 'btn-navy'}`} onClick={() => setSection('nav_links', draft.nav_links.map((x, i) => (i === idx ? { ...x, visible: x.visible === false } : x)))}>{l.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}</button>
                    {!l.is_services_dropdown && (
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => setSection('nav_links', draft.nav_links.filter((_, i) => i !== idx))}><Trash2 size={13} /></button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Footer Copyright &amp; Social Media</h3>
            <div className="form-grid">
              <div className="field field--full"><label>Custom Footer Copyright (leave blank for automatic)</label><input value={draft.copy.footer_copyright || ''} onChange={(e) => patchNested('copy', { footer_copyright: e.target.value })} placeholder="© 2026 SHON Networking & Technologies." /></div>
              <div className="field"><label>Facebook URL</label><input value={socials.facebook_url} onChange={(e) => setSocials({ ...socials, facebook_url: e.target.value })} placeholder="https://facebook.com/..." /></div>
              <div className="field"><label>LinkedIn URL</label><input value={socials.linkedin_url} onChange={(e) => setSocials({ ...socials, linkedin_url: e.target.value })} placeholder="https://linkedin.com/company/..." /></div>
              <div className="field"><label>X / Twitter URL</label><input value={socials.twitter_url} onChange={(e) => setSocials({ ...socials, twitter_url: e.target.value })} placeholder="https://x.com/..." /></div>
              <div className="field"><label>Instagram URL</label><input value={socials.instagram_url} onChange={(e) => setSocials({ ...socials, instagram_url: e.target.value })} placeholder="https://instagram.com/..." /></div>
            </div>
          </div>
        </>
      )}

      {/* 5. BANNERS & SWITCHES */}
      {sub === 'switches' && (
        <>
          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Visual Feature Switches</h3>
            <div className="toggle-grid">
              {[
                ['show_topbar', 'Top Contact Bar'],
                ['show_hero_panel', 'Hero 8-Services Quick Panel'],
                ['show_node_canvas', 'Animated Node Network Canvas'],
                ['show_marquee', 'Partners Marquee Strip'],
                ['show_scroll_progress', 'Top Scroll Progress Bar'],
                ['show_whatsapp_fab', 'Floating WhatsApp Button'],
                ['enable_animations', 'Reveal & Hover Animations'],
                ['show_admin_link_nav', 'Show Admin Button in Header'],
                ['show_admin_link_footer', 'Show Admin Link in Footer']
              ].map(([k, lbl]) => (
                <label key={k} className="toggle-tile">
                  <span>{lbl}</span>
                  <input
                    type="checkbox"
                    checked={draft.toggles[k] !== false}
                    onChange={(e) => patchNested('toggles', { [k]: e.target.checked })}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Top Announcement Banner</h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 14 }}>
              <input type="checkbox" checked={Boolean(draft.announcement.enabled)} onChange={(e) => patchNested('announcement', { enabled: e.target.checked })} />
              Show Announcement Banner at Top of Website
            </label>
            <div className="form-grid">
              <div className="field field--full"><label>Banner Message</label><input value={draft.announcement.text || ''} onChange={(e) => patchNested('announcement', { text: e.target.value })} /></div>
              <div className="field"><label>Link Text</label><input value={draft.announcement.link_label || ''} onChange={(e) => patchNested('announcement', { link_label: e.target.value })} /></div>
              <div className="field"><label>Link URL</label><input value={draft.announcement.link_url || ''} onChange={(e) => patchNested('announcement', { link_url: e.target.value })} /></div>
              <div className="field"><label>Background Color</label><input type="color" value={draft.announcement.bg_color || '#2563eb'} onChange={(e) => patchNested('announcement', { bg_color: e.target.value })} /></div>
              <div className="field"><label>Text Color</label><input type="color" value={draft.announcement.text_color || '#ffffff'} onChange={(e) => patchNested('announcement', { text_color: e.target.value })} /></div>
            </div>
          </div>

          <div className="admin-card" style={{ borderLeft: draft.maintenance.enabled ? '4px solid #ef4444' : '1px solid var(--line)' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Maintenance Mode (Kill Switch)</h3>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 14 }}>
              Hides the public site behind a clean upgrade screen while you remain able to browse and edit normally when signed into Admin.
            </p>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: draft.maintenance.enabled ? '#b91c1c' : '#0b1f33', marginBottom: 14 }}>
              <input type="checkbox" checked={Boolean(draft.maintenance.enabled)} onChange={(e) => patchNested('maintenance', { enabled: e.target.checked })} />
              Enable Maintenance Mode
            </label>
            <div className="form-grid">
              <div className="field field--full"><label>Title</label><input value={draft.maintenance.title || ''} onChange={(e) => patchNested('maintenance', { title: e.target.value })} /></div>
              <div className="field field--full"><label>Message</label><textarea rows={2} value={draft.maintenance.message || ''} onChange={(e) => patchNested('maintenance', { message: e.target.value })} /></div>
            </div>
          </div>
        </>
      )}

      {/* 6. SEO & CUSTOM CSS */}
      {sub === 'seo' && (
        <>
          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 14 }}>Global SEO &amp; Analytics</h3>
            <div className="form-grid">
              <div className="field field--full"><label>Homepage Meta Title</label><input value={draft.seo.default_title || ''} onChange={(e) => patchNested('seo', { default_title: e.target.value })} /></div>
              <div className="field field--full"><label>Homepage Meta Description</label><textarea rows={3} value={draft.seo.default_description || ''} onChange={(e) => patchNested('seo', { default_description: e.target.value })} /></div>
              <div className="field field--full"><label>Keywords</label><input value={draft.seo.default_keywords || ''} onChange={(e) => patchNested('seo', { default_keywords: e.target.value })} /></div>
              <div className="field"><label>Google Analytics 4 ID (optional)</label><input value={draft.seo.ga_id || ''} onChange={(e) => patchNested('seo', { ga_id: e.target.value })} placeholder="G-XXXXXXXXXX" /></div>
              <div className="field"><label>Canonical Site URL</label><input value={draft.seo.site_url || ''} onChange={(e) => patchNested('seo', { site_url: e.target.value })} /></div>
              <ImageUploader label="Default Social Share (OG) Image" value={draft.seo.og_image || ''} onChange={(url) => patchNested('seo', { og_image: url || '/hero.png' })} folder="seo" fit="contain" />
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 6 }}>Live Custom CSS Override</h3>
            <p style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>
              Override any visual style on the website instantly without rebuilding or deploying.
            </p>
            <textarea
              rows={9}
              value={draft.custom_css || ''}
              onChange={(e) => setSection('custom_css', e.target.value)}
              placeholder={`.hero__title { letter-spacing: -0.04em; }\n.btn-primary { box-shadow: 0 12px 30px rgba(14,165,233,0.45); }`}
              style={{ width: '100%', fontFamily: 'ui-monospace, SFMono-Regular, monospace', fontSize: 13, padding: 14, borderRadius: 10, border: '1px solid #cbd5e1', background: '#0f172a', color: '#e2e8f0' }}
            />
          </div>
        </>
      )}

      {/* 7. BACKUP & RAW JSON */}
      {sub === 'backup' && (
        <>
          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>Full Site Backup &amp; Restore</h3>
            <p style={{ fontSize: 13.5, color: '#64748b', marginBottom: 16 }}>
              Download a full JSON snapshot of your settings, God Mode design, services, projects, partners, and testimonials — or restore from a previous backup.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn btn-navy btn-sm" onClick={handleExport}>
                <Download size={14} /> Export Backup (.json)
              </button>
              <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => importRef.current?.click()}>
                <Upload size={14} /> Import Backup (.json)
              </button>
              <input ref={importRef} type="file" accept=".json,application/json" onChange={handleImport} style={{ display: 'none' }} />
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={async () => {
                  if (window.confirm('Reset all God Mode theme, layout, CSS, and toggle settings back to defaults?')) {
                    await resetGodConfig();
                    notify('God Mode reset to defaults.');
                  }
                }}
              >
                <RotateCcw size={14} /> Reset God Mode
              </button>
            </div>
          </div>

          <div className="admin-card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Power User Raw God Config JSON</h3>
            <textarea
              rows={14}
              value={rawJson}
              onChange={(e) => { setRawJson(e.target.value); setRawErr(''); }}
              style={{ width: '100%', fontFamily: 'ui-monospace, SFMono-Regular, monospace', fontSize: 12.5, padding: 14, borderRadius: 10, border: '1px solid #cbd5e1', background: '#0f172a', color: '#bae6fd' }}
            />
            {rawErr && <div className="alert-error">{rawErr}</div>}
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginTop: 12 }}
              onClick={async () => {
                try {
                  const parsed = JSON.parse(rawJson);
                  setDraft(parsed);
                  await handleSave(parsed);
                } catch (err) {
                  setRawErr(`Invalid JSON: ${err.message}`);
                }
              }}
            >
              Apply &amp; Publish Raw JSON
            </button>
          </div>
        </>
      )}
    </div>
  );
}
