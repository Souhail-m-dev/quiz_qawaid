import React from 'react';
import { useTenantBranding } from '../lib/useTenantBranding.js';
import { TENANT_HOST, IS_HOST_OVERRIDDEN } from '../lib/tenantHost.js';

// En-tête de copie par institut (logo + nom). Ne rend rien si host inconnu.
export default function ExamBrand() {
  const branding = useTenantBranding();
  if (!branding) return null;
  return (
    <header className="flex items-center gap-3 mb-8 pt-12 sm:pt-8">
      <p className="font-display text-base font-semibold text-accent">{branding.name}</p>
      {IS_HOST_OVERRIDDEN && (
        <p className="ml-auto text-xs text-muted">instance simulée · {TENANT_HOST}</p>
      )}
    </header>
  );
}
