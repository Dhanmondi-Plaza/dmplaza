const explorer = document.querySelector('.place-stage');
const views = explorer.querySelector('.place-views');
const controls = [...explorer.querySelectorAll('.place-choices a')];
const panels = [...views.children];
let railMotion;
function moveSelection(previousIndex, index) {
  railMotion?.cancel();
  if (previousIndex < 0 || !motion.matches) return;
  const active = controls[index];
  const distance = controls[previousIndex].offsetLeft - active.offsetLeft;
  const marker = active.querySelector('.selection-mark');
  railMotion = marker.animate([
    {transform:`translateX(${distance}px)`},
    {transform:'translateX(0)'}
  ], {duration:440, easing:'cubic-bezier(.2,.75,.25,1)'});
}
for (const link of controls) {
  const marker = document.createElement('span');
  marker.className = 'selection-mark';
  marker.setAttribute('aria-hidden','true');
  link.append(marker);
}
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const tallViewport = matchMedia('(min-height: 611px)');
let current = -1;
let reveal;
let departure;
let copyTransitions = [];
let underlay;

function finishReveal() {
  copyTransitions.forEach(animation => animation.cancel());
  copyTransitions = [];
  departure?.cancel();
  departure = undefined;
  reveal?.cancel();
  reveal = undefined;
  if (underlay) {
    underlay.classList.remove('underlay');
    underlay.hidden = true;
    underlay = undefined;
  }
}

function loadSceneImage(panel) {
  const template = panel?.querySelector('.concept-frame template');
  if (!template) return;
  const image = template.content.querySelector('img');
  image.loading = 'eager';
  const description = image.alt;
  template.replaceWith(template.content);
  const translate = () => { image.alt = window.siteT?.(description) ?? description; };
  translate();
  document.addEventListener('site-language-change', translate);
}
function show(index, animate = true) {
  if (index === current || index < 0 || index >= panels.length) return;
  loadSceneImage(panels[index]);
  finishReveal();
  const previous = panels[current];
  panels.forEach((panel, i) => {
    panel.hidden = i !== index;
    panel.inert = i !== index;
    if (i === index) controls[i].setAttribute('aria-current', 'true');
    else controls[i].removeAttribute('aria-current');
  });
  if (previous && animate && motion.matches) {
    underlay = previous;
    previous.hidden = false;
    previous.classList.add('underlay');
    const direction = Math.sign(index - current);
    const timing = {duration:780, easing:'cubic-bezier(.4,0,.25,1)', fill:'both'};
    // Hand off the typography before the photographs finish crossing.
    const copySelector = '.place-intro, .concept-copy, figcaption';
    for (const element of previous.querySelectorAll(copySelector)) {
      copyTransitions.push(element.animate([{opacity:1}, {opacity:0, offset:.32}, {opacity:0}], timing));
    }
    for (const element of panels[index].querySelectorAll(copySelector)) {
      copyTransitions.push(element.animate([{opacity:0}, {opacity:0, offset:.40}, {opacity:1}], timing));
    }
    departure = previous.animate([
      {transform:'translateX(0)', opacity:1},
      {transform:`translateX(${-3 * direction}%)`, opacity:0}
    ], timing);
    reveal = panels[index].animate([
      {transform:`translateX(${5 * direction}%)`, opacity:0},
      {transform:'translateX(0)', opacity:1}
    ], timing);
    reveal.onfinish = finishReveal;
  }
  moveSelection(current, index);
  current = index;

}

