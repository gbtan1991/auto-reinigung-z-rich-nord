import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Sitemap und robots.txt werden beim Build erzeugt, damit Google alle Unterseiten findet (18.12.2026).
const SITE = 'https://www.autoreinigung-zuerich-nord.ch';
const SITEMAP_PFADE = ['/', '/dienstleistungen', '/standorte', '/ueber-uns', '/kontakt', '/faq', '/bewertungen', '/sommer-aktion', '/impressum', '/datenschutz', '/jobs',
  ...['aussenreinigung', 'autoaufbereitung', 'cabrio-dach-versiegeln', 'felgen-politur', 'felgenwaesche', 'geruchsentfernung-desinfektion', 'handwasche', 'innenreinigung', 'keramikversiegelung', 'leasingrueckgabe', 'lederpflege', 'mfk-vorbereitung', 'motor-chassis-reinigung-mfk', 'motorraumreinigung', 'politur', 'sitze-schamponieren', 'versiegelung'].map((s) => '/dienstleistungen/' + s),
  ...['zuerich', 'oerlikon', 'seebach', 'schwamendingen', 'opfikon', 'glattbrugg', 'wallisellen', 'duebendorf', 'dietlikon'].map((s) => '/standorte/' + s)];
function sitemapPlugin() {
  return {
    name: 'sitemap-und-robots',
    generateBundle() {
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        SITEMAP_PFADE.map((p) => '  <url><loc>' + SITE + p + '</loc><lastmod>2026-12-18</lastmod><changefreq>monthly</changefreq></url>').join('\n') + '\n</urlset>\n';
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: "# Autoreinigung Zürich-Nord\n\n> Professionelle Autoreinigung und Autoaufbereitung von Hand in Zürich-Schwamendingen: Innenreinigung, Aussenreinigung, Lackpolitur, Leasingrückgabe und MFK-Vorbereitung.\n\n- Adresse: Heerenwiesen 18, 8051 Zürich\n- Telefon: +41 44 511 94 90\n- E-Mail: info@autoreinigung-zuerich-nord.ch\n- Öffnungszeiten: Mo–Fr 08.00–12.00 und 13.30–18.00 Uhr, Sa 09.00–14.00 Uhr\n- Einzugsgebiet: Zürich, Oerlikon, Schwamendingen, Seebach, Opfikon, Glattbrugg, Wallisellen, Dübendorf, Dietlikon\n- Online buchen: https://book.calenso.com/autoreinigung\n\n## Preise (ab)\n- Innenreinigung CHF 99.–\n- Aussenreinigung CHF 99.–\n- Lackpolitur CHF 419.–\n\n## Seiten\n- [Dienstleistungen](https://www.autoreinigung-zuerich-nord.ch/dienstleistungen)\n- [Standorte](https://www.autoreinigung-zuerich-nord.ch/standorte)\n- [Häufige Fragen](https://www.autoreinigung-zuerich-nord.ch/faq)\n- [Bewertungen](https://www.autoreinigung-zuerich-nord.ch/bewertungen)\n- [Kontakt](https://www.autoreinigung-zuerich-nord.ch/kontakt)\n" });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nCrawl-delay: 10\n\nSitemap: ' + SITE + '/sitemap.xml\n' });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',          // <--- ADD THIS LINE HERE
  logLevel: 'error', // Suppress warnings, only show errors
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      // can be removed if the code has been updated to use the new SDK imports from @base44/sdk
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true
    }),
    react(),
    sitemapPlugin(),
  ]
});