const explorer = document.querySelector('.place-explorer');
const views = explorer.querySelector('.place-views');
const controls = [...explorer.querySelectorAll('.place-choices a')];
const panels = [...views.children];
function showPlace(id) {
  const selected = panels.find(panel => panel.id === id);
  if (!selected) return false;
  for (const panel of panels) panel.hidden = panel !== selected;
  for (const link of controls) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  return true;
}
function restorePlace() {
  if (!showPlace(location.hash.slice(1))) showPlace('building-view');
}
restorePlace();
views.classList.add('is-interactive');
document.querySelectorAll('.place-choices a, #floor-directory a').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!showPlace(link.hash.slice(1))) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    if (link.closest('#floor-directory')) {
      const panel = document.getElementById(link.hash.slice(1));
      panel.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    }
  });
});
window.addEventListener('hashchange', restorePlace);
window.addEventListener('popstate', restorePlace);
