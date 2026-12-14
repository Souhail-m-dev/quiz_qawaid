import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTenantBranding } from '../lib/useTenantBranding.js';
import { TENANT_HOST } from '../lib/tenantHost.js';
import { INSTITUTES } from '../config/institutes.js';

const hexToRgb = (hex) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// Portée « feuille » : surfaces publiques (vitrine, examen, révision, espace élève).
// Palette par institut (config/institutes.js), surchargée par tenants.accent_color si la RPC le renvoie.
// Logos en coins sur les pages intérieures ; l'accueil porte son propre logo central.
export default function PublicLayout() {
  const branding = useTenantBranding();
  const { pathname } = useLocation();
  const inst = INSTITUTES[TENANT_HOST];
  const rgb = hexToRgb(branding?.accent_color);
  const style = rgb ? { '--c-accent': rgb, '--c-accent-light': rgb, '--c-primary': rgb } : undefined;
  const logo = branding?.logo_url || inst?.logo;
  return (
    <div className={`sheet flex flex-col ${inst?.theme || ''}`} style={style}>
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
    </div>
  );
}
