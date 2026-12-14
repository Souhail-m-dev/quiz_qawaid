import React from 'react';

const LETTRES = ['A', 'B', 'C', 'D'];

// Une alvéole de la feuille de QCM : on coche, la marque est tenue jusqu'à la validation.
export default function OptionButton({
  index,
  texte,
  selectionne,
  valide,
  estCorrecte,
  estChoisie,
  onClick
}) {
  const etat = valide
    ? estCorrecte ? 'is-ok' : estChoisie ? 'is-ko' : ''
    : selectionne ? 'is-on' : '';

  let ligne = 'w-full text-left rounded-lg px-4 py-3 sm:py-4 flex items-center gap-4 transition-colors duration-200 ';
  if (!valide) ligne += selectionne ? 'bg-accent/10' : 'bg-surface hover:bg-accent/5';
  else if (estCorrecte) ligne += 'bg-correct/10';
  else if (estChoisie) ligne += 'bg-incorrect/10';
  else ligne += 'bg-surface opacity-60';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={valide}
      aria-label={`Réponse ${LETTRES[index]} : ${texte}`}
      role="radio"
      aria-checked={selectionne}
      className={ligne}
    >
      <span className={`bubble ${etat}`} aria-hidden>
        <span className="bubble-letter">{LETTRES[index]}</span>
        <svg className="tick-svg" viewBox="0 0 24 24" width="16" height="16">
          <path className="tick" d="M5 12.5 L10 17.5 L19 7" />
        </svg>
      </span>
      <span className="flex-1 text-base text-white leading-relaxed">{texte}</span>
      {valide && estCorrecte && <span className="text-sm font-semibold text-correct">Bonne réponse</span>}
      {valide && !estCorrecte && estChoisie && <span className="text-sm font-semibold text-incorrect">Votre choix</span>}
    </button>
  );
}
