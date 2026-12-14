import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTenantBranding } from '../lib/useTenantBranding.js';
import { TENANT_HOST } from '../lib/tenantHost.js';
import { INSTITUTES } from '../config/institutes.js';

// Surfaces publiques : logos en coins sur les pages intérieures (l'accueil porte son logo central),
// pied de page commun. Les tokens viennent de ThemeShell.
export default function PublicLayout() {
  const branding = useTenantBranding();
  const { pathname } = useLocation();
  const logo = branding?.logo_url || INSTITUTES[TENANT_HOST]?.logo;
  return (
    <>
      <main className="flex-1">
        {logo && pathname !== '/' && (
          <>
            <img src={logo} alt="" className="sheet-corner sheet-corner-l" />
            <img src={logo} alt="" className="sheet-corner sheet-corner-r" aria-hidden />
          </>
        )}
        <Outlet />
      </main>
      <footer className="py-8 text-center text-sm text-muted">Plateforme d’examens Al-Qawā’id</footer>
    </>
  );
}
