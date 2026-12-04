(() => {
  let frame;
  let observedHero;
  const resizeObserver = new ResizeObserver(() => schedule());
  function update() {
    const hero = document.querySelector('.home-hero');
    const sticker = hero?.querySelector('.hero-sticker');
    const photo = hero?.querySelector('.hero-hotel-photo');
    const panel = hero?.querySelector('.hero-purple-panel');
    if (!hero || !sticker || !photo || !panel) return;
    if (observedHero !== hero) {
      resizeObserver.disconnect();
      [hero, sticker, photo, panel].forEach(element => resizeObserver.observe(element));
      observedHero = hero;
    }
    // Keep the existing centered card and side insets. On wide desktops the
    // shorter photo shares its bottom edge, so the pair stays centered too.
    if (matchMedia('(min-width: 1440px)').matches) {
      const heroRect = hero.getBoundingClientRect();
      const photoRect = photo.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      const targetTop = panelRect.bottom - heroRect.top - photoRect.height / 2;
      if (Math.abs(photoRect.bottom - panelRect.bottom) > 0.1) {
        photo.style.setProperty('top', `${targetTop}px`, 'important');
      }
    } else {
      photo.style.removeProperty('top');
    }
    if (!matchMedia('(min-width: 851px)').matches) {
      sticker.style.removeProperty('top');
      return;
    }
    const heroRect = hero.getBoundingClientRect();
    const photoRect = photo.getBoundingClientRect();
    const stickerRect = sticker.getBoundingClientRect();
    const targetCenter = (heroRect.top + photoRect.top) / 2;
    const currentCenter = (stickerRect.top + stickerRect.bottom) / 2;
    const shift = targetCenter - currentCenter;
    if (Math.abs(shift) > 0.1) {
      const currentTop = parseFloat(getComputedStyle(sticker).top);
      sticker.style.setProperty('top', `${currentTop + shift}px`, 'important');
    }
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  }
  new MutationObserver(schedule).observe(document.getElementById('app'), { childList: true, subtree: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  document.fonts.ready.then(schedule);
  schedule();
})();
