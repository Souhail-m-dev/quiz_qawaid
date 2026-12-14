import React from 'react';
import { Outlet } from 'react-router-dom';
import { useTenantBranding } from '../lib/useTenantBranding.js';

const hexToRgb = (hex) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// Portée « feuille de QCM » : surfaces publiques (vitrine, examen, révision, espace élève).
// L'encre de l'institut vient de tenants.accent_color (hex) quand la RPC le renvoie; sinon marine.
export default function PublicLayout() {
  const branding = useTenantBranding();
  const rgb = hexToRgb(branding?.accent_color);
  const style = rgb ? { '--c-accent': rgb, '--c-accent-light': rgb, '--c-primary': rgb } : undefined;
  return (
    <div className="sheet flex flex-col" style={style}>
      <main className="flex-1">
        {branding?.logo_url && (
          <>
            <img src={branding.logo_url} alt="" className="sheet-corner sheet-corner-l" />
            <img src={branding.logo_url} alt="" className="sheet-corner sheet-corner-r" aria-hidden />
          </>
        )}
        <Outlet />
      </main>
      <footer className="py-8 text-center text-sm text-muted">Plateforme d’examens Al-Qawā’id</footer>
    </div>
  );
}
