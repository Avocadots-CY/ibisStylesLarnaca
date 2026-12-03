(() => {
  const main = document.querySelector('main');
  const slogans = {
    about: 'A FLASH OF<br>INSPIRATION',
    accommodation: 'FIND YOUR<br>ROOM.',
    'accommodation/standard': 'ROOM TO BE<br>YOURSELF.',
    'accommodation/premium': 'MORE ROOM<br>FOR THE VIEW.',
    breakfast: 'FOOD IS<br>MOOD.',
    spa: 'MAKE ROOM<br>TO UNWIND.',
    discoveries: 'A TASTE OF<br>LARNACA.',
    'local-products': 'MADE WITH<br>LOCAL SPIRIT.',
    location: 'EXPLORE<br>LARNACA.',
    'events/weddings': 'YOUR DAY.<br>YOUR WAY.',
    'events/christenings': 'LITTLE MOMENTS.<br>BIG MEMORIES.',
    'events/conferences': 'MEET WITH<br>FRESH PERSPECTIVE.',
    contact: 'LET’S STAY<br>IN TOUCH.'
  };
  function update() {
    const page = document.body.dataset.page;
    main.querySelectorAll('.inner-hero-panel').forEach(panel => {
      const padding = getComputedStyle(panel);
      panel.style.setProperty('--hero-inset-top', padding.paddingTop);
      panel.style.setProperty('--hero-inset-right', padding.paddingRight);
    });
    const eventsMenu = document.querySelector('.menu-grid a[href="#/events"]');
    const group = eventsMenu?.closest('section');
    const first = group?.querySelector('a');
    if (group && first !== eventsMenu) first.before(eventsMenu);
    if (page && page !== 'home') main.querySelectorAll('.mosaic-brand>span').forEach(span => {
      const section = span.closest('.geo-section');
      const heading = section?.querySelector('h2')?.textContent.trim();
      const eventWords = {'Conferences and meetings':'FRESH IDEAS.<br>NEW CONNECTIONS.','Weddings':'YOUR DAY.<br>YOUR WAY.','Christenings':'LITTLE MOMENTS.<br>BIG MEMORIES.'};
      const slogan = page === 'events' ? eventWords[heading] || 'MAKE MORE<br>OF THE MOMENT.' : slogans[page];
      if (slogan && span.innerHTML !== slogan) span.innerHTML = slogan;
      if (page === 'events' && heading === 'Weddings') section.classList.add('wedding-grey');
    });
    if (page === 'location') {
      const section = [...main.querySelectorAll('.geo-section')].find(s => s.querySelector('h2')?.textContent.trim() === 'Explore beyond the city');
      section?.classList.add('offset-photo-panel');
      section?.querySelectorAll('.geo-copy p').forEach(p => {
        if(p.textContent.includes('Confirm these estimates before publishing.')) p.textContent = p.textContent.replace(/\s*Confirm these estimates before publishing\./g, '');
      });
    }
    if (page === 'events') {
      const stay = [...main.querySelectorAll('.geo-section')].find(s => s.querySelector('h2')?.textContent.trim() === 'Stay in the heart of Larnaca');
      if (stay && !stay.dataset.offsetPanel) {
        stay.dataset.offsetPanel = 'true';
        stay.style.setProperty('--event-stay-photo', 'url("https://static.wixstatic.com/media/cba4eb_e143ce845a9d49dfa132c97a40a21c29~mv2.webp")');
        stay.className = 'geo-section designed-section event-stay-panel offset-photo-panel';
        stay.querySelectorAll('.mosaic-small,.mosaic-main').forEach(node=>node.remove());
      }
      const ctas = main.querySelector('.section-booking-actions');
      ctas?.querySelectorAll('.bottom-cta-card').forEach(card => {
        if (!card.querySelector('a[href="#/contact"]')) card.remove();
      });
      if(ctas)ctas.style.setProperty('--cta-count','1');
    }
    if (page === 'contact') main.querySelector('.faq-layout')?.classList.add('contact-faq-aligned');
  }
  let queued = false;
  const schedule = () => { if(queued)return; queued=true; requestAnimationFrame(()=>{queued=false;update();}); };
  new MutationObserver(schedule).observe(main,{childList:true});
  new ResizeObserver(schedule).observe(document.documentElement);
  window.addEventListener('hashchange',schedule);
  update();
})();
