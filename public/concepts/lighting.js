// The lighting uses the original Hillside poster's coordinates.
(() => {
const frame = document.querySelector('.frontage');
if (!frame) return;
let windows='',lights='';
const rows=[
[[382,529,459,544,636,647,2],[491,550,560,563,656,663,2],[592,570,771,603,670,697,5]],
[[381,669,459,681,789,795,2],[491,684,560,694,799,804,2],[592,698,772,724,809,825,5]],
[[379,822,456,828,946,949,2],[490,832,560,838,951,954,2],[593,840,774,857,954,963,5]]];
for(const [r,row] of rows.entries())for(const [c,[x,y,X,Y,b,B,n]] of row.entries()){
 for(let i=0;i<n;i++){
 const a=x+(X-x)*i/n+2,z=x+(X-x)*(i+1)/n-2;
 const top=u=>y+(Y-y)*(u-x)/(X-x),bot=u=>b+(B-b)*(u-x)/(X-x);
 const m=(a+z)/2,t=top(m)+14;
 const strength=[.78,.58,.95,.31,.75,.94,.5][(r*5+c*2+i)%7];
 windows+='<g opacity="'+strength+'"><path fill="url(#lit)" d="M'+a+' '+top(a)+'L'+z+' '+top(z)+'V'+bot(z)+'L'+a+' '+bot(a)+'Z"/><ellipse cx="'+m+'" cy="'+t+'" rx="3" ry="1.4" fill="#fff6d0"/></g>';
 lights+='<circle fill="url(#light)" cx="'+m+'" cy="'+t+'" r="26" opacity="'+strength+'"/>';
 }
}
const scene=`<svg class="facade" viewBox="0 0 1086 1448" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
<linearGradient id="lit" x2="0" y2="1"><stop stop-color="#ffb448" stop-opacity=".86"/><stop offset=".25" stop-color="#ffae44" stop-opacity=".65"/><stop offset=".27" stop-color="#ffac40" stop-opacity=".08"/><stop offset=".31" stop-color="#ff974a" stop-opacity=".45"/><stop offset=".72" stop-color="#ffb846" stop-opacity=".24"/><stop offset=".76" stop-color="#ff9a43" stop-opacity=".02"/><stop offset="1" stop-color="#f77c32" stop-opacity=".3"/></linearGradient>
<radialGradient id="light"><stop stop-color="#fffbdc"/><stop offset=".16" stop-color="#ffcf73" stop-opacity=".48"/><stop offset=".48" stop-color="#ff9632" stop-opacity=".14"/><stop offset="1" stop-color="#ff8d32" stop-opacity="0"/></radialGradient>
<linearGradient id="violet" x2="0" y2="1"><stop stop-color="#362677" stop-opacity=".52"/><stop offset=".58" stop-color="#f58a78" stop-opacity=".42"/><stop offset="1" stop-color="#ffaa47" stop-opacity=".95"/></linearGradient>
<linearGradient id="blue" x2="0" y2="1"><stop stop-color="#05122f" stop-opacity=".89"/><stop offset=".66" stop-color="#0d2350" stop-opacity=".65"/><stop offset="1" stop-color="#594471" stop-opacity=".48"/></linearGradient>
<path id="sky" d="M0 420H1086V951L805 932 797 534 351 434 341 455 321 452 290 519 290 573 271 605 254 602 232 653 229 756 0 733Z"/>
</defs>

<use class="dusk" href="#sky" fill="url(#violet)"/>
<use class="night" href="#sky" fill="url(#blue)"/>
<g class="glow" style="mix-blend-mode:screen">
${windows}${lights}
<path d="M351 438L795 536" stroke="#ffb863" opacity=".7" stroke-width="2"/>
<path d="M359 1038h40v103h-40zm60 3h23v99h-23zm168-13h44v105h-44zm76-1h84v100h-84z" fill="url(#lit)" opacity=".85"/>
<path d="M18 1004L308 1015M820 1012L1060 1023" stroke="#ffc875" stroke-width="3"/>
${[[945,661,49],[386,1001,25],[452,1002,21],[782,1012,26],[912,1021,18],[229,1023,18]].map(([x,y,r])=>'<circle fill="url(#light)" cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('')}
<ellipse cx="550" cy="1156" rx="263" ry="16" fill="url(#light)" opacity=".38"/>
</g></svg>`;


const toggle = document.querySelector('.light-toggle');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const phases = ['day','dusk','night'];
let paused = reduced.matches;
let visible = false;
let phase = 0;
// One clock drives both the three-part divider and the lighting.
const bars = [...document.querySelectorAll('.light-progress span')];
let progress;
function schedule() {
  toggle.hidden = reduced.matches;
  toggle.textContent = paused ? '▶' : 'Ⅱ';
  toggle.setAttribute('aria-label',paused ? 'Play lighting animation' : 'Pause lighting animation');
  if (paused || document.hidden || !visible) {
    progress?.pause();
    return;
  }
  if (!frame.querySelector('svg')) frame.insertAdjacentHTML('beforeend', scene);
  if (progress) {
    progress.play();
    return;
  }
  frame.dataset.time = phases[phase];
  progress = bars[phase].animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
    {duration:10000,fill:'forwards',easing:'linear'});
  progress.onfinish = () => {
    progress.cancel();
    progress = null;
    bars[phase].classList.add('complete');
    phase = (phase + 1) % phases.length;
    if (phase === 0) bars.forEach(bar => bar.classList.remove('complete'));
    schedule();
  };
}
toggle.addEventListener('click', () => { paused = !paused; schedule(); });
reduced.addEventListener('change', () => { paused = reduced.matches; schedule(); });
document.addEventListener('visibilitychange', schedule);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(frame.closest('.building-panel'));
})();
