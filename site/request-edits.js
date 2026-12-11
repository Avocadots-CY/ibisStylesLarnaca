(() => {
  const main = document.querySelector('main');
  function update() {
    const page = document.body.dataset.page;
    document.querySelectorAll('.home-hero .hero-purple-panel').forEach(panel => {
      if (!panel.querySelector('.hero-panel-body')) {
        const copy = document.createElement('p');
        copy.className = 'hero-panel-body';
        copy.textContent = 'Contemporary ibis Styles hotel in the heart of Larnaca, inspired by Finikoudes Beach.';
        panel.querySelector('h1').after(copy);
      }
      const book = panel.parentElement.querySelector('.hero-book');
      if (book && book.parentElement !== panel) {
        panel.append(book);
        window.applyBrandButtons?.();
      }
    });
    if (page === 'accommodation') {
      const cards = main.querySelectorAll('.section-booking-actions .bottom-cta-card');
      cards.forEach((card, index) => {
        if (card.dataset.roomTypeCta) return;
        const type = index === 0 ? 'Standard' : 'Superior';
        const source = main.querySelectorAll('.category-design-photo img')[index];
        card.dataset.roomTypeCta = index === 0 ? 'standard' : 'premium';
        card.querySelector('h2').textContent = type + ' Rooms';
        card.querySelector('p').textContent = index === 0
          ? 'Find your comfortable base for a city and beach break in Larnaca.'
          : 'Explore a more spacious stay with a sea view and a private balcony.';
        const action = card.querySelector('a');
        action.textContent = 'EXPLORE ' + type.toUpperCase() + ' ROOMS';
        action.href = '#/accommodation/' + (index === 0 ? 'standard' : 'premium');
        action.removeAttribute('target');
        if (source) { card.querySelector('img').src = source.src; card.querySelector('img').alt = type + ' Room at ibis Styles Larnaca'; }
      });
    }
    if (page?.startsWith('accommodation/')) {
      const section = main.querySelector('.room-photo-gallery')?.nextElementSibling;
      if (section?.querySelector('.room-facts') && !section.classList.contains('room-details-panel')) {
        section.classList.add('room-details-panel');
        const copy = section.querySelector('.geo-copy');
        section.querySelector('.section-brand-art')?.remove();
        const eyebrow = document.createElement('p');
        eyebrow.className = 'eyebrow room-details-eyebrow';
        eyebrow.textContent = 'YOUR STAY / ' + (page.endsWith('premium') ? 'SUPERIOR ROOM' : 'STANDARD ROOM');
        copy.prepend(eyebrow);
        section.querySelectorAll('.supplied-amenity-icon').forEach(image => {
          const icon = document.createElement('span');
          icon.className = 'comparison-feature-icon';
          icon.setAttribute('aria-hidden', 'true');
          const wifi = image.parentElement.textContent.includes('Wi-Fi');
          icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' + (wifi
            ? '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8.5 15.5a6 6 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/>'
            : '<path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5"/>') + '</svg>';
          image.replaceWith(icon);
        });
        if (page.endsWith('premium')) copy.querySelector('h2 + p').textContent = 'Compare the room features below, then check the exact bedding, occupancy and full amenity list for your selected room in the booking engine.';
      }
    }
  }
  new MutationObserver(update).observe(main, { childList: true });
  window.addEventListener('hashchange', update);
  update();
})();
