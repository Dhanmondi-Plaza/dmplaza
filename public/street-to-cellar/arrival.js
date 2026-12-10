(() => {
  const story = document.querySelector('.arrival');
  const stage = story.querySelector('.arrival-stage');
  const cellar = story.querySelector('.arrival-cellar');
  const stop = story.querySelector('.arrival-waypoint');
  const links = story.querySelectorAll('[data-stop]');
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 580px)');
  const clamp = n => Math.max(0, Math.min(1, n));
  let frame = 0;

  function draw() {
    frame = 0;
    const bounds = story.getBoundingClientRect();
    document.documentElement.classList.toggle('arrival-over-image', bounds.bottom > 70 && bounds.top <= 0);
    const active = story.classList.contains('arrival-live');
    const progress = clamp(-bounds.top / Math.max(1, bounds.height - stage.clientHeight));
    if (active) {
      const t = clamp((progress - .05) / .82);
      const ease = t * t * (3 - 2 * t);
      story.style.setProperty('--edge-left', (110 - ease * 118).toFixed(2) + '%');
      story.style.setProperty('--edge-right', (105 - ease * 126).toFixed(2) + '%');
      story.style.setProperty('--street-scale', (1 + .13 * ease).toFixed(4));
      story.style.setProperty('--cellar-scale', (1.07 - .07 * ease).toFixed(4));
      story.style.setProperty('--street-rise', (-24 * ease).toFixed(1) + 'px');
      story.style.setProperty('--progress', progress.toFixed(3));
    }
    const inCellar = active ? progress >= .5 : cellar.getBoundingClientRect().top < innerHeight / 2;
    links.forEach(link => {
      if (link.dataset.stop === (inCellar ? 'cellar' : 'street')) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function configure() {
    const active = motion.matches && CSS.supports('position', 'sticky') && CSS.supports('overflow-x', 'clip');
    story.classList.toggle('arrival-live', active);
    cellar.removeAttribute('id');
    stop.removeAttribute('id');
    (active ? stop : cellar).id = 'cellar';
    draw();
  }

  configure();
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  motion.addEventListener('change', configure);
})();
