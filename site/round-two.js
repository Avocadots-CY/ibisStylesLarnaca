(() => {
  const main = document.querySelector('main');
  const media = {"assets/accor-rooms/c5t7_rodbbbc_00.jpg":"https://static.wixstatic.com/media/cba4eb_b6f07513580c4f8f99ff05f52b352bbc~mv2.jpg","assets/accor-rooms/c5t7_rodbbbc_01.jpg":"https://static.wixstatic.com/media/cba4eb_2cf932d23ba645b5bd562fee363443e0~mv2.jpg","assets/accor-rooms/c5t7_rodbbbc_02.jpg":"https://static.wixstatic.com/media/cba4eb_f0340a2e35594ed894c72463d6aac9f7~mv2.jpg","assets/accor-rooms/c5t7_rodbbbc_03.jpg":"https://static.wixstatic.com/media/cba4eb_f4af5e5d19454f03b616bbbae08c2997~mv2.jpg","assets/accor-rooms/c5t7_rodbbbc_04.jpg":"https://static.wixstatic.com/media/cba4eb_2f6b996baf85486db9f675c2f2b58c27~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_00.jpg":"https://static.wixstatic.com/media/cba4eb_252ab8e0a25b444e8ad83294cc452025~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_01.jpg":"https://static.wixstatic.com/media/cba4eb_c5126f6cfe944e2290c68d0a26a63e30~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_02.jpg":"https://static.wixstatic.com/media/cba4eb_944ff2d4596d46569416deb827a2789c~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_03.jpg":"https://static.wixstatic.com/media/cba4eb_2d73f8610ead4bb1921359e26fe3cc10~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_04.jpg":"https://static.wixstatic.com/media/cba4eb_f541c10a54c74e9190b31443bd629065~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_05.jpg":"https://static.wixstatic.com/media/cba4eb_7990291ff3e247dfa6fc9148d2e04f97~mv2.jpg","assets/accor-rooms/c5t7_rokgeov_06.jpg":"https://static.wixstatic.com/media/cba4eb_940329b69827400cbaf0c45a89f9b70b~mv2.jpg","assets/discoveries/cypriot-meze.webp":"https://static.wixstatic.com/media/cba4eb_a6233e603afc47bfa66957271cecd335~mv2.webp","assets/discoveries/fish-and-chips.webp":"https://static.wixstatic.com/media/cba4eb_5602d46c91a04fa989e33683348376bd~mv2.webp","assets/discoveries/fried-greens.webp":"https://static.wixstatic.com/media/cba4eb_157753c063ef4598b2ae0487d51dcf96~mv2.webp","assets/discoveries/grilled-octopus.webp":"https://static.wixstatic.com/media/cba4eb_38b5461af0224f3db94fbe2e681933ca~mv2.webp","assets/discoveries/seafood-menu.webp":"https://static.wixstatic.com/media/cba4eb_f0e67a4523be4133be3473a5afe65781~mv2.webp","assets/discoveries/seaside-dining.webp":"https://static.wixstatic.com/media/cba4eb_57b0656d89b146f7a7d97c91f75bdcb2~mv2.webp","assets/discoveries/seaside-souvlaki.webp":"https://static.wixstatic.com/media/cba4eb_b27c16333ce4444aac2a0901ebb714c5~mv2.webp","assets/discoveries/sushi-rolls.webp":"https://static.wixstatic.com/media/cba4eb_3150ffa6d43546e5b9e030a631d7404e~mv2.webp","assets/discoveries/tudor-inn-platter.webp":"https://static.wixstatic.com/media/cba4eb_6986e6d9e1ff4bdb9d6663a964c31ded~mv2.webp","assets/events/christening-1.webp":"https://static.wixstatic.com/media/cba4eb_3f0ca0960fd5475c9232ecceaaeca834~mv2.webp","assets/events/christening-2.webp":"https://static.wixstatic.com/media/cba4eb_2fcf9e8142a141b094fb93e69e3a2bf4~mv2.webp","assets/events/christening-3.webp":"https://static.wixstatic.com/media/cba4eb_aec5172bc2394aa48786609d25db1007~mv2.webp","assets/events/conference-1.webp":"https://static.wixstatic.com/media/cba4eb_974498bda31647c1b379914663f3be15~mv2.webp","assets/events/conference-2.webp":"https://static.wixstatic.com/media/cba4eb_b13165b20e0440cd90bf27e52aaf4315~mv2.webp","assets/events/conference-3.webp":"https://static.wixstatic.com/media/cba4eb_f66a02f0dd2b4db6a3837d164e0ca401~mv2.webp","assets/events/event-results-1.webp":"https://static.wixstatic.com/media/cba4eb_1b93033eceb74600a97188987a19c299~mv2.webp","assets/events/event-results-2.webp":"https://static.wixstatic.com/media/cba4eb_9e59c820c8f943b79ab041870a543cf5~mv2.webp","assets/events/event-results-3.webp":"https://static.wixstatic.com/media/cba4eb_e39b63a955ff4b6abb05664bf61597d9~mv2.webp","assets/events/wedding-1.webp":"https://static.wixstatic.com/media/cba4eb_35123711c401475195d6ee0738013d21~mv2.webp","assets/events/wedding-2.webp":"https://static.wixstatic.com/media/cba4eb_b0018fccd0d54feab83285d568c05a24~mv2.webp","assets/events/wedding-3.webp":"https://static.wixstatic.com/media/cba4eb_67ef97d3627c4632ad83276bcfcc9e5d~mv2.webp","assets/homepage/courtyard-dining.webp":"https://static.wixstatic.com/media/cba4eb_fef8f2605bfc4c5792bb23b706d7f34e~mv2.webp","assets/homepage/finikoudes-aerial.webp":"https://static.wixstatic.com/media/cba4eb_f07bd571e1044c0f93df80b1b4ac2766~mv2.webp","assets/homepage/finikoudes-overhead.webp":"https://static.wixstatic.com/media/cba4eb_3315a1b01bc04c4bb49192ad49ee537a~mv2.webp","assets/homepage/hero-gathering.webp":"https://static.wixstatic.com/media/cba4eb_4bce855ae9cb45f182fd4244a9888cf4~mv2.webp","assets/homepage/hotel-bar.webp":"https://static.wixstatic.com/media/cba4eb_3dc93f837c5347aa914fd897ca2168a1~mv2.webp","assets/homepage/hotel-lobby.webp":"https://static.wixstatic.com/media/cba4eb_f1b0c96ff1cb4348b06ece927a6e2e87~mv2.webp","assets/homepage/larnaca-castle.webp":"https://static.wixstatic.com/media/cba4eb_a8632c61d43745bc8f4c2074f7469e37~mv2.webp","assets/homepage/larnaca-marina.webp":"https://static.wixstatic.com/media/cba4eb_edc25bad20ea407d9a650ea9b195c1d8~mv2.webp","assets/homepage/larnaca-night.webp":"https://static.wixstatic.com/media/cba4eb_248b4fcfc5f144d8b37f614ecee3fd98~mv2.webp","assets/homepage/premium-room.webp":"https://static.wixstatic.com/media/cba4eb_e143ce845a9d49dfa132c97a40a21c29~mv2.webp","assets/homepage/room-details.webp":"https://static.wixstatic.com/media/cba4eb_0cefdac659a34ce2b21512edc703c954~mv2.webp","assets/homepage/saint-lazarus-square.webp":"https://static.wixstatic.com/media/cba4eb_1952247a0cb3443c8b310640bf4e70ee~mv2.webp","assets/homepage/saint-lazarus-tower.webp":"https://static.wixstatic.com/media/cba4eb_abe63a1f91f94336a0af4e9d306036f3~mv2.webp","assets/homepage/salt-lake.webp":"https://static.wixstatic.com/media/cba4eb_d74de373759f40c690ba44b440b962c7~mv2.webp","assets/homepage/sea-view-terrace.webp":"https://static.wixstatic.com/media/cba4eb_d29bdd7bd2ed455a8aef7da4414df53c~mv2.webp","assets/homepage/standard-room.webp":"https://static.wixstatic.com/media/cba4eb_ef9faa31c8464f458afc738cadd6fd72~mv2.webp"};
  const resolveMedia = value => media[String(value).replace(/^https?:\/\/[^/]+\//, '').replace(/^\/+/, '')] || value;
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const image = (src, alt) => `<img src="${esc(media[src] || src)}" alt="${esc(alt)}" loading="lazy">`;
  const coast = media['assets/homepage/finikoudes-aerial.webp'];
  function mosaic(section, sources, slogan = 'IBIS<br>STYLES.') {
    if (section.dataset.roundTwoMosaic) return;
    section.dataset.roundTwoMosaic = 'true';
    const copy = section.querySelector('.geo-copy,.guide-card-copy');
    section.className = 'geo-section designed-section design-mosaic round-two-mosaic';
    section.removeAttribute('style');
    copy.className = 'geo-copy';
    section.replaceChildren(copy);
    section.insertAdjacentHTML('beforeend', `<div class="mosaic-small">${image(sources[1], 'A closer look at ' + copy.querySelector('h2').textContent)}${image(sources[2], 'Details of ' + copy.querySelector('h2').textContent)}</div><div class="mosaic-main">${image(sources[0], copy.querySelector('h2').textContent)}<div class="mosaic-brand" aria-hidden="true"><span>${slogan}</span><img src="/assets/brand/logo-header.svg" alt=""></div></div>`);
  }
  function initializeGallery(root, sources) {
    if (root.dataset.unifiedGallery || !sources.length) return;
    root.dataset.unifiedGallery = 'true';
    sources = sources.map(source => ({...source, src: window.ibisImageUrl(resolveMedia(source.src), 1600), thumb: window.ibisImageUrl(resolveMedia(source.thumb || source.src), 220)}));
    const room = root.classList.contains('room-photo-gallery');
    const event = root.classList.contains('event-photo-gallery');
    const original = root.querySelector('.gallery-layout');
    const layout = document.createElement('div');
    layout.className = 'gallery-layout';
    layout.innerHTML = '<div class="gallery-stage"><img class="gallery-main-image" alt="" decoding="async"><div class="gallery-stage-bottom"><strong class="gallery-current-title"></strong><span class="gallery-counter"></span><div class="gallery-controls"><button type="button" data-gallery-step="-1" aria-label="Previous gallery image">↑</button><button type="button" data-gallery-step="1" aria-label="Next gallery image">↓</button></div></div></div><div class="gallery-thumbnails"></div>';
    if (original) original.replaceWith(layout);
    else root.replaceChildren(layout);
    root.classList.remove('room-photo-gallery','event-photo-gallery','shared-gallery','event-slider');
    root.classList.add('home-gallery','unified-gallery');
    if (room) root.classList.add('room-gallery-unified');
    if (event) root.classList.add('event-gallery-unified');
    const stage = layout.querySelector('.gallery-stage');
    const photo = layout.querySelector('.gallery-main-image');
    const thumbs = layout.querySelector('.gallery-thumbnails');
    let current = 0, generation = 0, animation, ignoreExpandUntil = 0;
    const expand = document.createElement('button');
    expand.type = 'button'; expand.className = 'gallery-expand';
    expand.setAttribute('aria-label', 'View larger gallery image');
    const zoom = document.createElement('button');
    zoom.type = 'button'; zoom.className = 'gallery-zoom';
    zoom.setAttribute('aria-label', 'Zoom in');
    zoom.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7M10 6v8M6 10h8"/></svg>';
    layout.querySelector('.gallery-stage-bottom').append(zoom);
    stage.append(expand);
    zoom.addEventListener('click', () => expand.click());
    expand.addEventListener('click', () => {
      if (Date.now() < ignoreExpandUntil) return;
      window.ibisGalleryViewer.open(sources, current, expand, index => { if (root.isConnected) show(index, false); });
    });
    sources.forEach((source, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gallery-thumb';
      button.dataset.galleryIndex = String(index);
      button.setAttribute('aria-label', 'Show ' + source.title.toLowerCase());
      button.innerHTML = image(source.thumb || source.src, '');
      button.addEventListener('click', () => show(index));
      thumbs.append(button);
    });
    async function show(index, animate = true) {
      const next = (index + sources.length) % sources.length;
      const ticket = ++generation;
      const source = sources[next];
      const preload = new Image();
      preload.src = source.src;
      try { await preload.decode(); } catch { return; }
      if (ticket !== generation || !root.isConnected) return;
      const previous = photo.cloneNode(true);
      animation?.cancel();
      layout.querySelectorAll('.gallery-outgoing').forEach(node => node.remove());
      const changed = photo.src !== preload.src;
      photo.src = preload.src;
      photo.alt = source.alt || source.title;
      if (animate && changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        previous.className = 'gallery-main-image gallery-outgoing';
        previous.alt = '';
        previous.setAttribute('aria-hidden','true');
        photo.after(previous);
        previous.animate({opacity:[1,0],transform:['scale(1)','scale(1.025)']},{duration:550,easing:'ease-in-out'}).onfinish = () => previous.remove();
        animation = photo.animate({opacity:[0,1],transform:['translateX(20px) scale(1.025)','translateX(0) scale(1)']},{duration:600,easing:'cubic-bezier(.22,1,.36,1)'});
      }
      current = next;
      layout.querySelector('.gallery-current-title').textContent = source.title.toUpperCase();
      layout.querySelector('.gallery-counter').textContent = `${String(current+1).padStart(2,'0')} / ${String(sources.length).padStart(2,'0')}`;
      [...thumbs.children].forEach((button, i) => {
        button.classList.toggle('is-active', i === current);
        button.setAttribute('aria-pressed', String(i === current));
      });
      if (animate && root.classList.contains('mobile-dining-gallery') && matchMedia('(max-width: 850px)').matches) {
        const rect = stage.getBoundingClientRect();
        const top = document.querySelector('.site-header').getBoundingClientRect().bottom + 12;
        if (rect.top < top || rect.bottom > innerHeight) window.scrollBy({top: rect.top - top, behavior: 'instant'});
      }

    }
    layout.querySelectorAll('[data-gallery-step]').forEach(button => button.addEventListener('click', () => show(current + Number(button.dataset.galleryStep))));
    let lastWheel = 0, pointerX;
    stage.addEventListener('wheel', event => {
      if (Math.abs(event.deltaX)<Math.abs(event.deltaY) || Math.abs(event.deltaX)<10) return;
      event.preventDefault();
      if (Date.now()-lastWheel<650) return;
      lastWheel=Date.now(); show(current+Math.sign(event.deltaX));
    }, {passive:false});
    stage.addEventListener('touchstart', e => { pointerX=e.touches[0].clientX; }, {passive:true});
    stage.addEventListener('touchend', e => { if(pointerX!==undefined && Math.abs(e.changedTouches[0].clientX-pointerX)>45) { ignoreExpandUntil=Date.now()+500; show(current+(e.changedTouches[0].clientX<pointerX?1:-1)); } pointerX=undefined; }, {passive:true});
    show(0, false);
    window.applyBrandButtons?.();
  }
  function update() {
    const page = document.body.dataset.page;
    main.querySelectorAll('.dining-selector:not(.dining-desktop-selector)').forEach(original => {
      original.classList.add('dining-desktop-selector');
      const sources = [...original.querySelectorAll('[data-dining-src]')].map(button => ({src: button.dataset.diningSrc, alt: button.dataset.diningAlt, title: button.textContent.trim()}));
      const gallery = document.createElement('div');
      gallery.className = 'mobile-dining-gallery';
      gallery.setAttribute('aria-label', 'Local dining gallery');
      original.before(gallery);
      initializeGallery(gallery, sources);
      gallery.querySelectorAll('.gallery-thumb').forEach((button, index) => {
        const label = document.createElement('span'); label.className = 'dining-thumb-label'; label.textContent = sources[index].title; button.append(label);
      });
    });

    const sections = [...main.querySelectorAll(':scope>.geo-section')];
    if (page === 'about') {
      const story = sections.find(s=>s.querySelector('h2')?.textContent==='Our story');
      story?.classList.add('story-pattern');
      story?.querySelector('.section-brand-art')?.style.setProperty('background-image', "url('https://static.wixstatic.com/media/cba4eb_d9a81646a2684804ae1d0451bcff628c~mv2.png')", 'important');
      const location = sections.find(s=>s.querySelector('h2')?.textContent==='A location that puts Larnaca on your doorstep');
      if (location && !location.dataset.locationPanel) {
        location.dataset.locationPanel='true';
        location.classList.add('about-location-panel');
        location.style.setProperty('--section-photo', `url('${coast}')`);
        const copy=location.querySelector('.geo-copy');
        const eyebrow=document.createElement('p');
        eyebrow.className='eyebrow'; eyebrow.textContent='01 / LOCATION'; copy.prepend(eyebrow);
        copy.insertAdjacentHTML('beforeend','<div class="about-location-highlights"><article><span aria-hidden="true">≈</span><h3>FINIKOUDES BEACH</h3><p>The beach and promenade within easy walking distance.</p></article><article><span aria-hidden="true">♧</span><h3>CAFÉS AND RESTAURANTS</h3><p>Local food and drink discoveries for your first evening out.</p></article><article><span aria-hidden="true">⌖</span><h3>EXPLORE LARNACA</h3><p>City shops and places to explore on your doorstep.</p></article></div>');
        const icons=['<path d="M2 9c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/>','<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19M19 22V3c-4 3-4 9 0 10"/>','<path d="M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/>'];
        copy.querySelectorAll('.about-location-highlights article>span').forEach((span,i)=>{span.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">'+icons[i]+'</svg>';});
        const action=copy.querySelector('a');
        if(action){const wrap=document.createElement('div');wrap.className='about-location-action';wrap.append(action);location.append(wrap);}
      }
    }
    if (page === 'events') {
      const grid = main.querySelector('.section-guide-grid');
      if (grid && !grid.dataset.mosaicEvents) {
        grid.dataset.mosaicEvents='true';
        grid.classList.add('event-mosaic-sections');
        [...grid.querySelectorAll('.section-guide-card')].forEach((card,index)=>{
          const prefix=['conference','wedding','christening'][index];
          mosaic(card,[1,2,3].map(n=>'assets/events/'+prefix+'-'+n+'.webp'));
        });
      }
    }
    if (page === 'discoveries') {
      const next=sections.find(s=>s.querySelector('h2')?.textContent==='Choose your next stop');
      if(next)mosaic(next,['assets/discoveries/seaside-souvlaki.webp','assets/discoveries/seaside-dining.webp','assets/homepage/courtyard-dining.webp']);
      const faq=null; // Dining uses the Contact FAQ layout.
      if(faq && !faq.dataset.homeFaq){
        faq.dataset.homeFaq='true';
        faq.className='wrap home-faq discoveries-home-faq';
        const wrap=document.createElement('div');wrap.className='home-content';faq.before(wrap);wrap.append(faq);
        faq.querySelector('.eyebrow')?.remove();
        const title=faq.querySelector('h2');
        title.innerHTML='Frequently asked<br><em>questions.</em>';
        const list=faq.querySelector('.faq-section');list.className='home-faq-list';
        list.querySelectorAll('summary').forEach(summary=>{
          const text=summary.querySelector('h3');
          if(text)text.replaceWith(document.createTextNode(text.textContent));
          if(!summary.querySelector('b'))summary.insertAdjacentHTML('beforeend','<b>＋</b>');
        });
      }
      const dining=null; // Keep the original restaurant selector.
      if(dining && !dining.dataset.unifiedGallery){
        const sources=[...dining.querySelectorAll('[data-dining-src]')].map(b=>({src:b.dataset.diningSrc,alt:b.dataset.diningAlt,title:b.textContent.trim()}));
        initializeGallery(dining,sources);
      }
    }
    main.querySelectorAll('.home-gallery:not([data-unified-gallery]),.room-photo-gallery,.event-photo-gallery').forEach(root=>{
      const title=root.querySelector('.gallery-current-title')?.textContent || root.getAttribute('aria-label') || 'Gallery';
      const sources=[...root.querySelectorAll('.gallery-thumb img')].map(img=>({src:media[img.dataset.fullSrc || img.getAttribute('src')] || img.dataset.fullSrc || img.src,thumb:media[img.getAttribute('src')] || img.src,alt:img.alt,title:img.closest('button').getAttribute('aria-label')?.replace(/^Show /i,'').replace(/ image (\d+)$/,' / $1') || title}));
      initializeGallery(root,sources);
    });
    main.querySelectorAll('.spa-image-gallery:not([data-unified-gallery])').forEach(root=>initializeGallery(root,[...root.querySelectorAll('img')].map(img=>({src:img.src,alt:img.alt,title:img.alt}))));
    if(page==='location')main.querySelectorAll('.location-map:not([data-recenter-map])').forEach(map=>{
      map.dataset.recenterMap='true';
      const frame=map.querySelector('iframe');
      if(frame){frame.dataset.mapSrc='/hotel-map.html';frame.removeAttribute('src');frame.loading='eager';}
    });
  }
  new MutationObserver(update).observe(main,{childList:true});
  window.addEventListener('hashchange',update);
  update();
})();
