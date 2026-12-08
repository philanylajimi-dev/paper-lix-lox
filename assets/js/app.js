/**
 * PAPER LIX LOX — comportement du catalogue.
 *
 * Le catalogue est servi en français, contenu compris : sans JavaScript, la
 * page reste entièrement lisible. Ce script n'ajoute que quatre choses —
 * la bascule de langue, l'apparition des fiches, le retour en haut et
 * l'année du copyright.
 *
 * Les paquets de langue (assets/i18n/*.json) contiennent le HTML des fiches
 * déjà rendu par build.mjs : il n'y a donc pas une deuxième mise en page à
 * maintenir ici. Le français n'est jamais téléchargé — il est déjà dans la
 * page.
 */
(function () {
  'use strict';

  var CLE = 'plx-langue';
  var DEFAUT = 'fr';
  var langues = ['fr', 'de', 'it'];
  var cache = {};
  var courante = document.documentElement.lang || DEFAUT;

  /* ---------------------------------------------------------------- *
   * Petits utilitaires
   * ---------------------------------------------------------------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function lire(cle) {
    try { return window.localStorage.getItem(cle); } catch (e) { return null; }
  }
  function ecrire(cle, val) {
    try { window.localStorage.setItem(cle, val); } catch (e) { /* navigation privée */ }
  }

  /* ---------------------------------------------------------------- *
   * Bascule de langue
   * ---------------------------------------------------------------- */

  /** Applique un paquet de langue à la page déjà en place. */
  function appliquer(paquet) {
    var t = paquet.ui;

    document.documentElement.lang = paquet.htmlLang;
    document.title = t.metaTitle;

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.metaDescription);

    var ogT = $('meta[property="og:title"]');
    if (ogT) ogT.setAttribute('content', t.ogTitle);
    var ogD = $('meta[property="og:description"]');
    if (ogD) ogD.setAttribute('content', t.metaDescription);
    var ogL = $('meta[property="og:locale"]');
    if (ogL) ogL.setAttribute('content', String(t.locale).replace('-', '_'));

    // Libellés simples.
    $$('[data-i18n]').forEach(function (el) {
      var cle = el.getAttribute('data-i18n');
      if (typeof t[cle] === 'string') el.textContent = t[cle];
    });

    // Le titre d'ouverture porte sa coupure de ligne : une ligne, un span.
    var titre = $('[data-i18n-lines="heroTitle"]');
    if (titre) {
      titre.innerHTML = '';
      paquet.heroTitleLines.forEach(function (ligne) {
        var s = document.createElement('span');
        s.textContent = ligne;
        titre.appendChild(s);
      });
    }

    // Les attributs d'accessibilité changent de langue eux aussi.
    var saut = $('.saut');
    if (saut) saut.textContent = t.skip;
    var groupe = $('[data-langues]');
    if (groupe) groupe.setAttribute('aria-label', t.langLabel);
    var haut = $('[data-haut]');
    if (haut) haut.setAttribute('aria-label', t.backToTop);

    // Les fiches produits, rendues par le build.
    var conteneur = $('[data-produits]');
    if (conteneur) {
      conteneur.innerHTML = paquet.productsHtml;
      observerFiches();
    }

    $$('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === paquet.lang));
    });

    courante = paquet.lang;
    ecrire(CLE, paquet.lang);
  }

  /** Charge un paquet de langue, une seule fois par session. */
  function charger(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch('assets/i18n/' + lang + '.json', { credentials: 'omit' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (p) {
        cache[lang] = p;
        return p;
      });
  }

  function basculer(lang) {
    if (lang === courante || langues.indexOf(lang) === -1) return;

    var main = $('main');
    if (main) document.body.classList.add('en-bascule');

    charger(lang)
      .then(function (p) {
        appliquer(p);
        document.body.classList.remove('en-bascule');
      })
      .catch(function () {
        // Un paquet indisponible ne doit pas laisser la page à moitié grisée.
        document.body.classList.remove('en-bascule');
        $$('[data-lang]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === courante));
        });
      });
  }

  /* ---------------------------------------------------------------- *
   * Apparition des fiches
   * ---------------------------------------------------------------- */

  var observateur = null;

  function observerFiches() {
    var fiches = $$('.js-paraitre');

    if (!('IntersectionObserver' in window)) {
      fiches.forEach(function (f) { f.classList.add('est-la'); });
      return;
    }

    if (!observateur) {
      observateur = new IntersectionObserver(
        function (entrees) {
          entrees.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('est-la');
            observateur.unobserve(e.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
      );
    }

    fiches.forEach(function (f) {
      // Ce qui est déjà à l'écran ne doit pas attendre un défilement.
      var r = f.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) f.classList.add('est-la');
      else observateur.observe(f);
    });
  }

  /* ---------------------------------------------------------------- *
   * Retour en haut
   * ---------------------------------------------------------------- */

  function retourEnHaut() {
    var bouton = $('[data-haut]');
    if (!bouton) return;

    var visible = false;
    function majuster() {
      var doit = window.scrollY > window.innerHeight * 1.2;
      if (doit === visible) return;
      visible = doit;
      bouton.hidden = !doit;
    }

    bouton.addEventListener('click', function () {
      var doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: doux ? 'smooth' : 'auto' });
      var premier = $('.entete__marque');
      if (premier) premier.focus({ preventScroll: true });
    });

    window.addEventListener('scroll', majuster, { passive: true });
    majuster();
  }

  /* ---------------------------------------------------------------- *
   * Hauteur réelle de l'en-tête collant
   * ---------------------------------------------------------------- */

  function mesurerBarre() {
    var entete = $('.entete');
    if (!entete) return;
    var h = entete.getBoundingClientRect().height;
    if (h) document.documentElement.style.setProperty('--barre', h + 'px');
  }

  /* ---------------------------------------------------------------- *
   * Démarrage
   * ---------------------------------------------------------------- */

  function demarrer() {
    // Année du copyright : calculée, jamais écrite en dur.
    $$('[data-annee]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    $$('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        basculer(b.getAttribute('data-lang'));
      });
    });

    observerFiches();
    retourEnHaut();
    mesurerBarre();

    var redim;
    window.addEventListener('resize', function () {
      clearTimeout(redim);
      redim = setTimeout(mesurerBarre, 150);
    });

    // Langue mémorisée d'une visite à l'autre. Le français étant déjà dans
    // la page, il n'y a rien à charger quand c'est lui qui est retenu.
    var memo = lire(CLE);
    if (memo && memo !== courante && langues.indexOf(memo) !== -1) basculer(memo);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
