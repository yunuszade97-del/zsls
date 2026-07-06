/**
 * After the Fall — main.js
 * Vanilla JS behavior: language toggle, smooth-scroll nav, dossier
 * expand/collapse, intercept decryption, footer "join" state.
 * No build step, no dependencies.
 */
(function () {
  'use strict';

  var DEFAULT_LANG = 'en';
  var root = document.documentElement;

  // ---- i18n -----------------------------------------------------------
  // Every bilingual element carries data-i18n="en" or data-i18n="ru".
  // We toggle inline display rather than a CSS attribute selector so it
  // works correctly regardless of the element's natural display type
  // (block, inline, flex, list-item, etc).
  function applyLang(lang) {
    root.dataset.lang = lang;
    root.setAttribute('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.style.display = el.dataset.i18n === lang ? '' : 'none';
    });
    var langBtn = document.querySelector('[data-lang-btn]');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'RU' : 'EN';
  }

  function currentLang() {
    return root.dataset.lang || DEFAULT_LANG;
  }

  var langBtn = document.querySelector('[data-lang-btn]');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(currentLang() === 'en' ? 'ru' : 'en');
    });
  }

  // ---- Smooth-scroll nav ------------------------------------------------
  var NAV_OFFSET = 56; // fixed nav height

  document.querySelectorAll('[data-scroll-to]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.getElementById(el.dataset.scrollTo);
      if (!target) return;
      var top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
    // Keyboard support for the brand block (role="button")
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
    }
  });

  // ---- Dossier cards: click to expand field notes -----------------------
  document.querySelectorAll('.dossier-card').forEach(function (card) {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.addEventListener('click', function () {
      card.classList.toggle('is-open');
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
  });

  // ---- Intercepts: one-way decrypt ---------------------------------------
  document.querySelectorAll('.intercept__decrypt-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var intercept = btn.closest('.intercept');
      if (intercept) intercept.classList.add('is-decrypted');
    });
  });

  // ---- Footer: join the watch --------------------------------------------
  var joinBtn = document.querySelector('.footer__join-btn');
  if (joinBtn) {
    joinBtn.addEventListener('click', function () {
      joinBtn.closest('.footer').classList.add('is-joined');
    });
  }

  // ---- Init ---------------------------------------------------------------
  applyLang(DEFAULT_LANG);
})();
