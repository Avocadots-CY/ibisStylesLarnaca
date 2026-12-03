(() => {
  let frame;
  let observedHero;
  const resizeObserver = new ResizeObserver(() => schedule());
  function update() {
    const hero = document.querySelector('.home-hero');
    const sticker = hero?.querySelector('.hero-sticker');
    const photo = hero?.querySelector('.hero-hotel-photo');
    if (!hero || !sticker || !photo) return;
    if (observedHero !== hero) {
      resizeObserver.disconnect();
      [hero, sticker, photo].forEach(element => resizeObserver.observe(element));
      observedHero = hero;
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