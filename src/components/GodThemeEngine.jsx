import { useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { FONT_PAIRINGS } from '../data/godConfig';

const RADIUS_MAP = {
  sharp: { btn: '3px', card: '6px' },
  rounded: { btn: '8px', card: '16px' },
  soft: { btn: '999px', card: '24px' }
};

function isSafeGaId(id) {
  return /^(G|GT|AW)-[A-Z0-9]{4,20}$/i.test((id || '').trim());
}

/**
 * Applies God Mode live design tokens (CSS variables, font pairings,
 * border radius presets, custom CSS, animations toggle, favicon, GA ID).
 */
export default function GodThemeEngine() {
  const { godConfig } = useSite();

  useEffect(() => {
    const root = document.documentElement;
    const t = godConfig.theme || {};
    const vars = {
      '--navy': t.navy,
      '--navy-deep': t.navy_deep,
      '--navy-mid': t.navy_mid,
      '--accent': t.accent,
      '--accent-bright': t.accent_bright,
      '--accent-blue': t.accent_blue,
      '--bg-light': t.bg_light,
      '--bg-muted': t.bg_muted,
      '--ink': t.ink,
      '--ink-muted': t.ink_muted
    };
    Object.entries(vars).forEach(([k, v]) => {
      if (v) root.style.setProperty(k, v);
    });
    if (t.accent_blue && t.accent && t.accent_bright) {
      root.style.setProperty(
        '--grad',
        `linear-gradient(135deg, ${t.accent_blue} 0%, ${t.accent} 55%, ${t.accent_bright} 100%)`
      );
    }

    // Font pairing
    const pairing = FONT_PAIRINGS.find((f) => f.id === t.font_pairing) || FONT_PAIRINGS[0];
    root.style.setProperty('--font-display', pairing.display);
    root.style.setProperty('--font-body', pairing.body);
    const fontLinkId = 'shon-god-fonts';
    if (pairing.id !== 'sora-inter') {
      let link = document.getElementById(fontLinkId);
      if (!link) {
        link = document.createElement('link');
        link.id = fontLinkId;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
      }
      link.href = `https://fonts.googleapis.com/css2?family=${pairing.gf}&display=swap`;
    } else {
      document.getElementById(fontLinkId)?.remove();
    }

    // Radius style
    const r = RADIUS_MAP[t.radius_style] || RADIUS_MAP.rounded;
    root.style.setProperty('--radius-btn', r.btn);
    root.style.setProperty('--radius-card', r.card);

    // Animations toggle
    root.dataset.animations = godConfig.toggles?.enable_animations === false ? 'off' : 'on';

    // Theme color meta
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme && t.navy) metaTheme.setAttribute('content', t.navy);

    // Custom CSS injection
    const cssId = 'shon-god-custom-css';
    let styleEl = document.getElementById(cssId);
    if (godConfig.custom_css && godConfig.custom_css.trim()) {
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = cssId;
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = godConfig.custom_css;
    } else if (styleEl) {
      styleEl.remove();
    }

    // Validated Google Analytics 4 tag (only valid G-/GT-/AW- IDs)
    const gaId = (godConfig.seo?.ga_id || '').trim();
    const gaScriptId = 'shon-ga-tag';
    if (isSafeGaId(gaId) && !document.getElementById(gaScriptId)) {
      const s = document.createElement('script');
      s.id = gaScriptId;
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', gaId);
    }
  }, [godConfig]);

  return null;
}
