import React from 'react';

export default function ScoreIndicator({ bonnes }) {
  return (
    <div
      className="inline-flex items-center gap-2 text-sm font-semibold text-accent bg-accent/10 px-3 py-1 rounded-md"
      aria-live="polite"
    >
      <span>{bonnes} réussite{bonnes > 1 ? 's' : ''}</span>
    </div>
  );
}