// Rotate only the visible brand gallery. Never move the document or its history.
const toggle = explorer.querySelector('.rotation');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const mobileRail = matchMedia('(max-width: 900px)');
let playing = !reduced.matches;
let visible = false;
let timer;
let started;
let remaining = 8000;
let timedPanel;
let hovering = false;
function schedule() {
  if (timer) {
    clearTimeout(timer);
    remaining = Math.max(0,remaining - (performance.now() - started));
    timer = undefined;
  }
  if (timedPanel !== current) {
    remaining = 8000;
    timedPanel = current;
  }
  toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  toggle.title = toggle.getAttribute('aria-label');
  toggle.textContent = playing ? 'Ⅱ' : '▶';
  const running = playing && !hovering && visible && !document.hidden;
  explorer.classList.toggle('running', running);
  if (!running) return;
  if (!navigator.connection?.saveData && !reduced.matches) {
    const panel = panels[current];
    const stills = {
      'desi-dragon':'/street-to-cellar/wok.webp',
      'natures-bazaar':'/bio/natures-bazaar/hero.webp',
      'pearl-and-leaf':'/bio/pearl-and-leaf/hero.webp',
      'meridian-hill':'/bio/meridian-hill/hero.webp'
    };
    const src = stills[panel.dataset.brand];
    const frame = panel.querySelector('.concept-frame');
    if (src && !frame.querySelector('.second-shot')) {
      const shot = new Image();
      shot.alt = '';
      shot.className = 'second-shot';
      shot.decoding = 'async';
      shot.fetchPriority = 'low';
      shot.src = src;
      frame.append(shot);
    }
  }
  started = performance.now();
  timer = setTimeout(() => {
    show((current + 1) % panels.length);
    schedule();
  }, remaining);
}
function pause() {
  playing = false;
  schedule();
}
if ('IntersectionObserver' in window) {
  // Put the control first in the tab sequence without moving the logo rail.
  controls[0].before(toggle);
  toggle.hidden = false;
  new IntersectionObserver(([entry]) => {
    // Landscape phones can show the full logo rail with less than half a panel visible.
    visible = entry.intersectionRatio >= .3;
    schedule();
  }, {threshold:[0,.3]}).observe(views);
  toggle.addEventListener('click', () => {
    playing = !playing;
    // Explicit Play overrides the current hover until the next pointer entry.
    hovering = false;
    schedule();
  });
  views.addEventListener('click', () => {
    if (mobileRail.matches) pause();
  });
  explorer.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) pause();
  });
  // Hover is temporary. It must never undo a selection or explicit pause.
  explorer.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    schedule();
  });
  explorer.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    schedule();
  });
  reduced.addEventListener('change', pause);
  document.addEventListener('visibilitychange', schedule);
}

// Keep the browser in control during a gesture. Settle only a gesture
// that began at one of the opening scenes, never a link or form focus.
if (!('onscrollend' in document)) {
  document.documentElement.classList.add('native-scenes');
} else {
  const scenes = [document.querySelector('.plaza-opening'), explorer, document.querySelector('#floor-directory')];
  const header = document.querySelector('.site-nav');
  let settledY = scrollY;
  let gesture = false;
  window.addEventListener('wheel', e => {
    gesture = !e.ctrlKey && Math.abs(e.deltaY) > Math.abs(e.deltaX);
  }, {passive:true});
  window.addEventListener('touchstart', e => { gesture = e.touches.length === 1; }, {passive:true});
  window.addEventListener('keydown', e => {
    gesture = !e.defaultPrevented && ['PageDown','PageUp','ArrowUp','ArrowDown'].includes(e.key) &&
      !e.target.closest('a,button,select,input,textarea,[contenteditable]');
  });
  document.addEventListener('click', () => { gesture = false; }, true);
  document.addEventListener('scrollend', () => {
    const delta = scrollY - settledY;
    settledY = scrollY;
    const shouldSettle = gesture && motion.matches && tallViewport.matches;
    gesture = false;
    if (!shouldSettle || Math.abs(delta) < 32) return;
    const offsets = scenes.map((scene,i) => scene.getBoundingClientRect().top - (i ? header.offsetHeight : 0));
    const index = offsets.findIndex(offset => Math.abs(offset + delta) < 16);
    if (index < 0 || offsets[2] < -16) return;
    const direction = Math.sign(delta);
    let target = index + direction;
    if (!scenes[target]) return;
    // A long flick can skip a scene. Don't pull visitors back past it.
    const farther = target + direction;
    if (Math.abs(offsets[farther]) < Math.abs(offsets[target])) target = farther;
    if (Math.abs(offsets[target]) > innerHeight || Math.abs(offsets[target]) < 2) return;
    scenes[target].scrollIntoView({block:'start',behavior:'smooth'});
  });
}

