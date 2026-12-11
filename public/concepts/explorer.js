const explorer = document.querySelector('.place-explorer');
const views = explorer.querySelector('.place-views');
const controls = [...explorer.querySelectorAll('.place-choices a')];
const panels = [...views.children];
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 611px)');
let current = -1;
let reveal;
let departure;
let underlay;
let frame;

function finishReveal() {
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
    const edge = index > current ? 'polygon(100% 0,100% 0,100% 100%,110% 100%)' : 'polygon(0 0,-10% 0,0 100%,0 100%)';
    const timing = {duration:650, easing:'ease-in-out', fill:'both'};
    departure = previous.animate([{opacity:1}, {opacity:0, offset:0.65}, {opacity:0}], timing);
    reveal = panels[index].animate([
      {clipPath:edge, opacity:0},
      {clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)', opacity:0.22, offset:0.55},
      {clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)', opacity:1}
    ], timing);
    reveal.onfinish = finishReveal;
  }
  current = index;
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
views.addEventListener('touchstart',event=>{start=event.touches.length===1?event.touches[0]:null;},{passive:true});
views.addEventListener('touchcancel',()=>{start=null;});
views.addEventListener('touchend',event=>{
  if(!start)return;
  const end=event.changedTouches[0], dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  start=null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5)choose(current+Math.sign(-dx));
},{passive:true});
