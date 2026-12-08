// Éligibilité au certificat: seuil configuré ou non.
import assert from 'node:assert/strict';
import { isCertificateEligible } from './certEligibility.js';

const submitted = (score, total) => ({ score, total, submitted_at: '2026-01-01T00:00:00Z' });

let n = 0;
const t = (name, fn) => { fn(); n += 1; console.log(`  ✓ ${name}`); };

t('seuil null: toute copie soumise est éligible', () => {
  assert.equal(isCertificateEligible(submitted(3, 10), null), true);
});

t('seuil non configuré (undefined): éligible', () => {
  assert.equal(isCertificateEligible(submitted(3, 10), undefined), true);
});

t('tentative non soumise: jamais éligible', () => {
  assert.equal(isCertificateEligible({ score: 10, total: 10, submitted_at: null }, null), false);
});

t('total nul: jamais éligible', () => {
  assert.equal(isCertificateEligible(submitted(0, 0), null), false);
});

t('seuil configuré: au-dessus / au niveau / en-dessous', () => {
  assert.equal(isCertificateEligible(submitted(8, 10), 70), true);
  assert.equal(isCertificateEligible(submitted(7, 10), 70), true);
  assert.equal(isCertificateEligible(submitted(6, 10), 70), false);
});

console.log(`${n} tests OK`);
