/* Сайт Алексея Яковеля: меню на телефоне и переключатель языка RU/EN. */
(function () {
  'use strict';

  /* Меню на телефоне: кнопка открывает список разделов, выбор раздела или Esc – закрывают */
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    var isRu = document.documentElement.lang === 'ru';
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? (isRu ? 'Закрыть меню' : 'Close menu') : (isRu ? 'Открыть меню' : 'Open menu'));
    }
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); } });
    document.addEventListener('click', function (e) { if (nav.classList.contains('is-open') && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
  }

  /* Переключатель языка RU/EN: текст берём из атрибута data-en */
  var langBtn = document.getElementById('lang-btn');
  if (!langBtn) return;
  var translatable = Array.prototype.slice.call(document.querySelectorAll('[data-en]'));
  translatable.forEach(function (el) { el.setAttribute('data-ru', el.textContent); });
  var current = 'ru';
  function applyLang(lang) {
    current = lang;
    document.documentElement.lang = lang;
    translatable.forEach(function (el) {
      el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ru');
    });
    langBtn.textContent = lang === 'en' ? 'RU' : 'EN';
    var isRu = lang === 'ru';
    document.title = isRu
      ? 'Алексей Яковель – композитор, аранжировщик, звукорежиссёр'
      : 'Alexey Yakovlev – composer, arranger, sound engineer';
    if (btn) {
      btn.setAttribute('aria-label', nav.classList.contains('is-open')
        ? (isRu ? 'Закрыть меню' : 'Close menu')
        : (isRu ? 'Открыть меню' : 'Open menu'));
    }
  }
  langBtn.addEventListener('click', function () { applyLang(current === 'ru' ? 'en' : 'ru'); });
})();
