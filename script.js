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
  const pichu = document.querySelector('.pichu-button');
  const playStatus = document.querySelector('.play-status');
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.portrait');
  let orbitStage;
  let orbitAnimation;
  function stopPhotoRun() {
    const restoreFocus = orbitStage?.contains(document.activeElement);
    orbitAnimation?.cancel();
    orbitAnimation = undefined;
    orbitStage?.remove();
    orbitStage = undefined;
    pichu.style.visibility = '';
    playStatus.textContent = '';
    if (restoreFocus) pichu.focus({ preventScroll: true });
  }
  pichu.addEventListener('click', () => {
    stopPhotoRun();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      playStatus.textContent = 'Pichu is keeping watch beside your photo!';
      return;
    }
    const photo = portrait.getBoundingClientRect();
    const container = hero.getBoundingClientRect();
    const x = photo.left - container.left;
    const y = photo.top - container.top;
    const w = photo.width;
    const h = photo.height;
    const r = Math.min(parseFloat(getComputedStyle(portrait).borderTopLeftRadius) || 0, w / 2, h / 2);
    // The path is the photo's actual rounded border, not its bounding rectangle.
    const path = `M ${x+r} ${y} H ${x+w-r} A ${r} ${r} 0 0 1 ${x+w} ${y+r} V ${y+h-r} A ${r} ${r} 0 0 1 ${x+w-r} ${y+h} H ${x+r} A ${r} ${r} 0 0 1 ${x} ${y+h-r} V ${y+r} A ${r} ${r} 0 0 1 ${x+r} ${y} Z`;
    orbitStage = document.createElement('div');
    orbitStage.className = 'photo-run is-playing';
    const runner = pichu.cloneNode(true);
    runner.className = 'pichu-button photo-runner';
    runner.setAttribute('aria-label', 'Stop Pichu running around the photo');
    runner.title = 'Click to bring Pichu back';
    runner.style.offsetPath = `path('${path}')`;
    runner.addEventListener('click', stopPhotoRun);
    orbitStage.append(runner);
    hero.append(orbitStage);
    pichu.style.visibility = 'hidden';
    playStatus.textContent = 'Pichu is running around the border of my photo!';
    const perimeter = 2 * (w+h-4*r) + 2 * Math.PI*r;
    orbitAnimation = runner.animate([{offsetDistance:'0%'},{offsetDistance:'100%'}], {
      duration: Math.max(6500, perimeter * 11), easing: 'linear', iterations: 1
    });
    orbitAnimation.onfinish = stopPhotoRun;
  });
  window.addEventListener('resize', stopPhotoRun);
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
