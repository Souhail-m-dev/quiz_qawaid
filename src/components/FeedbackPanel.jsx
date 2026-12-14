import React from 'react';

export default function FeedbackPanel({ estCorrecte, justification, derniere, onSuivant }) {
  return (
    <div
      className={`mt-6 rounded-lg border p-5 sm:p-6 animate-in slide-in-from-top-4 duration-500 ${
        estCorrecte ? 'border-correct/30 bg-correct/5' : 'border-incorrect/30 bg-incorrect/5'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className={`font-display text-lg font-semibold mb-3 ${estCorrecte ? 'text-correct' : 'text-incorrect'}`}>
        {estCorrecte ? 'Bonne réponse' : 'À réviser'}
      </div>
      {justification && (
        <div>
          <p className="text-base text-white leading-relaxed">
            {justification}
          </p>
        </div>
      )}
      <div className="mt-6 flex justify-center">
        <button type="button" onClick={onSuivant} className="btn-primary w-full group">
          <span>{derniere ? 'Consulter le bilan' : 'Poursuivre la révision'}</span>
          <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
        </button>
      </div>
    </div>
  );
}
