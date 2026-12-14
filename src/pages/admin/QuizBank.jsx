import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { useAuth } from '../../lib/useAuth.js';
import MatiereSelect from '../../components/MatiereSelect.jsx';

// Banque de quiz de révision: cours par matière. Ajout progressif du contenu.
export default function QuizBank() {
  const { isPlatformAdmin } = useAuth();
  const [tenants, setTenants] = useState([]);
  const [tenantId, setTenantId] = useState('');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({ subject: '', number: '', title: '', course_date: '', class_id: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPlatformAdmin) return;
    supabase.from('tenants').select('id, name').order('name').then(({ data }) => {
      if (data) { setTenants(data); if (data[0]) setTenantId((t) => t || data[0].id); }
    });
  }, [isPlatformAdmin]);

  // Classes de l'instance: un cours peut être réservé à l'une d'elles.
  useEffect(() => {
    let query = supabase.from('classes').select('id, name').order('position').order('name');
    if (isPlatformAdmin && tenantId) query = query.eq('tenant_id', tenantId);
    query.then(({ data }) => setClasses(data || []));
  }, [isPlatformAdmin, tenantId]);

  const load = async () => {
    setLoading(true);
    let query = supabase
      .from('quiz_courses')
      .select('id, subject, number, title, course_date, position, class_id, quiz_questions(count)')
      .order('subject')
      .order('created_at')
      .order('position');
    if (isPlatformAdmin && tenantId) query = query.eq('tenant_id', tenantId);
    const { data, error: e } = await query;
    if (e) setError(e.message);
    else setCourses(data || []);
    setLoading(false);
  };

  useEffect(() => {
    if (isPlatformAdmin && !tenantId) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tenantId, isPlatformAdmin]);

  const addCourse = async (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.title.trim()) { setError('Matière et titre requis.'); return; }
    setSaving(true);
    setError(null);
    const { data: userData } = await supabase.auth.getUser();
    const payload = {
      subject: form.subject.trim(),
      number: form.number === '' ? null : Number.parseInt(form.number, 10),
      title: form.title.trim(),
      course_date: form.course_date.trim() || null,
      class_id: form.class_id || null,
      created_by: userData.user?.id
    };
    if (isPlatformAdmin && tenantId) payload.tenant_id = tenantId;
    const { error: er } = await supabase.from('quiz_courses').insert(payload);
    setSaving(false);
    if (er) { setError(er.message); return; }
    setForm({ subject: form.subject, number: '', title: '', course_date: '', class_id: form.class_id });
    load();
  };

  const setCourseClass = async (c, classId) => {
    setError(null);
    const { error: er } = await supabase
      .from('quiz_courses')
      .update({ class_id: classId || null })
      .eq('id', c.id);
    if (er) { setError(er.message); return; }
    setCourses((cs) => cs.map((x) => (x.id === c.id ? { ...x, class_id: classId || null } : x)));
  };

  // Regroupe par matière pour l'affichage.
  const bySubject = courses.reduce((acc, c) => {
    (acc[c.subject] = acc[c.subject] || []).push(c);
    return acc;
  }, {});

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="title-display">Banque de quiz</h1>
          <p className="text-sm text-muted mt-2">Construisez les parcours de révision matière par matière.</p>
        </div>
        {isPlatformAdmin && (
          <select
            value={tenantId}
            onChange={(e) => setTenantId(e.target.value)}
            className="field-control w-auto min-w-48"
          >
            {tenants.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        )}
      </div>

      <form onSubmit={addCourse} className="card mb-8 grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="field-label">Matière</label>
          <MatiereSelect
            value={form.subject}
            onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
            tenantId={isPlatformAdmin ? tenantId : undefined}
            className="field-control"
          />
        </div>
        <div>
          <label className="field-label">N° d’unité (option)</label>
          <input
            type="number"
            value={form.number}
            onChange={(e) => setForm((f) => ({ ...f, number: e.target.value }))}
            className="field-control"
          />
        </div>
        <div>
          <label className="field-label">Date (option)</label>
          <input
            value={form.course_date}
            onChange={(e) => setForm((f) => ({ ...f, course_date: e.target.value }))}
            className="field-control"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label">Titre du cours</label>
          <input
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            className="field-control"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label">
            Réservé à une classe (option — sinon visible publiquement)
          </label>
          <select
            value={form.class_id}
            onChange={(e) => setForm((f) => ({ ...f, class_id: e.target.value }))}
            className="field-control"
          >
            <option value="">— Toutes les classes —</option>
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Ajout…' : 'Ajouter le cours'}</button>
        </div>
      </form>

      {error && <p className="text-incorrect text-sm mb-4">{error}</p>}

      {loading ? (
        <p className="text-muted">Chargement…</p>
      ) : courses.length === 0 ? (
        <p className="text-muted italic">Aucun cours. Ajoutez-en un ci-dessus.</p>
      ) : (
        Object.entries(bySubject).map(([subject, list]) => (
          <section key={subject} className="mb-8">
            <h2 className="font-display text-lg text-white mb-3">{subject}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {list.map((c) => (
                <li key={c.id} className="card h-full flex flex-col gap-4 hover:border-accent/35 transition-colors">
                  <Link to={`/admin/quiz/${c.id}`} className="block hover:opacity-80 transition">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {c.number != null && <div className="text-[10px] text-accent font-bold uppercase tracking-widest mb-1">Unité {c.number}</div>}
                        <div className="text-white text-sm">{c.title}</div>
                        {c.course_date && <div className="text-[10px] text-muted mt-1">{c.course_date}</div>}
                      </div>
                      <span className="text-[10px] text-muted uppercase shrink-0">{c.quiz_questions?.[0]?.count ?? 0} q.</span>
                    </div>
                  </Link>
                  <select
                    value={c.class_id || ''}
                    onChange={(e) => setCourseClass(c, e.target.value)}
                    title="Réserver ce cours à une classe"
                    className="mt-auto bg-bg/60 border border-accent/30 rounded px-2 py-1 text-white text-[11px] focus:border-accent outline-none"
                  >
                    <option value="">Toutes les classes</option>
                    {classes.map((cl) => <option key={cl.id} value={cl.id}>{cl.name}</option>)}
                  </select>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
