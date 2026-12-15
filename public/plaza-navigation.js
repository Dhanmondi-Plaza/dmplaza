(() => {
  const root = document.documentElement;
  let cleanup;
  function reset() {
    clearTimeout(cleanup);
    root.classList.remove('plaza-pending');
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || link.target || link.hasAttribute('download') ||
        link.origin !== location.origin || link.pathname === location.pathname) return;
    reset();
    root.classList.add('plaza-pending');
    cleanup=setTimeout(reset,8000);
  });
  window.addEventListener('pageshow',reset);
})();
