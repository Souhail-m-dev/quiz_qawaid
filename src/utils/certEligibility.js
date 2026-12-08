// Éligibilité au certificat — module pur (sans DOM) pour être testable sous Node.
// Seuil non configuré (null/undefined) = aucune restriction: toute copie soumise
// reçoit un certificat.
export function isCertificateEligible(attempt, minScorePercent) {
  if (!attempt?.submitted_at) return false;
  if (!attempt?.total || attempt.total <= 0) return false;
  if (typeof minScorePercent !== 'number' || Number.isNaN(minScorePercent)) return true;
  return (attempt.score / attempt.total) >= (minScorePercent / 100);
}
