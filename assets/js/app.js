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
      panneaux();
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
   * Panneaux dépliables
   * ---------------------------------------------------------------- */

  /**
   * Un <details> natif s'ouvre et se ferme d'un coup : la fermeture, surtout,
   * est sèche. On reprend la main sur le clic pour animer la hauteur du
   * corps, en laissant l'élément ouvert pendant toute la fermeture — sans
   * quoi le contenu disparaîtrait avant que l'animation ne commence.
   *
   * Le balisage reste un <details> : sans JavaScript, et pour les moteurs de
   * recherche, tout le contenu est là et s'ouvre normalement.
   */
  var DUREE_PANNEAU = 300;
  var COURBE = 'cubic-bezier(0.22, 0.68, 0.24, 1)';

  function sobre() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** Anime le corps du panneau vers l'état demandé. */
  function animerPanneau(details, versOuvert) {
    var corps = details.querySelector('.detail__corps');
    if (!corps || !corps.animate) {
      details.open = versOuvert;
      return;
    }

    // Attention : le navigateur laisse ce bloc mesurable même panneau fermé.
    // Sa hauteur courante ne dit donc pas d'où partir — seul l'état logique
    // le dit. On ne lit la hauteur réelle que pour reprendre une animation
    // interrompue par un second clic.
    var depart;
    if (details.__anim) {
      depart = corps.getBoundingClientRect().height;
      details.__anim.cancel();
    }

    // L'élément reste ouvert pendant toute l'animation, fermeture comprise :
    // sinon le contenu disparaîtrait avant le premier pas. L'état visé est
    // noté à part, car `open` ne le reflète plus pendant une fermeture.
    details.open = true;
    details.__cible = versOuvert;

    var pleine = corps.scrollHeight;
    if (depart === undefined) depart = versOuvert ? 0 : pleine;
    var cible = versOuvert ? pleine : 0;

    var anim = corps.animate(
      [
        { height: depart + 'px', opacity: versOuvert ? 0.4 : 1 },
        { height: cible + 'px', opacity: versOuvert ? 1 : 0.4 },
      ],
      { duration: DUREE_PANNEAU, easing: COURBE }
    );

    details.__anim = anim;
    anim.onfinish = function () {
      details.__anim = null;
      details.open = versOuvert;
      details.__cible = versOuvert;
    };
    anim.oncancel = function () {
      details.__anim = null;
    };
  }

  /** Recâble les panneaux : appelé au démarrage et après un changement de langue. */
  function panneaux() {
    $$('.detail').forEach(function (details) {
      var tete = details.querySelector('.detail__tete');
      if (!tete || tete.__cable) return;
      tete.__cable = true;

      tete.addEventListener('click', function (e) {
        if (sobre() || !details.querySelector('.detail__corps')) return;
        e.preventDefault();
        var etat = details.__cible !== undefined ? details.__cible : details.open;
        animerPanneau(details, !etat);
      });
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
    panneaux();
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
