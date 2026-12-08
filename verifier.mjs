#!/usr/bin/env node
/**
 * PAPER LIX LOX — contrôles avant publication.
 *
 *   node verifier.mjs
 *
 * Lancé en local et par le workflow de déploiement. Il échoue — volontairement
 * — plutôt que de laisser partir en ligne un catalogue qui référence un fichier
 * absent ou un chemin qui ne survivra pas au sous-répertoire de GitHub Pages.
 *
 * Ce que `build.mjs` garantit déjà (parité des trois langues, marqueurs {clé}
 * tous résolus) n'est pas revérifié ici.
 */

import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, posix } from 'node:path';

const ROOT = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
const css = readFileSync(join(ROOT, 'assets/css/styles.css'), 'utf8');

const erreurs = [];
const notes = [];
const ok = (m) => notes.push('  ✓ ' + m);
const ko = (m) => erreurs.push('  ✗ ' + m);

/* ------------------------------------------------------------------ *
 * 1. Aucun chemin absolu
 * ------------------------------------------------------------------ *
 * Le catalogue est servi depuis /paper-lix-lox/, pas depuis la racine du
 * domaine : un seul src="/assets/…" et la page se charge sans style.
 */
const absolus = [...html.matchAll(/(?:src|href)="(\/[^/"][^"]*)"/g)].map((m) => m[1]);
absolus.length ? ko(`chemins absolus dans index.html : ${absolus.join(', ')}`)
               : ok('tous les chemins de index.html sont relatifs');

/* ------------------------------------------------------------------ *
 * 2. Chaque ressource référencée existe, à la casse près
 * ------------------------------------------------------------------ *
 * Le disque local ne distingue pas les majuscules ; le serveur de GitHub,
 * si. Un fichier nommé Logo.webp et appelé logo.webp passe ici et casse
 * en ligne — on compare donc à la liste réelle du dossier.
 */
const surDisque = new Set();
(function parcourir(rel) {
  for (const nom of readdirSync(join(ROOT, rel))) {
    const chemin = rel ? posix.join(rel, nom) : nom;
    if (statSync(join(ROOT, chemin)).isDirectory()) parcourir(chemin);
    else surDisque.add(chemin);
  }
})('assets');

const references = new Set();
for (const m of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) references.add(m[1]);
for (const m of css.matchAll(/url\('\.\.\/([^']+)'\)/g)) references.add('assets/' + m[1]);

let manquants = 0;
for (const ref of references) {
  if (/^(https?:|mailto:|tel:|#)/.test(ref)) continue;
  if (ref.startsWith('assets/')) {
    if (!surDisque.has(ref)) { ko(`ressource absente ou mal orthographiée : ${ref}`); manquants++; }
  } else if (!existsSync(join(ROOT, ref))) {
    ko(`fichier absent : ${ref}`); manquants++;
  }
}
if (!manquants) ok(`les ${references.size} ressources référencées existent toutes`);

/* ------------------------------------------------------------------ *
 * 3. Les trois paquets de langue sont servables et complets
 * ------------------------------------------------------------------ */
const langues = ['fr', 'de', 'it'];
const tailles = [];
for (const l of langues) {
  const f = join(ROOT, `assets/i18n/${l}.json`);
  if (!existsSync(f)) { ko(`paquet de langue absent : assets/i18n/${l}.json`); continue; }
  let p;
  try { p = JSON.parse(readFileSync(f, 'utf8')); }
  catch (e) { ko(`assets/i18n/${l}.json illisible : ${e.message}`); continue; }
  if (p.lang !== l) ko(`assets/i18n/${l}.json annonce la langue « ${p.lang} »`);
  if (!p.productsHtml || !p.ui) ko(`assets/i18n/${l}.json incomplet`);
  const fiches = (p.productsHtml.match(/<article class="produit/g) || []).length;
  if (fiches !== 4) ko(`assets/i18n/${l}.json contient ${fiches} fiches au lieu de 4`);
  tailles.push(JSON.stringify(p).length);
}
if (tailles.length === 3) {
  const ecart = (Math.max(...tailles) - Math.min(...tailles)) / Math.max(...tailles);
  ecart > 0.2 ? ko(`les paquets de langue ont des tailles très inégales (${(ecart * 100).toFixed(0)} %) : une langue est sans doute incomplète`)
              : ok('les trois paquets de langue sont complets et de volume comparable');
}

/* ------------------------------------------------------------------ *
 * 4. Fichiers attendus par GitHub Pages
 * ------------------------------------------------------------------ */
for (const f of ['.nojekyll', 'robots.txt', 'sitemap.xml', 'index.html']) {
  existsSync(join(ROOT, f)) ? ok(`${f} présent`) : ko(`${f} manquant`);
}

/* ------------------------------------------------------------------ *
 * 5. L'adresse canonique correspond bien au dépôt publié
 * ------------------------------------------------------------------ */
const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
const attendue = 'https://philanylajimi-dev.github.io/paper-lix-lox/';
canonical === attendue ? ok(`URL canonique : ${canonical}`)
                       : ko(`URL canonique inattendue : ${canonical} (attendu ${attendue})`);

/* ------------------------------------------------------------------ *
 * 6. Rien du fournisseur ne doit partir en ligne
 * ------------------------------------------------------------------ */
const interdit = /realcarta|real[ _-]carta|paper[ _-]?wall|roll[ _-]?suffy/i;
const aExaminer = ['index.html', 'robots.txt', 'sitemap.xml', 'README.md',
                   ...[...surDisque].filter((f) => /\.(css|js|json)$/.test(f))];
const fuites = aExaminer.filter((f) => existsSync(join(ROOT, f)) && interdit.test(readFileSync(join(ROOT, f), 'utf8')));
fuites.length ? ko(`mention du fournisseur dans : ${fuites.join(', ')}`)
              : ok('aucune mention du fournisseur dans les fichiers publiés');

/* ------------------------------------------------------------------ */

console.log('\nContrôles avant publication\n');
for (const n of notes) console.log(n);
if (erreurs.length) {
  console.error('\nPublication interrompue :\n');
  for (const e of erreurs) console.error(e);
  console.error('');
  process.exit(1);
}
console.log('\n  Tout est en ordre.\n');
