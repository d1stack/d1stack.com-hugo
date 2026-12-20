(function () {
  'use strict';

  // Language switcher: remember an explicit choice so the root router stops guessing.
  var key = document.documentElement.dataset.langKey;
  var langLinks = document.querySelectorAll('[data-lang]');
  for (var i = 0; i < langLinks.length; i++) {
    langLinks[i].addEventListener('click', function () {
      if (!key) return;
      try { localStorage.setItem(key, this.dataset.lang); } catch (e) {}
    });
  }

  // Off-canvas rail on small screens.
  var rail = document.querySelector('.rail');
  var scrim = document.querySelector('.scrim');
  var hamburgers = document.querySelectorAll('.hamburger');
  var openBtn = document.querySelector('.topbar .hamburger');
  if (!rail) return;

  var mq = window.matchMedia('(max-width: 1100px)');

  function setMenu(open) {
    rail.classList.toggle('is-open', open);
    if (scrim) scrim.classList.toggle('is-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  for (var h = 0; h < hamburgers.length; h++) {
    hamburgers[h].addEventListener('click', function () {
      setMenu(!rail.classList.contains('is-open'));
    });
  }

  if (scrim) scrim.addEventListener('click', function () { setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && rail.classList.contains('is-open')) setMenu(false);
  });

  var onChange = function () { if (!mq.matches) setMenu(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
