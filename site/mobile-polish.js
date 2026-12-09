(() => {
  const mobile = matchMedia('(max-width: 850px)');
  const main = document.querySelector('main');
  const footer = document.querySelector('.footer-bottom');
  const footerOrder = footer ? [...footer.children] : [];
  function sizeRoom(card) {
    if (!card.classList.contains('mobile-details-open')) { card.style.removeProperty('--mobile-room-height'); return; }
    const details = card.querySelector('.room-hover-content');
    const front = card.querySelector('.room-front');
    card.style.setProperty('--mobile-room-height', Math.max(520, Math.ceil(148 + details.scrollHeight + front.offsetHeight + 64)) + 'px');
  }
  function enhance() {
    main.querySelectorAll('.location-brand-card,.section-brand-card,.mosaic-brand').forEach(card => {
      card.dataset.mobileBrand = '';
      card.classList.add('mobile-brand-panel');
      card.parentElement.dataset.mobileBrandParent = '';
      if (card.classList.contains('mosaic-brand')) card.querySelector(':scope > span')?.classList.add('mobile-brand-title');
      else card.querySelector(':scope > span')?.classList.add('mobile-brand-kicker');
    });
    main.querySelectorAll('.unified-gallery').forEach(gallery => {
      const title = gallery.querySelector('.gallery-current-title');
      const target = gallery.querySelector(mobile.matches ? '.gallery-stage' : '.gallery-stage-bottom');
      if (title && target && title.parentElement !== target) target.prepend(title);
    });
    main.querySelectorAll('.home-room-cards .room-card').forEach((card, index) => {
      const details = card.querySelector('.room-hover-content');
      if (!details) return;
      if (mobile.matches) {
        if (!card.parentElement.classList.contains('mobile-room-shell')) {
          const shell = document.createElement('div'); shell.className = 'mobile-room-shell';
          card.before(shell); shell.append(card);
          const button = document.createElement('button'); button.className = 'mobile-room-toggle'; button.type = 'button';
          details.id = 'mobile-room-details-' + index;
          details.setAttribute('aria-hidden', 'true');
          button.textContent = 'Tap for details'; button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-controls', details.id);
          button.addEventListener('click', () => {
            const open = card.classList.toggle('mobile-details-open');
            button.setAttribute('aria-expanded', String(open)); button.textContent = open ? 'Hide details' : 'Tap for details';
            details.setAttribute('aria-hidden', String(!open)); sizeRoom(card);
          });
          shell.append(button);
        }
        sizeRoom(card);
      } else if (card.parentElement.classList.contains('mobile-room-shell')) {
        const shell = card.parentElement; shell.replaceWith(card);
        card.classList.remove('mobile-details-open'); card.style.removeProperty('--mobile-room-height'); details.removeAttribute('aria-hidden');
      }
    });
    if (footer) {
      const order = mobile.matches ? [footer.querySelector('.wordmark'), footer.querySelector('.privacy-reopen'), ...footer.querySelectorAll(':scope > a:not(.wordmark)'), ...footer.querySelectorAll(':scope > span')] : footerOrder;
      if (order.filter(Boolean).some((node, i) => footer.children[i] !== node)) order.filter(Boolean).forEach(node => footer.append(node));
    }
  }
  let queued = false;
  function schedule() { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; enhance(); }); }
  new MutationObserver(schedule).observe(main, {childList: true});
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  document.fonts?.ready.then(schedule);
  enhance();
})();
