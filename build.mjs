#!/usr/bin/env node
/**
 * PAPER LIX LOX — générateur du catalogue.
 *
 *   node build.mjs
 *
 * Produit, à partir de data/site.mjs et data/products.mjs :
 *   - index.html             le catalogue, contenu français pré-rendu
 *   - assets/i18n/*.json     les trois langues, pour la bascule côté client
 *   - sitemap.xml            l'URL canonique et sa date de mise à jour
 *
 * Le contenu français est écrit directement dans le HTML : la page est donc
 * lisible et indexable sans JavaScript, et le premier affichage n'attend
 * aucune requête. Les deux autres langues sont chargées à la demande.
 *
 * Le build échoue — volontairement — si une langue a une clé de moins que
 * les autres ou si un marqueur {clé} n'a pas trouvé sa valeur : mieux vaut
 * un build rouge qu'un catalogue avec un trou au milieu d'une fiche.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { LANGS, DEFAULT_LANG, site, ui } from './data/site.mjs';
import { products } from './data/products.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const errors = [];

/* ------------------------------------------------------------------ *
 * Formatage
 * ------------------------------------------------------------------ */

/** Espace insécable fine : le séparateur de milliers en typographie suisse. */
const MILLE = ' ';

/** 9.9 → « 9,90 ». Toujours deux décimales : c'est un prix. */
const money = (n) => n.toFixed(2).replace('.', ',');

/** 15000 → « 15 000 ». Sous mille, rien à séparer. */
const integer = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, MILLE);

/** Une clé de `facts` est un montant si elle porte un prix. */
const isMoneyKey = (k) => /^price/.test(k) || /Amount$/.test(k);

/** Les valeurs de `facts`, prêtes à l'insertion. */
function renderFacts(facts) {
  const out = {};
  for (const [k, v] of Object.entries(facts)) {
    out[k] = typeof v === 'number' ? (isMoneyKey(k) ? money(v) : integer(v)) : String(v);
  }
  return out;
}

/** Remplace les {marqueurs} ; un marqueur inconnu fait échouer le build. */
function fill(str, values, where) {
  return String(str).replace(/\{(\w+)\}/g, (m, key) => {
    if (!(key in values)) {
      errors.push(`Marqueur inconnu ${m} dans ${where}`);
      return m;
    }
    return values[key];
  });
}

/** Applique `fill` à une chaîne, un tableau ou un objet, récursivement. */
function fillDeep(node, values, where) {
  if (typeof node === 'string') return fill(node, values, where);
  if (Array.isArray(node)) return node.map((n, i) => fillDeep(n, values, `${where}[${i}]`));
  if (node && typeof node === 'object') {
    return Object.fromEntries(
      Object.entries(node).map(([k, v]) => [k, fillDeep(v, values, `${where}.${k}`)])
    );
  }
  return node;
}

/** Choisit la variante linguistique d'une valeur de spec. */
const pick = (v, lang) => (v && typeof v === 'object' ? v[lang] : v);

/** Une valeur de spec purement numérique s'affiche en monospace. */
const looksNumeric = (s) => /^[\d .,×x+\s—–-]+$/.test(s) && /\d/.test(s);

/* ------------------------------------------------------------------ *
 * Contrôles de cohérence
 * ------------------------------------------------------------------ */

function sameShape(a, b, path, labelA, labelB) {
  const ka = Object.keys(a).sort();
  const kb = Object.keys(b).sort();
  for (const k of ka) if (!kb.includes(k)) errors.push(`${path}.${k} existe en ${labelA} mais pas en ${labelB}`);
  for (const k of kb) if (!ka.includes(k)) errors.push(`${path}.${k} existe en ${labelB} mais pas en ${labelA}`);
  for (const k of ka) {
    if (!kb.includes(k)) continue;
    const va = a[k], vb = b[k];
    if (Array.isArray(va) !== Array.isArray(vb)) {
      errors.push(`${path}.${k} n'a pas la même forme en ${labelA} et en ${labelB}`);
    } else if (Array.isArray(va)) {
      if (va.length !== vb.length) {
        errors.push(`${path}.${k} : ${va.length} entrées en ${labelA}, ${vb.length} en ${labelB}`);
      }
    } else if (va && vb && typeof va === 'object' && typeof vb === 'object') {
      sameShape(va, vb, `${path}.${k}`, labelA, labelB);
    }
  }
}

