import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_SETTINGS,
  DEFAULT_SERVICES,
  DEFAULT_PROJECTS,
  DEFAULT_PARTNERS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_INQUIRIES
} from '../data/defaultData';

const LS_KEY = 'shon_cms_local_v1';

function readLocalStore() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLocalStore(payload) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(payload));
  } catch {
    /* ignore storage quota */
  }
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const local = !isSupabaseConfigured ? readLocalStore() : null;

  const [settings, setSettings] = useState(local?.settings || DEFAULT_SETTINGS);
  const [services, setServices] = useState(local?.services || DEFAULT_SERVICES);
  const [projects, setProjects] = useState(local?.projects || DEFAULT_PROJECTS);
  const [partners, setPartners] = useState(local?.partners || DEFAULT_PARTNERS);
  const [testimonials, setTestimonials] = useState(local?.testimonials || DEFAULT_TESTIMONIALS);
  const [inquiries, setInquiries] = useState(local?.inquiries || DEFAULT_INQUIRIES);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [session, setSession] = useState(null);
  const [localAdminAuth, setLocalAdminAuth] = useState(
    () => sessionStorage.getItem('shon_local_admin') === '1'
  );

  const persistLocal = useCallback(
    (patch) => {
      if (isSupabaseConfigured) return;
      const next = {
        settings: patch.settings ?? settings,
        services: patch.services ?? services,
        projects: patch.projects ?? projects,
        partners: patch.partners ?? partners,
        testimonials: patch.testimonials ?? testimonials,
        inquiries: patch.inquiries ?? inquiries
      };
      writeLocalStore(next);
    },
    [settings, services, projects, partners, testimonials, inquiries]
  );

  const refreshPublic = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoading(true);
    try {
      const [sRes, svRes, pRes, ptRes, tRes] = await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('services').select('*').order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('partners').select('*').order('sort_order', { ascending: true }),
        supabase.from('testimonials').select('*').order('created_at', { ascending: false })
      ]);
      if (sRes.data) setSettings({ ...DEFAULT_SETTINGS, ...sRes.data });
      if (svRes.data?.length) setServices(svRes.data);
      if (pRes.data) setProjects(pRes.data);
      if (ptRes.data) setPartners(ptRes.data);
      if (tRes.data) setTestimonials(tRes.data);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshInquiries = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    const { data, error } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) setInquiries(data);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    refreshPublic();
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session || null);
      if (data.session) refreshInquiries();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) refreshInquiries();
      else setInquiries([]);
    });
    return () => sub?.subscription?.unsubscribe();
  }, [refreshPublic, refreshInquiries]);

  // Auth helpers
  const signIn = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setSession(data.session);
      await refreshInquiries();
      return data;
    }
    // Local preview mode (when .env Supabase keys are not set yet)
    setLocalAdminAuth(true);
    sessionStorage.setItem('shon_local_admin', '1');
    return { demo: true };
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
      setSession(null);
      setInquiries([]);
    }
    setLocalAdminAuth(false);
    sessionStorage.removeItem('shon_local_admin');
  };

  const isAdmin = isSupabaseConfigured ? Boolean(session) : localAdminAuth;

  // CRUD: Settings
  const saveSettings = async (updates) => {
    const merged = { ...settings, ...updates, id: 1, updated_at: new Date().toISOString() };
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.from('site_settings').upsert(merged).select().single();
      if (error) throw error;
      setSettings(data);
      return data;
    }
    setSettings(merged);
    persistLocal({ settings: merged });
    return merged;
  };

  // CRUD: Services
  const upsertService = async (item) => {
    const payload = {
      ...item,
      sort_order: Number(item.sort_order) || 1,
      updated_at: new Date().toISOString()
    };
    if (isSupabaseConfigured && supabase) {
      const clean = { ...payload };
      if (!clean.id || String(clean.id).startsWith('svc-')) delete clean.id;
      const { data, error } = await supabase
        .from('services')
        .upsert(clean, { onConflict: 'slug' })
        .select()
        .single();
      if (error) throw error;
      await refreshPublic();
      return data;
    }
    const id = payload.id || `svc-${Date.now()}`;
    const saved = { ...payload, id };
    const exists = services.some((s) => s.id === id);
    const next = (exists ? services.map((s) => (s.id === id ? saved : s)) : [...services, saved]).sort(
      (a, b) => (a.sort_order || 0) - (b.sort_order || 0)
    );
    setServices(next);
    persistLocal({ services: next });
    return saved;
  };

  const deleteService = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) throw error;
      await refreshPublic();
      return;
    }
    const next = services.filter((s) => s.id !== id);
    setServices(next);
    persistLocal({ services: next });
  };

  // CRUD: Projects
  const upsertProject = async (item) => {
    const payload = { ...item, sort_order: Number(item.sort_order) || 1 };
    if (isSupabaseConfigured && supabase) {
      const clean = { ...payload };
      if (!clean.id || String(clean.id).startsWith('prj-')) delete clean.id;
      const { data, error } = await supabase.from('projects').upsert(clean).select().single();
      if (error) throw error;
      await refreshPublic();
      return data;
    }
    const id = payload.id || `prj-${Date.now()}`;
    const saved = { ...payload, id };
    const exists = projects.some((p) => p.id === id);
    const next = (exists ? projects.map((p) => (p.id === id ? saved : p)) : [...projects, saved]).sort(
      (a, b) => (a.sort_order || 0) - (b.sort_order || 0)
    );
    setProjects(next);
    persistLocal({ projects: next });
    return saved;
  };

  const deleteProject = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      await refreshPublic();
      return;
    }
    const next = projects.filter((p) => p.id !== id);
    setProjects(next);
    persistLocal({ projects: next });
  };

  // CRUD: Partners
  const upsertPartner = async (item) => {
    const payload = { ...item, sort_order: Number(item.sort_order) || 1 };
    if (isSupabaseConfigured && supabase) {
      const clean = { ...payload };
      if (!clean.id || String(clean.id).startsWith('pt-')) delete clean.id;
      const { data, error } = await supabase.from('partners').upsert(clean).select().single();
      if (error) throw error;
      await refreshPublic();
      return data;
    }
    const id = payload.id || `pt-${Date.now()}`;
    const saved = { ...payload, id };
    const exists = partners.some((p) => p.id === id);
    const next = (exists ? partners.map((p) => (p.id === id ? saved : p)) : [...partners, saved]).sort(
      (a, b) => (a.sort_order || 0) - (b.sort_order || 0)
    );
    setPartners(next);
    persistLocal({ partners: next });
    return saved;
  };

  const deletePartner = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('partners').delete().eq('id', id);
      if (error) throw error;
      await refreshPublic();
      return;
    }
    const next = partners.filter((p) => p.id !== id);
    setPartners(next);
    persistLocal({ partners: next });
  };

  // CRUD: Testimonials
  const upsertTestimonial = async (item) => {
    const payload = { ...item, rating: Number(item.rating) || 5 };
    if (isSupabaseConfigured && supabase) {
      const clean = { ...payload };
      if (!clean.id || String(clean.id).startsWith('tm-')) delete clean.id;
      const { data, error } = await supabase.from('testimonials').upsert(clean).select().single();
      if (error) throw error;
      await refreshPublic();
      return data;
    }
    const id = payload.id || `tm-${Date.now()}`;
    const saved = { ...payload, id };
    const exists = testimonials.some((t) => t.id === id);
    const next = exists ? testimonials.map((t) => (t.id === id ? saved : t)) : [saved, ...testimonials];
    setTestimonials(next);
    persistLocal({ testimonials: next });
    return saved;
  };

  const deleteTestimonial = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) throw error;
      await refreshPublic();
      return;
    }
    const next = testimonials.filter((t) => t.id !== id);
    setTestimonials(next);
    persistLocal({ testimonials: next });
  };

  // Inquiries (public submit + admin manage)
  const submitInquiry = async (form) => {
    const payload = {
      name: form.name,
      organization: form.organization || '',
      email: form.email,
      phone: form.phone,
      location: form.location || '',
      service: form.service,
      message: form.message
    };
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('inquiries').insert(payload);
      if (error) throw error;
      return { savedTo: 'supabase' };
    }
    const saved = {
      ...payload,
      id: `inq-${Date.now()}`,
      status: 'new',
      notes: '',
      created_at: new Date().toISOString()
    };
    const next = [saved, ...inquiries];
    setInquiries(next);
    persistLocal({ inquiries: next });
    return { savedTo: 'local' };
  };

  const updateInquiry = async (id, patch) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('inquiries').update(patch).eq('id', id);
      if (error) throw error;
      await refreshInquiries();
      return;
    }
    const next = inquiries.map((inq) => (inq.id === id ? { ...inq, ...patch } : inq));
    setInquiries(next);
    persistLocal({ inquiries: next });
  };

  const deleteInquiry = async (id) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('inquiries').delete().eq('id', id);
      if (error) throw error;
      await refreshInquiries();
      return;
    }
    const next = inquiries.filter((inq) => inq.id !== id);
    setInquiries(next);
    persistLocal({ inquiries: next });
  };

  const resetLocalDemo = () => {
    if (isSupabaseConfigured) return;
    localStorage.removeItem(LS_KEY);
    setSettings(DEFAULT_SETTINGS);
    setServices(DEFAULT_SERVICES);
    setProjects(DEFAULT_PROJECTS);
    setPartners(DEFAULT_PARTNERS);
    setTestimonials(DEFAULT_TESTIMONIALS);
    setInquiries(DEFAULT_INQUIRIES);
  };

  return (
    <SiteContext.Provider
      value={{
        isSupabaseConfigured,
        loading,
        isAdmin,
        session,
        settings,
        services,
        projects,
        partners,
        testimonials,
        inquiries,
        signIn,
        signOut,
        saveSettings,
        upsertService,
        deleteService,
        upsertProject,
        deleteProject,
        upsertPartner,
        deletePartner,
        upsertTestimonial,
        deleteTestimonial,
        submitInquiry,
        updateInquiry,
        deleteInquiry,
        refreshPublic,
        refreshInquiries,
        resetLocalDemo
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
