(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const links = [...document.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  const setActive = id => links.forEach(link => {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  function updateNavigation() {
    header.classList.toggle('scrolled', window.scrollY > 70);
    const current = sections.filter(section => section.getBoundingClientRect().top <= 150).at(-1);
    setActive(current?.id);
  }
  let scheduled = false;
  window.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { updateNavigation(); scheduled = false; });
  }, { passive: true });
  updateNavigation();
  // Retain links to the previously separate project and international sections.
  const aliases = { projects: 'research', international: 'research' };
  function followLegacyHash() {
    const id = location.hash.slice(1);
    if (aliases[id]) {
      history.replaceState(null, '', '#' + aliases[id]);
      document.getElementById(aliases[id]).scrollIntoView();
    }
  }
  followLegacyHash();
  window.addEventListener('hashchange', followLegacyHash);
  let printState;
  window.addEventListener('beforeprint', () => {
    printState = [...document.querySelectorAll('details')].map(item => [item, item.open]);
    printState.forEach(([item]) => { item.open = true; });
  });
  window.addEventListener('afterprint', () => {
    printState?.forEach(([item, open]) => { item.open = open; });
    printState = undefined;
  });
})();
