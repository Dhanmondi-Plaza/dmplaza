const explorer = document.querySelector('.place-explorer');
const views = explorer.querySelector('.place-views');
const controls = [...explorer.querySelectorAll('.place-choices a')];
const panels = [...views.children];
const sceneLabel = document.createElement('span');
sceneLabel.className = 'scene-label';
sceneLabel.setAttribute('aria-hidden','true');
controls[0].before(sceneLabel);
function labelScene(index) {
  const place = controls[index].querySelector('img').alt;
  const floor = panels[index].querySelector('.concept-floor')?.textContent;
  sceneLabel.textContent = floor ? place + ' · ' + floor : place;
}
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
document.addEventListener('site-language-change', () => labelScene(Math.max(0,current)));
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 611px)');
let current = -1;
let reveal;
let departure;
let copyTransitions = [];
let underlay;
let frame;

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
    const enteringCellar = current === 0 && index === 1;
    const timing = {duration:enteringCellar ? 1020 : 780, easing:'cubic-bezier(.4,0,.25,1)', fill:'both'};
    if (enteringCellar) {
      copyTransitions.push(previous.querySelector('img').animate([
        {transform:'scale(1)'},
        {transform:'scale(1.075)'}
      ], timing));
    }
    // Hand off the typography before the photographs finish crossing.
    const copySelector = '.place-intro, .concept-copy, figcaption';
    for (const element of previous.querySelectorAll(copySelector)) {
      copyTransitions.push(element.animate([{opacity:1}, {opacity:0, offset:.32}, {opacity:0}], timing));
    }
    for (const element of panels[index].querySelectorAll(copySelector)) {
      copyTransitions.push(element.animate([{opacity:0}, {opacity:0, offset:.40}, {opacity:1}], timing));
    }
    departure = previous.animate(enteringCellar ? [
      {opacity:1}, {opacity:.94,offset:.38}, {opacity:0}
    ] : [
      {transform:'translateX(0)', opacity:1},
      {transform:`translateX(${-3 * direction}%)`, opacity:0}
    ], timing);
    reveal = panels[index].animate(enteringCellar ? [
      {transform:'translateY(2%)',opacity:0},
      {transform:'translateY(1%)',opacity:.16,offset:.26},
      {transform:'translateY(0)',opacity:1}
    ] : [
      {transform:`translateX(${5 * direction}%)`, opacity:0},
      {transform:'translateX(0)', opacity:1}
    ], timing);
    reveal.onfinish = finishReveal;
  }
  moveSelection(current, index);
  current = index;
  labelScene(index);
}

function travel() {
  return explorer.offsetHeight - explorer.querySelector('.place-stage').offsetHeight;
}
function choose(index, focusPanel = false, updateHistory = true) {
  if (index < 0 || index >= panels.length) return;
  if (explorer.classList.contains('scrolling')) {
    const top = scrollY + explorer.getBoundingClientRect().top;
    window.scrollTo({top:top + travel()*index/(panels.length-1),behavior:'instant'});
  } else if (focusPanel) views.scrollIntoView({block:'start'});
  show(index);
  if (updateHistory && location.hash !== controls[index].hash) history.pushState(null,'',controls[index].hash);
  if (focusPanel) panels[index].focus({preventScroll:true});
}
function syncScroll() {
  frame = 0;
  if (!explorer.classList.contains('scrolling')) return;
  const delta = -explorer.getBoundingClientRect().top;
  const distance = travel();
  if (distance <= 0) return;
  const index = Math.max(0, Math.min(panels.length - 1, Math.round(delta / distance * (panels.length - 1))));
  show(index);
  if (delta >= 0 && delta <= distance && controls.some(link => link.hash === location.hash) && location.hash !== controls[index].hash) {
    history.replaceState(history.state, '', controls[index].hash);
  }
}
function configure() {
  finishReveal();
  explorer.classList.toggle('scrolling',motion.matches);
}
function restore() {
  const i = controls.findIndex(a=>a.hash===location.hash);
  if (i>=0) choose(i,false,false);
  else if (!location.hash) show(0,false);
}
configure();
show(0,false);
views.classList.add('is-interactive');
restore();
// Warm the first restaurant photograph after the opening artwork has loaded.
if (document.readyState === 'complete') loadSceneImage(panels[1]);
else window.addEventListener('load', () => loadSceneImage(panels[1]), {once:true});
window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(syncScroll);},{passive:true});
motion.addEventListener('change',configure);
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

const directoryTitle = document.querySelector('#floor-directory-title');
document.querySelector('.jump-floors').addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== '#floor-directory') history.pushState(null, '', '#floor-directory');
  document.querySelector('#floor-directory').scrollIntoView({behavior:'instant', block:'start'});
  directoryTitle.setAttribute('tabindex','-1');
  directoryTitle.focus({preventScroll:true});
});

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