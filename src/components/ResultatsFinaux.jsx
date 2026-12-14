import React, { useMemo, useState } from 'react';
import { computeMention, scoreParDifficulte } from '../utils/quizUtils.js';

const TON_CLS = {
  success: 'bg-correct/10 text-correct border-correct/30',
  info: 'bg-primary/5 text-primary border-primary/30',
  warn: 'bg-moyenne/10 text-moyenne border-moyenne/30',
  danger: 'bg-incorrect/10 text-incorrect border-incorrect/30'
};

const BADGE_DIFF = {
  facile: 'bg-facile/10 text-facile',
  moyenne: 'bg-moyenne/10 text-moyenne',
  difficile: 'bg-difficile/10 text-difficile'
};

export default function ResultatsFinaux({ questions, reponses, onRejouer, onAccueil }) {
  const total = questions.length;
  const score = reponses.filter((r) => r?.estCorrecte).length;
  const mention = computeMention(score, total);
  const buckets = useMemo(() => scoreParDifficulte(reponses, questions), [reponses, questions]);

  const ratees = questions
    .map((q, i) => ({ q, r: reponses[i], i }))
    .filter((x) => !x.r?.estCorrecte);

  const [ouverte, setOuverte] = useState(true);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-14">
      <div className="text-center mb-10">
        <div className="font-display text-6xl sm:text-7xl font-semibold text-white mb-2 tabular-nums">
          {score} <span className="text-accent text-2xl">/ {total}</span>
        </div>
        <div className={`mt-4 inline-block border-2 rounded-md px-6 py-2 text-base font-semibold ${TON_CLS[mention.ton]}`}>
          {mention.libelle}
        </div>
        <p className="text-base text-muted mt-4">{mention.sousTitre}</p>
      </div>

      <div className="card mb-6">
        <h3 className="title-display text-lg mb-4">Bilan par difficulté</h3>
        <ul className="space-y-3">
          {['facile', 'moyenne', 'difficile'].map((lvl) => {
            const b = buckets[lvl];
            if (b.total === 0) return null;
            return (
              <li key={lvl} className="flex items-center justify-between text-sm py-2 ">
                <span className={`px-3 py-1 rounded-md text-sm font-semibold capitalize ${BADGE_DIFF[lvl]}`}>
                  {lvl}
                </span>
                <span className="font-semibold text-white tabular-nums">{b.ok} <span className="text-muted mx-1">/</span> {b.total}</span>
              </li>
            );
          })}
        </ul>
      </div>

      {ratees.length > 0 && (
        <div className="card mb-8">
          <button
            type="button"
            onClick={() => setOuverte((v) => !v)}
            className="w-full flex items-center justify-between text-left group"
            aria-expanded={ouverte}
          >
            <h3 className="title-display text-lg">
              Points à consolider ({ratees.length})
            </h3>
            <svg className="w-5 h-5 text-accent transition-transform duration-300" style={{ transform: ouverte ? 'rotate(180deg)' : 'none', transitionTimingFunction: 'var(--spring)' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
          </button>

          {ouverte && (
            <ul className="mt-6 space-y-6">
              {ratees.map(({ q, r }) => (
                <li key={q.id}>
                  <p className="font-medium text-white text-base leading-relaxed">{q.question}</p>
                  <div className="mt-3 space-y-2">
                    {r?.reponseChoisie != null && (
                      <p className="text-sm text-incorrect font-semibold">
                        Votre choix : <span className="font-normal">{q.options[r.reponseChoisie]}</span>
                      </p>
                    )}
                    <p className="text-sm text-correct font-semibold">
                      Réponse correcte : <span className="font-normal">{q.options[q.reponseCorrecte]}</span>
                    </p>
                  </div>
                  {q.justification && (
                    <div className="mt-3 p-3 bg-accent/5 rounded-md text-sm text-muted leading-relaxed">
                      {q.justification}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <button type="button" onClick={onRejouer} className="btn-primary">
          Nouvelle session
        </button>
        <button type="button" onClick={onAccueil} className="btn-secondary">
          Quitter le quiz
        </button>
      </div>
    </div>
  );
}
