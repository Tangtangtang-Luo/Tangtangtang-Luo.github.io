(() => {
  const root = document.documentElement;
  const language = document.getElementById('language');
  const theme = document.getElementById('theme');
  const reel = document.getElementById('project-reel');
  const stripControls = document.querySelector('.strip-controls');
  const prev = document.getElementById('strip-prev');
  const next = document.getElementById('strip-next');

  function preference(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  function setLanguage(value) {
    const zh = value === 'zh';
    root.lang = zh ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
      element.textContent = element.dataset[zh ? 'zh' : 'en'];
    });
    language.textContent = zh ? 'EN' : '中文';
    language.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    prev.setAttribute('aria-label', zh ? '上一个项目' : 'Previous project');
    next.setAttribute('aria-label', zh ? '下一个项目' : 'Next project');
    savePreference('sl-reference-language', zh ? 'zh' : 'en');
  }
  function setTheme(value) {
    const dark = value === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.firstChild.textContent = dark ? '☾' : '☼';
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    savePreference('sl-reference-theme', dark ? 'dark' : 'light');
  }
  function updateReel() {
    const maxScroll = reel.scrollWidth - reel.clientWidth;
    stripControls.hidden = maxScroll <= 2;
    prev.disabled = reel.scrollLeft <= 2;
    next.disabled = reel.scrollLeft >= maxScroll - 2;
  }
  function moveReel(direction) {
    const cardWidth = reel.querySelector('.film-card').getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(reel).gap);
    reel.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
  }
  setLanguage(preference('sl-reference-language', 'en'));
  setTheme(preference('sl-reference-theme', 'light'));
  language.addEventListener('click', () => setLanguage(root.lang === 'en' ? 'zh' : 'en'));
  theme.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  prev.addEventListener('click', () => moveReel(-1));
  next.addEventListener('click', () => moveReel(1));
  reel.addEventListener('scroll', updateReel, { passive: true });
  window.addEventListener('resize', updateReel, { passive: true });
  updateReel();

  const sections = [...document.querySelectorAll('main > section')];
  const navigation = [...document.querySelectorAll('.profile nav a')];
  function updateNavigation() {
    let current = sections[0].id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 100) current = section.id;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1).id;
    for (const link of navigation) {
      if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  updateNavigation();
})();
