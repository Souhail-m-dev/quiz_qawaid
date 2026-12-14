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

// Portée des tokens de design (.sheet + palette de l'institut) pour TOUTE l'application :
// public, examen, espace élève, admin. Palette par host (config/institutes.js),
// surchargée par tenants.accent_color si la RPC le renvoie.
export default function ThemeShell() {
  const branding = useTenantBranding();
  const { pathname } = useLocation();
  const rgb = hexToRgb(branding?.accent_color);
  const style = rgb ? { '--c-accent': rgb, '--c-accent-light': rgb, '--c-primary': rgb } : undefined;
  return (
    <div className={`sheet flex flex-col ${INSTITUTES[TENANT_HOST]?.theme || ''}`} style={style}>
      <Outlet />
      {/^\/(admin|invite)/.test(pathname) && (
        <footer className="py-8 text-center text-sm text-muted">Plateforme d’examens Al-Qawā’id</footer>
      )}
    </div>
  );
}