function checkParity() {
  for (const lang of LANGS.slice(1)) {
    sameShape(ui[DEFAULT_LANG], ui[lang], `ui`, DEFAULT_LANG, lang);
  }
  for (const p of products) {
    for (const lang of LANGS) {
      if (!p.i18n[lang]) { errors.push(`${p.ref} : langue ${lang} absente`); continue; }
      if (lang === DEFAULT_LANG) continue;
      sameShape(p.i18n[DEFAULT_LANG], p.i18n[lang], `${p.ref}.i18n`, DEFAULT_LANG, lang);
    }
  }
}

/* ------------------------------------------------------------------ *
 * Modèle de rendu : une langue → un objet complet
 * ------------------------------------------------------------------ */

function buildLang(lang) {
  const t = ui[lang];

  const items = products.map((p, i) => {
    const f = renderFacts(p.facts);
    const src = p.i18n[lang];
    const where = `${p.ref}/${lang}`;
    const c = fillDeep(src, f, where);

    const specs = p.specs.map((s) => {
      const value = fill(pick(s.v, lang), f, `${where}.specs.${s.k}`);
      return { label: t.specLabels[s.k] ?? errLabel(s.k, lang), value, num: looksNumeric(value) };
    });

    const pack = p.pack.map((s) => {
      const value = fill(pick(s.v, lang), f, `${where}.pack.${s.k}`);
      return { label: t.specLabels[s.k] ?? errLabel(s.k, lang), value, num: looksNumeric(value) };
    });

    const [whole, cents] = money(p.facts.price).split(',');

    return {
      id: p.id,
      ref: p.ref,
      index: String(i + 1).padStart(2, '0'),
      alt: i % 2 === 1,
      image: p.image,
      imageAlt: c.imageAlt,
      name: c.name,
      tagline: c.tagline,
      brandLabel: c.brandLabel,
      brandValue: c.brandValue,
      price: { whole, cents, currency: site.currency, ht: t.htShort, unit: c.priceUnit },
      priceNotes: c.priceNotes,
      moq: c.moq,
      highlights: c.highlights,
      description: c.description,
      advantages: c.advantages,
      sectors: c.sectors,
      certifications: c.certifications,
      notCommunicated: c.notCommunicated,
      note: c.note ?? null,
      specs,
      pack,
    };
  });

  return { lang, ui: t, site, products: items, year: new Date().getFullYear() };
}

function errLabel(k, lang) {
  errors.push(`Libellé de spec manquant : specLabels.${k} en ${lang}`);
  return k;
}

/* ------------------------------------------------------------------ *
 * Rendu HTML
 * ------------------------------------------------------------------ */

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const li = (items, cls = '') =>
  items.map((x) => `<li${cls ? ` class="${cls}"` : ''}>${esc(x)}</li>`).join('');

const dlRows = (rows) =>
  rows
    .map(
      (r) =>
        `<div><dt>${esc(r.label)}</dt><dd${r.num ? ' class="num"' : ''}>${esc(r.value)}</dd></div>`
    )
    .join('');

