(() => {
  'use strict';
  const themeButton = document.querySelector('.theme-toggle');
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
    themeButton.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
  }
  applyTheme('light');
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
  });
  const playground = document.querySelector('.name-playground');
  const pikachu = document.querySelector('.pikachu-button');
  const playStatus = document.querySelector('.play-status');
  let playTimer;
  pikachu.addEventListener('click', () => {
    clearTimeout(playTimer);
    playground.classList.remove('is-playing');
    // Read layout so every click can restart the animation, including rapid taps.
    const name = playground.querySelector('.pokemon-name');
    const lastWord = playground.querySelector('.last-name');
    // Keep the run on the final line when the name wraps on a narrow screen.
    const nameBox = name.getBoundingClientRect();
    const lastBox = lastWord.getBoundingClientRect();
    const start = lastBox.top > nameBox.top + nameBox.height / 3 ? lastBox.left : nameBox.left;
    const distance = Math.max(0, pikachu.getBoundingClientRect().left - start);
    const duration = Math.max(2800, distance * 12);
    playground.style.setProperty('--pikachu-travel', distance + 'px');
    playground.style.setProperty('--run-duration', duration + 'ms');
    void playground.offsetWidth;
    playground.classList.add('is-playing');
    playStatus.textContent = 'Pika pika! Pikachu is playing with Hrithik Mhatre.';
    playTimer = setTimeout(() => {
      playground.classList.remove('is-playing');
      playStatus.textContent = '';
    }, duration + 50);
  });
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
