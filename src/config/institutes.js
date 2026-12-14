// Identité visuelle par institut (clé = host). Le logo local sert de repli tant que
// tenants.logo_url n'est pas renseigné en base. Thème = classe CSS `.theme-*` (App.css).
export const INSTITUTES = {
  'examen.drmiloud.com': {
    theme: 'theme-miloud',
    professor: 'Dr Miloud Lamri',
    logo: '/miloud-logo.png',
    ratio: '4 / 5',
  },
  'qawaid.abouabdelwahab.com': {
    theme: 'theme-abou',
    professor: 'Dr Abdelrahman Abou Abdelwahab',
    logo: '/logo.png',
    ratio: '1 / 1.1',
  },
};
