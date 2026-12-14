import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { useAuth } from '../../lib/useAuth.js';

export default function AdminDashboard() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isContentManager } = useAuth();

  useEffect(() => {
    (async () => {
      let { data, error } = await supabase
        .from('exams')
        .select('id, slug, title, is_open, access_code, question_ids, questions_snapshot, created_at, candidates(count), attempts(count)')
        .order('created_at', { ascending: false });
      if (error && /questions_snapshot/i.test(error.message || '')) {
        const fallback = await supabase
          .from('exams')
          .select('id, slug, title, is_open, access_code, question_ids, created_at, candidates(count), attempts(count)')
          .order('created_at', { ascending: false });
        data = (fallback.data || []).map((e) => ({ ...e, questions_snapshot: null }));
        error = fallback.error;
      }
      if (!error) setExams(data || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <h1 className="title-display">Tableau de bord</h1>
          <p className="text-sm text-muted mt-2">Suivez vos examens et les dernières participations.</p>
        </div>
        {isContentManager && (
          <Link to="/admin/exams/new" className="btn-primary">+ Nouvel examen</Link>
        )}
      </div>

      {loading && <p className="text-muted">Chargement…</p>}
      {!loading && exams.length === 0 && (
        <div className="card border-dashed text-center py-12">
          <p className="title-display text-base mb-2">Votre espace est prêt</p>
          <p className="text-sm text-muted max-w-md mx-auto">Créez votre premier examen pour commencer à recueillir des réponses et suivre les résultats.</p>
          {isContentManager && <Link to="/admin/exams/new" className="btn-primary mt-6">Créer un examen</Link>}
        </div>
      )}

      {!loading && exams.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
          {(() => {
            const totalInscrits = exams.reduce((s, e) => s + (e.candidates?.[0]?.count ?? 0), 0);
            const totalAttempts = exams.reduce((s, e) => s + (e.attempts?.[0]?.count ?? 0), 0);
            const cards = [
              { label: 'Examens', value: exams.length },
              { label: 'Inscrits', value: totalInscrits },
              { label: 'Tentatives', value: totalAttempts }
            ];
            return cards.map((c) => (
              <div key={c.label} className="stat-card">
                <div className="text-2xl font-semibold tabular-nums text-white">{c.value}</div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-muted mt-1">{c.label}</div>
              </div>
            ));
          })()}
        </div>
      )}

      <div className="grid gap-4">
        {exams.map((e) => (
          <div key={e.id} className="card flex flex-wrap items-center justify-between gap-5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h2 className="font-display text-lg text-white truncate">{e.title}</h2>
                <span className={`status-badge shrink-0 ${e.is_open ? 'bg-correct/15 text-correct' : 'bg-white/8 text-muted'}`}>
                  {e.is_open ? 'Ouvert' : 'Fermé'}
                </span>
              </div>
              <p className="text-xs text-muted truncate">
                {Array.isArray(e.questions_snapshot) && e.questions_snapshot.length > 0
                  ? e.questions_snapshot.length
                  : Array.isArray(e.question_ids) ? e.question_ids.length : 0} questions ·
                {' '}{e.candidates?.[0]?.count ?? 0} inscrits ·
                {' '}{e.attempts?.[0]?.count ?? 0} attempts
              </p>
              <p className="text-[11px] text-muted mt-2">
                Accès : {e.access_code?.trim() ? <span className="font-mono text-accent">code requis</span> : <span className="text-correct">public</span>}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {isContentManager && <Link to={`/admin/exams/${e.id}`} className="btn-secondary">Éditer</Link>}
              <Link to={`/admin/exams/${e.id}/stats`} className="btn-secondary">Stats</Link>
              <Link to={`/admin/exams/${e.id}/results`} className="btn-secondary">Résultats</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