function renderProduct(p, t, first) {
  const eager = first
    ? ' fetchpriority="high" decoding="async"'
    : ' loading="lazy" decoding="async"';

  return `
<article class="produit${p.alt ? ' produit--alt' : ''}${p.alt ? ' produit--inverse' : ''} js-paraitre" id="produit-${p.id}" aria-labelledby="nom-${p.id}">
  <div class="produit__haut">

    <figure class="produit__visuel">
      <p class="produit__code num">${esc(p.ref)}</p>
      <img src="${esc(p.image.src)}" alt="${esc(p.imageAlt)}"
           width="${p.image.width}" height="${p.image.height}"${eager}>
    </figure>

    <div class="produit__ident">
      <p class="produit__sur">
        <span class="produit__num">${esc(p.index)}</span>
        <span class="produit__gamme">${esc(p.brandLabel)} · ${esc(p.brandValue)}</span>
      </p>

      <h3 class="produit__nom" id="nom-${p.id}">${esc(p.name)}</h3>
      <p class="produit__tagline">${esc(p.tagline)}</p>

      <ul class="reperes">${li(p.highlights, 'repere')}</ul>

      <div class="tarif">
        <p class="prix">
          <span class="prix__v">${esc(p.price.whole)}<span class="prix__sep">,</span><span class="prix__c">${esc(p.price.cents)}</span></span>
          <span class="prix__d">${esc(p.price.currency)}</span>
          <span class="prix__ht">${esc(p.price.ht)}</span>
          <span class="prix__unite">${esc(p.price.unit)}</span>
        </p>
        <ul class="prix__notes">${li(p.priceNotes)}</ul>
        <p class="moq">
          <span class="moq__l">${esc(t.moqLabel)}</span>
          <span class="moq__v">${esc(p.moq)}</span>
        </p>
        <p class="tva">${esc(t.vatNotice)}</p>
      </div>
    </div>
  </div>

  <div class="produit__corps">
    <div class="texte">${p.description.map((x) => `<p>${esc(x)}</p>`).join('')}</div>

    <div class="atouts">
      <h4 class="bloc__t">${esc(t.advantages)}</h4>
      <ul>${li(p.advantages)}</ul>
    </div>
  </div>

  ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}

  <div class="details">
    <details class="detail">
      <summary class="detail__tete">${esc(t.techTitle)}</summary>
      <div class="detail__corps"><dl class="fiche">${dlRows(p.specs)}</dl></div>
    </details>

    <details class="detail">
      <summary class="detail__tete">${esc(t.packTitle)}</summary>
      <div class="detail__corps"><dl class="fiche">${dlRows(p.pack)}</dl></div>
    </details>

    <details class="detail">
      <summary class="detail__tete">${esc(t.sectorsTitle)}</summary>
      <div class="detail__corps"><ul class="liste-fine liste-fine--2">${li(p.sectors)}</ul></div>
    </details>

    <details class="detail">
      <summary class="detail__tete">${esc(t.certTitle)}</summary>
      <div class="detail__corps">
        <ul class="liste-fine">${li(p.certifications)}</ul>
        <div class="absent">
          <p class="absent__t">${esc(t.notCommunicated)}</p>
          <ul class="liste-fine">${li(p.notCommunicated)}</ul>
        </div>
      </div>
    </details>
  </div>
</article>`;
}

