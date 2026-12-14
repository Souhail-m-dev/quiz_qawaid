import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { TENANT_HOST, IS_HOST_OVERRIDDEN } from '../../lib/tenantHost.js';
import { useTenantBranding } from '../../lib/useTenantBranding.js';
import { INSTITUTES } from '../../config/institutes.js';

const HOST = TENANT_HOST;

// Étoile à huit pointes (deux carrés) en motif répété, trait = couleur d'ornement.
function StarPattern() {
  return (
    <svg className="home-pattern" aria-hidden focusable="false">
      <defs>
        <pattern id="star8" width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="21" y="21" width="30" height="30" />
            <rect x="21" y="21" width="30" height="30" transform="rotate(45 36 36)" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#star8)" />
    </svg>
  );
}

// Médaillon étoilé + livre ouvert : une seule icône, un seul trait.
function Medallion() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 shrink-0" aria-hidden focusable="false">
      <g fill="rgb(var(--c-accent) / .08)" stroke="rgb(var(--c-orn))" strokeWidth="1.25">
        <rect x="9" y="9" width="30" height="30" />
        <rect x="9" y="9" width="30" height="30" transform="rotate(45 24 24)" />
      </g>
      <g fill="none" stroke="rgb(var(--c-accent))" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M15.5 17.5c3-1.1 6-.9 8.5 1 2.5-1.9 5.5-2.1 8.5-1v13c-3-1.1-6-.9-8.5 1-2.5-1.9-5.5-2.1-8.5-1z" />
        <path d="M24 18.5v13" />
      </g>
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="subject-chevron h-5 w-5 shrink-0 text-accent" aria-hidden focusable="false">
      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Accueil public par domaine : logo de l'institut en arche, nom du professeur,
// puis les matières comme liens.
export default function TenantHome() {
  const branding = useTenantBranding();
  const inst = INSTITUTES[HOST];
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

  const logo = branding?.logo_url || inst?.logo;
  const titre = inst?.professor || branding?.name;

  return (
    <div>
      <section className="relative overflow-hidden">
        <StarPattern />
        <div className="home-rise relative mx-auto flex max-w-3xl flex-col items-center px-4 pb-14 pt-12 text-center sm:pt-16">
          {logo && (
            <div className="home-arch" style={{ aspectRatio: inst?.ratio }}>
              <img src={logo} alt={`Logo ${titre || ''}`} />
            </div>
          )}
          {titre && <h1 className="title-display mt-9 text-4xl font-semibold sm:text-5xl text-balance">{titre}</h1>}
          <p className="mt-3 max-w-md text-lg text-muted">Examens et révision en ligne, matière par matière.</p>
          <nav className="mt-7 flex flex-wrap justify-center gap-3" aria-label="Espace élève">
            <Link to="/eleve/login" className="btn-secondary">Espace élève</Link>
            <Link to="/eleve/inscription" className="btn-primary">S'inscrire</Link>
          </nav>
          {IS_HOST_OVERRIDDEN && <p className="mt-4 text-xs text-muted">instance simulée · {HOST}</p>}
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4 pb-16 sm:px-6">
        <h2 className="title-display mb-6 text-2xl font-semibold sm:text-3xl">Choisissez votre matière</h2>

        {loading ? (
          <p className="text-muted">Chargement…</p>
        ) : erreur ? (
          <p className="text-incorrect">Impossible de charger les matières. Vérifiez votre connexion puis <button type="button" className="underline" onClick={() => window.location.reload()}>réessayez</button>.</p>
        ) : matieres.length === 0 ? (
          <p className="text-muted">Aucune matière publiée pour le moment. Revenez bientôt.</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {matieres.map((m) => (
              <li key={m.id} id={`m-${m.slug}`}>
                <Link
                  to={`/m/${m.slug}`}
                  className="subject-card sheet-row flex h-full items-center gap-4 rounded-lg bg-surface p-4 sm:p-5"
                >
                  <Medallion />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-semibold text-white">{m.name}</span>
                    {m.description && <span className="mt-1 block line-clamp-2 text-base leading-relaxed text-muted">{m.description}</span>}
                    <span className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted">
                      {m.exam_count > 0 && <span>{m.exam_count} examen{m.exam_count > 1 ? 's' : ''}</span>}
                      {m.course_count > 0 && <span>{m.course_count} cours de révision</span>}
                      {m.has_password && <span>accès protégé</span>}
                    </span>
                  </span>
                  <Chevron />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
