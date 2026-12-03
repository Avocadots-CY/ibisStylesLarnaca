(() => {
  const main = document.querySelector('main');
  if (!main) return;

  // A full navigation avoids the expensive gallery teardown when returning home.
  document.querySelectorAll('a[href="#/"]').forEach(link => link.setAttribute('href', '/'));
  document.querySelector('.footer-photo')?.remove();
  document.querySelector('.footer-bottom a[href="/content-report.html"]')?.remove();
  const contactIcons = [
    '<path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z"/><circle cx="12" cy="9" r="2.4"/>',
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9 11a16 16 0 0 0 4 4l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    '<circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/>'
  ];
  document.querySelectorAll('.footer-main > .footer-contact .contact-icon').forEach((icon, index) => {
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + contactIcons[index] + '</svg>';
  });

  const socialIcons = {
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".7" fill="currentColor"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 21v-8h3l.5-4h-3.5V7c0-1.3.5-2 2-2H18V2.5a18 18 0 0 0-2.4-.2C12.7 2.3 11 4 11 7v2H8v4h3v8"/></svg>'
  };

  function makeGallery(section, sources, title) {
    if (section.dataset.sharedGallery === 'true' || !sources.length) return;
    section.dataset.sharedGallery = 'true';
    section.classList.add('shared-gallery');
    const heading = section.querySelector('.room-gallery-heading')?.outerHTML || '';
    section.innerHTML = heading + '<div class="gallery-layout shared-gallery-layout"><div class="gallery-stage"><img class="gallery-main-image" alt=""><div class="gallery-stage-bottom"><strong class="gallery-current-title"></strong><span class="gallery-counter"></span><div class="gallery-controls"><button type="button" data-step="-1" aria-label="Previous gallery image">↑</button><button type="button" data-step="1" aria-label="Next gallery image">↓</button></div></div></div><div class="gallery-thumbnails"></div></div>';
    const stage = section.querySelector('.gallery-main-image');
    const thumbs = section.querySelector('.gallery-thumbnails');
    let current = 0;
    sources.forEach((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gallery-thumb';
      button.setAttribute('aria-label', 'Show ' + title + ' image ' + (index + 1));
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt;
      button.append(image);
      button.addEventListener('click', () => show(index));
      thumbs.append(button);
    });
    function show(index) {
      current = (index + sources.length) % sources.length;
      stage.src = sources[current].src;
      stage.alt = sources[current].alt;
      section.querySelector('.gallery-current-title').textContent = title.toUpperCase();
      section.querySelector('.gallery-counter').textContent = String(current + 1).padStart(2, '0') + ' / ' + String(sources.length).padStart(2, '0');
      thumbs.querySelectorAll('button').forEach((button, i) => {
        button.classList.toggle('is-active', i === current);
        button.setAttribute('aria-pressed', String(i === current));
      });
    }
    section.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.step))));
    show(0);
  }

  function update() {
    document.querySelectorAll('a[href="#/"]').forEach(link => link.setAttribute('href', '/'));
    const isHome = !location.hash || location.hash === '#/' || location.hash === '#';
    document.querySelectorAll('.menu-home-link').forEach(link => {
      link.toggleAttribute('data-current-home', isHome);
      if (isHome) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.querySelectorAll('.section-pin-accent').forEach(icon => icon.remove());
    document.querySelectorAll('.contact-form > h3').forEach(title => title.remove());
    const contactCta = document.querySelector('body[data-page="contact"] .section-booking-actions');
    if (contactCta && !contactCta.dataset.roomCtaUpdated) {
      contactCta.dataset.roomCtaUpdated = 'true';
      contactCta.querySelectorAll('.bottom-cta-card').forEach(card => {
        const heading = card.querySelector('h2');
        const copy = card.querySelector('p');
        const action = card.querySelector('a,button');
        if (heading) heading.textContent = 'Find your room';
        if (copy) copy.textContent = 'Choose the room that feels right for your Larnaca stay.';
        if (action?.tagName === 'A') { action.textContent = 'VIEW ROOMS'; action.href = '#/accommodation'; }
      });
    }
    main.querySelectorAll('.inner-hero').forEach(hero => {
      const pin = hero.querySelector('.hero-pin-accent');
      const panel = hero.querySelector('.inner-hero-panel');
      if (pin && panel && pin.parentElement !== panel) panel.append(pin);
    });
    document.querySelectorAll('.footer-social-contact .social-links a').forEach(link => {
      const name = link.textContent.trim();
      if (socialIcons[name] && !link.querySelector('svg')) link.insertAdjacentHTML('afterbegin', socialIcons[name]);
    });
    document.querySelectorAll('.room-photo-gallery:not([data-shared-gallery])').forEach(section => {
      const sources = [...section.querySelectorAll('.room-gallery-thumbs img')].map(image => ({ src: image.getAttribute('src'), alt: image.alt }));
      makeGallery(section, sources, document.body.dataset.page?.includes('premium') ? 'Premium Room' : 'Standard Room');
    });
    document.querySelectorAll('.event-photo-gallery:not([data-shared-gallery])').forEach(section => {
      const kind = document.body.dataset.page?.split('/').pop();
      const labels = { weddings: 'Wedding celebrations', christenings: 'Christening celebrations', conferences: 'Conference spaces' };
      const prefix = { weddings: 'wedding', christenings: 'christening', conferences: 'conference' }[kind];
      if (!prefix) return;
      const sources = [1, 2, 3].map(n => ({ src: 'assets/events/' + prefix + '-' + n + '.webp', alt: labels[kind] + ' photograph ' + n }));
      makeGallery(section, sources, labels[kind]);
    });
    document.querySelectorAll('body[data-page^="accommodation/"] .geo-section').forEach(section => {
      const title = section.querySelector('h2')?.textContent.trim();
      if (title === 'Choose your preferred layout') {
        section.classList.add('preferred-layout-compact');
        section.querySelector('.section-brand-art, .section-media, .mosaic-main, .mosaic-small')?.remove();
      }
      if (title === 'Close to everything') section.classList.add('room-location-photo');
    });
    const path = document.body.dataset.page;
    if (path === 'local-products') {
      const intro = main.querySelector('.geo-section');
      if(!intro?.dataset.sweetsMosaic)intro?.querySelector('.section-media, .mosaic-main, .mosaic-small, .section-pattern')?.remove();
      [...main.querySelectorAll('.geo-section')].find(section => /Handmade traditions/i.test(section.querySelector('h2')?.textContent || ''))?.classList.add('handmade-guide-layout');
    }
    if (path === 'contact') {
      const roomPhoto = 'https://static.wixstatic.com/media/cba4eb_ef9faa31c8464f458afc738cadd6fd72~mv2.webp';
      main.querySelectorAll('.section-booking-actions .bottom-cta-card>img').forEach(image => { if (image.src !== roomPhoto) image.src = roomPhoto; });
    }
    if (['about','contact','local-products','events/weddings','events/christenings','events/conferences'].includes(path)) {
      main.querySelector('.geo-section')?.classList.add('intro-pattern');
    }
    if (path === 'location') {
      [...main.querySelectorAll('.geo-section')].find(section => /Explore beyond the city/i.test(section.querySelector('h2')?.textContent || ''))?.classList.add('beyond-photo');
    }
    main.querySelectorAll('.section-booking-actions').forEach(section => {
      section.style.setProperty('--cta-count', section.querySelectorAll('.bottom-cta-card').length);
      section.querySelectorAll('.bottom-cta-content h2').forEach(title => {
        if (title.dataset.titleCased) return;
        title.dataset.titleCased = 'true';
        title.textContent = title.textContent.toLowerCase().replace(/\b\p{L}/gu, letter => letter.toUpperCase());
      });
    });
  }

  new MutationObserver(update).observe(main, { childList: true });
  window.addEventListener('hashchange', update);
  update();
})();