function renderPage(model) {
  const { ui: t, products: items, year } = model;
  const canonical = site.baseUrl;
  const ogImage = canonical + 'assets/images/social-preview.jpg';

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: site.company,
        url: canonical,
        logo: canonical + 'assets/images/aflixlox-logo.webp',
        telephone: site.phone,
        email: site.email,
        areaServed: { '@type': 'Country', name: 'Schweiz / Suisse / Svizzera' },
      },
      {
        '@type': 'ItemList',
        name: site.catalogue,
        numberOfItems: items.length,
        itemListElement: items.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: p.name,
            sku: p.ref,
            description: p.tagline,
            image: canonical + p.image.src,
          },
        })),
      },
    ],
  };

  return `<!doctype html>
<html lang="${t.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.metaTitle)}</title>
<meta name="description" content="${esc(t.metaDescription)}">
<meta name="theme-color" content="#171514">
<link rel="canonical" href="${canonical}">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.catalogue)}">
<meta property="og:title" content="${esc(t.ogTitle)}">
<meta property="og:description" content="${esc(t.metaDescription)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="${t.locale.replace('-', '_')}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.catalogue)} — ${esc(t.heroKicker)}">
<meta name="twitter:card" content="summary_large_image">

<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/images/aflixlox-icone.png" sizes="512x512">
<link rel="apple-touch-icon" href="assets/images/aflixlox-icone.png">

<link rel="preload" href="assets/fonts/jost-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/cormorant-garamond-600-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/styles.css">

<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
<a class="saut" href="#produits">${esc(t.skip)}</a>

<header class="entete">
  <div class="wrap entete__haut">
    <a class="entete__marque" href="#haut" aria-label="${esc(site.company)} — ${esc(site.catalogue)}">
      <img class="entete__logo" src="assets/images/aflixlox-logo.webp"
           alt="${esc(site.company)}" width="420" height="91" fetchpriority="high">
      <span class="entete__nom" data-i18n="catalogueNom">${esc(site.catalogue)}</span>
    </a>

    <div class="langues" role="group" aria-label="${esc(t.langLabel)}" data-langues>
      ${LANGS.map(
        (l) =>
          `<button type="button" class="langue" data-lang="${l}" lang="${ui[l].htmlLang}"
             aria-pressed="${l === model.lang}" title="${esc(ui[l].langName)}">${l.toUpperCase()}</button>`
      ).join('\n      ')}
    </div>
  </div>
</header>

<main id="haut">

  <section class="ouverture" aria-labelledby="t-ouverture">
    <div class="wrap ouverture__grille">
      <div>
        <p class="kicker kicker--orange" data-i18n="heroKicker">${esc(t.heroKicker)}</p>
        <h1 class="ouverture__titre" id="t-ouverture" data-i18n-lines="heroTitle">${t.heroTitle
          .split('\n')
          .map((l) => `<span>${esc(l)}</span>`)
          .join('')}</h1>
      </div>
      <div>
        <p class="ouverture__lede" data-i18n="heroLede">${esc(t.heroLede)}</p>
        <p class="ouverture__meta">
          <span data-i18n="heroMetaPrices">${esc(t.heroMetaPrices)}</span>
          <span class="ouverture__sep" aria-hidden="true"></span>
          <span data-i18n="heroMetaCountry">${esc(t.heroMetaCountry)}</span>
          <span class="ouverture__sep" aria-hidden="true"></span>
          <span data-i18n="heroMetaB2b">${esc(t.heroMetaB2b)}</span>
        </p>
      </div>
    </div>
  </section>

  <section class="livraison" aria-labelledby="t-livraison">
    <div class="wrap livraison__corps">
      <svg class="livraison__icone" viewBox="0 0 32 32" fill="none" aria-hidden="true"
           stroke="currentColor" stroke-width="1.5" stroke-linecap="square">
        <path d="M2 8h16v13H2zM18 12h6l4 4v5h-10z"/>
        <circle cx="9" cy="24" r="2.5"/>
        <circle cx="23" cy="24" r="2.5"/>
        <path d="M2 21h4.5M11.5 21h9M25.5 21H28"/>
      </svg>
      <div>
        <h2 class="livraison__t" id="t-livraison" data-i18n="deliveryTitle">${esc(t.deliveryTitle)}</h2>
        <p class="livraison__d" data-i18n="deliveryNote">${esc(t.deliveryNote)}</p>
      </div>
    </div>
  </section>

  <section class="section" id="produits" aria-labelledby="t-produits">
    <div class="wrap">
      <header class="tete">
        <p class="tete__num" data-i18n="productsNum">${esc(t.productsNum)}</p>
        <h2 class="tete__titre" id="t-produits" data-i18n="productsTitle">${esc(t.productsTitle)}</h2>
        <p class="tete__intro" data-i18n="productsIntro">${esc(t.productsIntro)}</p>
      </header>

      <div class="produits" data-produits>${items
        .map((p, i) => renderProduct(p, t, i === 0))
        .join('\n')}</div>
    </div>
  </section>

  <section class="section contact" id="contact" aria-labelledby="t-contact">
    <div class="wrap contact__grille">
      <div>
        <p class="tete__num" data-i18n="contactNum">${esc(t.contactNum)}</p>
        <h2 class="tete__titre" id="t-contact" data-i18n="contactTitle">${esc(t.contactTitle)}</h2>
        <p class="contact__intro" data-i18n="contactIntro">${esc(t.contactIntro)}</p>
      </div>

      <div class="contact__cartes">
        <a class="carte-contact" href="${site.phoneHref}">
          <span class="carte-contact__l" data-i18n="contactPhone">${esc(t.contactPhone)}</span>
          <span class="carte-contact__v">${esc(site.phone)}</span>
        </a>
        <a class="carte-contact" href="${site.emailHref}">
          <span class="carte-contact__l" data-i18n="contactEmail">${esc(t.contactEmail)}</span>
          <span class="carte-contact__v">${esc(site.email)}</span>
        </a>
        <div class="contact__conditions">
          <span class="carte-contact__l" data-i18n="contactHoursLabel">${esc(t.contactHoursLabel)}</span>
          <p data-i18n="contactHours">${esc(t.contactHours)}</p>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="pied">
  <div class="wrap">
    <div class="pied__grille">
      <div class="pied__marque">
        <img src="assets/images/aflixlox-logo-blanc.webp" alt="${esc(site.company)}"
             width="420" height="91" loading="lazy" decoding="async">
        <p class="pied__nom">${esc(site.catalogue)}</p>
        <p class="pied__d" data-i18n="footerCompanyLine">${esc(t.footerCompanyLine)}</p>
      </div>

      <div class="pied__col">
        <h2 data-i18n="footerContact">${esc(t.footerContact)}</h2>
        <p><a href="${site.phoneHref}">${esc(site.phone)}</a></p>
        <p><a href="${site.emailHref}">${esc(site.email)}</a></p>
      </div>

      <div class="pied__col">
        <h2 data-i18n="footerTerms">${esc(t.footerTerms)}</h2>
        <p data-i18n="vatNotice">${esc(t.vatNotice)}</p>
        <p data-i18n="deliveryTitle">${esc(t.deliveryTitle)}</p>
      </div>
    </div>

    <div class="pied__bas">
      <span>© <span data-annee>${year}</span> ${esc(site.company)}. <span data-i18n="footerRights">${esc(t.footerRights)}</span></span>
      <span class="pied__credit" data-i18n="footerPhotoCredit">${esc(t.footerPhotoCredit)}</span>
    </div>
  </div>
</footer>

<button type="button" class="haut-page" data-haut hidden aria-label="${esc(t.backToTop)}">
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor"
       stroke-width="1.5" aria-hidden="true"><path d="M7 12V2M2.5 6.5 7 2l4.5 4.5"/></svg>
</button>

<script src="assets/js/app.js" defer></script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ *
 * Écriture
 * ------------------------------------------------------------------ */

checkParity();

const models = Object.fromEntries(LANGS.map((l) => [l, buildLang(l)]));

if (errors.length) {
  console.error('\nBuild interrompu — incohérences dans les données :\n');
  for (const e of [...new Set(errors)]) console.error('  · ' + e);
  console.error('');
  process.exit(1);
}

mkdirSync(join(ROOT, 'assets/i18n'), { recursive: true });

/**
 * Le paquet de langue embarque le HTML des fiches déjà rendu par ce même
 * build. Le script client n'a donc aucune logique de mise en page à
 * dupliquer : il substitue un bloc et recâble les libellés.
 */
for (const lang of LANGS) {
  const m = models[lang];
  const bundle = {
    lang,
    htmlLang: m.ui.htmlLang,
    locale: m.ui.locale,
    ui: m.ui,
    heroTitleLines: m.ui.heroTitle.split('\n'),
    productsHtml: m.products.map((p, i) => renderProduct(p, m.ui, i === 0)).join('\n'),
  };
  const json = JSON.stringify(bundle);
  writeFileSync(join(ROOT, `assets/i18n/${lang}.json`), json);
  console.log(`  assets/i18n/${lang}.json`.padEnd(32), (json.length / 1024).toFixed(1) + ' Ko');
}

const html = renderPage(models[DEFAULT_LANG]);
writeFileSync(join(ROOT, 'index.html'), html);
console.log('  index.html'.padEnd(32), (html.length / 1024).toFixed(1) + ' Ko');

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.baseUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
);
console.log('  sitemap.xml'.padEnd(32), today);

console.log(`\n  ${products.length} produits · ${LANGS.length} langues · catalogue généré.\n`);
