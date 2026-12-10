(() => {
  const mobile = matchMedia('(max-width: 850px)');
  if (!mobile.matches) return;
  history.scrollRestoration = 'manual';
  let ready = false, restoring = false, frame, cleanup;
  function save() {
    if (!ready || restoring) return;
    const sections = [...document.querySelectorAll('main section[id]')];
    const anchor = sections.filter(e => e.getBoundingClientRect().top <= 120).at(-1);
    const position = {x: scrollX, y: scrollY, id: anchor?.id, offset: anchor ? -anchor.getBoundingClientRect().top : 0};
    history.replaceState({...history.state, ibisScroll: position}, '');
  }
  function restore(position) {
    cleanup?.();
    if (!position) { ready = true; return; }
    restoring = true;
    const stop = () => {
      restoring = false; ready = true;
      observer.disconnect(); clearTimeout(timer);
      ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(type => window.removeEventListener(type, stop));
      cleanup = undefined;
    };
    const apply = () => {
      if (!restoring) return;
      const anchor = position.id && document.getElementById(position.id);
      const top = anchor ? scrollY + anchor.getBoundingClientRect().top + position.offset : position.y;
      window.scrollTo({left: position.x, top, behavior: 'instant'});
    };
    const observer = new ResizeObserver(apply);
    const timer = setTimeout(stop, 2000);
    observer.observe(document.querySelector('main'));
    ['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(type => window.addEventListener(type, stop, {passive: true}));
    cleanup = stop;
    requestAnimationFrame(() => requestAnimationFrame(apply));
    document.fonts?.ready.then(apply);
  }
  window.addEventListener('pageshow', event => {
    const back = performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (event.persisted || back) restore(history.state?.ibisScroll);
    else ready = true;
  });
  window.addEventListener('popstate', () => restore(history.state?.ibisScroll));
  window.addEventListener('pagehide', save);
  document.addEventListener('click', event => { if (event.target.closest('a[href]')) save(); }, true);
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(frame); frame = requestAnimationFrame(save);
  }, {passive: true});
})();
