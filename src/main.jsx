import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'

// Echte Adressen statt Hash-Adressen: alte Links wie /#/dienstleistungen werden auf /dienstleistungen umgeleitet,
// damit Google jede Unterseite einzeln sieht.
const legacyHash = window.location.hash;
if (legacyHash.startsWith('#/')) {
  let target = legacyHash.slice(1);
  const query = target.includes('?') ? target.slice(target.indexOf('?')) : '';
  if (target.split('?')[0].toLowerCase() === '/home') target = '/' + query;
  if (!target.includes('?') && window.location.search) target += window.location.search;
  window.history.replaceState(window.history.state, '', target);
}

// Der statische Firmen-Datensatz aus index.html ist für Crawler ohne JavaScript; ab hier setzt die SEO-Komponente pro Seite den richtigen.
document.getElementById('mf-ld')?.remove();

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
