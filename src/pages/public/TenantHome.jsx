import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { TENANT_HOST } from '../../lib/tenantHost.js';
import ExamBrand from '../../components/ExamBrand.jsx';

const HOST = TENANT_HOST;

// Accueil public par domaine : une copie ouverte. Une ligne par matière,
// et sur la tranche un onglet par matière dont la hauteur suit son étendue.
export default function TenantHome() {
  const [matieres, setMatieres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    supabase.rpc('matieres_by_host', { p_host: HOST }).then(({ data, error }) => {
      if (error) setErreur(true);
      setMatieres(data || []);
      setLoading(false);
    });
  }, []);

  const etendue = (m) => (m.exam_count || 0) + (m.course_count || 0);
  const maxEtendue = Math.max(1, ...matieres.map(etendue));

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <ExamBrand />

      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <h1 className="title-display text-4xl sm:text-5xl font-semibold max-w-xl">Choisissez votre matière</h1>
        <nav className="flex gap-3" aria-label="Espace élève">
          <Link to="/eleve/login" className="btn-secondary">Espace élève</Link>
          <Link to="/eleve/inscription" className="btn-primary">S'inscrire</Link>
        </nav>
      </div>

      {loading ? (
        <p className="text-muted">Chargement…</p>
      ) : erreur ? (
        <p className="text-incorrect">Impossible de charger les matières. Vérifiez votre connexion puis <button type="button" className="underline" onClick={() => window.location.reload()}>réessayez</button>.</p>
      ) : matieres.length === 0 ? (
        <p className="text-muted">Aucune matière publiée pour le moment. Revenez bientôt.</p>
      ) : (
        <div className="flex gap-4 sm:gap-6">
          <ol className="flex-1 grid gap-3">
            {matieres.map((m, i) => (
              <li key={m.id} id={`m-${m.slug}`}>
                <Link
                  to={`/m/${m.slug}`}
                  className="sheet-row group flex items-center gap-4 rounded-lg bg-surface px-4 py-4 sm:px-5 transition-colors hover:bg-accent/5"
                >
                  <span className="bubble" aria-hidden><span className="bubble-letter">{i + 1}</span></span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-xl font-semibold text-white group-hover:text-accent">
                      {m.name}
                      {m.has_password && <span className="ml-2 text-sm font-normal text-muted">accès protégé</span>}
                    </span>
                    {m.description && <span className="block mt-1 text-base text-muted leading-relaxed">{m.description}</span>}
                    <span className="mt-2 flex gap-4 text-sm text-muted">
                      {m.exam_count > 0 && <span>{m.exam_count} examen{m.exam_count > 1 ? 's' : ''}</span>}
                      {m.course_count > 0 && <span>{m.course_count} cours de révision</span>}
                    </span>
                  </span>
                  <span className="btn-primary hidden sm:inline-flex" aria-hidden>Commencer</span>
                </Link>
              </li>
            ))}
          </ol>

          <nav className="tab-rail pt-1" aria-label="Matières">
            {matieres.map((m, i) => (
              <Link
                key={m.id}
                to={`/m/${m.slug}`}
                title={m.name}
                style={{ height: `${2.25 + (etendue(m) / maxEtendue) * 4}rem` }}
              >
                {i + 1}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
