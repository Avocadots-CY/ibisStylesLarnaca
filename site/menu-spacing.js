(() => {
  const menu = document.getElementById('site-menu');
  const mobile = matchMedia('(max-width: 850px)');
  let frame;
  function distribute() {
    if (!mobile.matches || !menu.classList.contains('open')) return;
    const grid = menu.querySelector('.menu-grid');
    const bottom = () => Math.max(...[...grid.children].map(node => node.getBoundingClientRect().bottom));
    menu.style.setProperty('--menu-spread', '0px');
    if (menu.scrollHeight > menu.clientHeight + 1) return;
    const start = bottom();
    const available = grid.getBoundingClientRect().bottom - start - 2;
    if (available <= 0) return;
    menu.style.setProperty('--menu-spread', '1px');
    const perPixel = bottom() - start;
    const spread = perPixel > 0 ? Math.max(0, available / perPixel) : 0;
    menu.style.setProperty('--menu-spread', spread.toFixed(3) + 'px');
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(distribute);
  }
  new MutationObserver(schedule).observe(menu, {attributes: true, attributeFilter: ['aria-hidden'], childList: true});
  window.addEventListener('resize', schedule);
  window.visualViewport?.addEventListener('resize', schedule);
  document.fonts?.ready.then(schedule);
  schedule();
})();