function choose(index, focusPanel = false, updateHistory = true) {
  if (index < 0 || index >= panels.length) return;
  playing = false;
  if (focusPanel) explorer.scrollIntoView({block:'start'});
  show(index);
  schedule();
  if (updateHistory && location.hash !== controls[index].hash) history.pushState(null,'',controls[index].hash);
  if (focusPanel) panels[index].focus({preventScroll:true});
}
function restore() {
  const i = controls.findIndex(a=>a.hash===location.hash);
  if (i>=0) {
    playing = false;
    show(i,false);
    schedule();
    explorer.scrollIntoView({block:'start',behavior:'instant'});
  }
  else if (!location.hash) {show(0,false); schedule();}
}

show(0,false);
views.classList.add('is-interactive');
restore();
motion.addEventListener('change',finishReveal);
// One panel per horizontal trackpad gesture. Vertical scrolling stays native.
let horizontal = 0, lastWheel = -Infinity, switched = false;
views.addEventListener('wheel', event => {
  if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  if (event.cancelable) event.preventDefault();
  if (event.timeStamp - lastWheel > 180) {
    horizontal = 0;
    switched = false;
  }
  lastWheel = event.timeStamp;
  if (switched) return;
  horizontal += event.deltaX * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? views.clientWidth : 1);
  if (Math.abs(horizontal) >= 42) {
    switched = true;
    choose(current + Math.sign(horizontal));
  }
}, {passive:false});
window.addEventListener('hashchange',restore);
document.querySelectorAll('.place-choices a, #floor-directory a').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const index=controls.findIndex(a=>a.hash===link.hash);
    if(index<0)return;
    event.preventDefault();
    choose(index,Boolean(link.closest('#floor-directory')));
  });
});
explorer.querySelector('.place-choices').addEventListener('keydown',event=>{
  if(event.target === toggle) return;
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();
  const index = event.key==='Home'?0:event.key==='End'?panels.length-1:Math.max(0,Math.min(panels.length-1,current+(event.key==='ArrowRight'?1:-1)));
  choose(index);controls[index].focus({preventScroll:true});
});
let start;
let dragged;
function resetDrag() {
  if (dragged) dragged.style.removeProperty('translate');
  dragged = null;
  start = null;
}
views.addEventListener('touchstart', event => {
  resetDrag();
  if (event.touches.length === 1) start = event.touches[0];
}, {passive:true});
views.addEventListener('touchmove', event => {
  if (!start || event.touches.length !== 1) return resetDrag();
  const dx = event.touches[0].clientX - start.clientX;
  const dy = event.touches[0].clientY - start.clientY;
  if (Math.abs(dy) > 16 && Math.abs(dy) > Math.abs(dx)) return resetDrag();
  if (!motion.matches || Math.abs(dx) < 10 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
  dragged = panels[current];
  dragged.style.translate = Math.max(-16, Math.min(16, dx * .14)) + 'px 0';
}, {passive:true});
views.addEventListener('touchcancel', resetDrag, {passive:true});
views.addEventListener('touchend', event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX, dy = end.clientY - start.clientY;
  const lastOffset = dragged?.style.translate;
  const oldPanel = panels[current];
  resetDrag();
  if (Math.abs(dx) > 42 && Math.abs(dx) > 1.5 * Math.abs(dy)) choose(current - Math.sign(dx));
  if (lastOffset && motion.matches) oldPanel.animate([{translate:lastOffset},{translate:'0px 0px'}],{duration:160,easing:'ease-out'});
}, {passive:true});


if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        entry.target.animate([{opacity:.68,transform:'translateY(14px)'},{opacity:1,transform:'none'}],
          {duration:520,easing:'cubic-bezier(.16,.74,.25,1)'});
      }
    }
  }, {threshold:.15,rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('main section h2, #floor-directory dl > div').forEach(el => observer.observe(el));
}
