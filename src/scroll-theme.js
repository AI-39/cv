const THRESHOLDS = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9];

export function initScrollTheme() {
  const sections = [...document.querySelectorAll('.section[data-theme]')];
  const bgLayers = [...document.querySelectorAll('.bg-img[data-bg]')];
  const navLinks = [...document.querySelectorAll('.nav-link[data-target]')];
  const bar = document.getElementById('progression');

  if (!sections.length) return () => {};

  const ratios = new Map();
  let current = null;
  let raf = null;

  function setTheme(theme) {
    if (!theme || theme === current) return;
    current = theme;
    document.documentElement.dataset.theme = theme;

    bgLayers.forEach((layer) => {
      layer.classList.toggle('active', layer.dataset.bg === theme);
    });

    navLinks.forEach((link) => {
      const active = link.dataset.target === theme;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateProgress() {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  }

  function pickTheme() {
    const vh = window.innerHeight || 1;
    const y = window.scrollY || 0;
    const docH = document.documentElement.scrollHeight;

    if (y <= 8) return sections[0].dataset.theme;
    if (y + vh >= docH - 4) return sections[sections.length - 1].dataset.theme;

    const focus = vh * 0.42;
    let best = current || sections[0].dataset.theme;
    let bestScore = -1;

    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      const vis = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      if (vis <= 0) continue;

      const share = vis / vh;
      const obs = ratios.get(sec) ?? vis / Math.max(r.height, 1);
      const hit = r.top <= focus && r.bottom >= focus ? 0.2 : 0;
      const score = share * 0.65 + obs * 0.25 + hit;

      if (score > bestScore) {
        bestScore = score;
        best = sec.dataset.theme;
      }
    }

    return best;
  }

  function sync() {
    raf = null;
    updateProgress();
    setTheme(pickTheme());
  }

  function schedule() {
    if (raf === null) raf = requestAnimationFrame(sync);
  }

  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
            schedule();
          },
          { threshold: THRESHOLDS }
        )
      : null;

  if (observer) sections.forEach((sec) => observer.observe(sec));

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  sync();

  return () => {
    observer?.disconnect();
    if (raf !== null) cancelAnimationFrame(raf);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('hashchange', schedule);
  };
}
