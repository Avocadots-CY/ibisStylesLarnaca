(() => {
 const main=document.querySelector('main');
 const media='https://static.wixstatic.com/media/';
 const photos={weddings:media+'cba4eb_35123711c401475195d6ee0738013d21~mv2.webp',christenings:media+'cba4eb_3f0ca0960fd5475c9232ecceaaeca834~mv2.webp',conferences:media+'cba4eb_974498bda31647c1b379914663f3be15~mv2.webp'};
 function update(){
  const page=document.body.dataset.page;
  const header=document.querySelector('.site-header');
  document.documentElement.style.setProperty('--site-header-height',header.getBoundingClientRect().height+'px');
  if(page==='local-products'){
   const sections=[...main.querySelectorAll(':scope>.geo-section')];
   const sweets=sections.find(s=>s.querySelector('h2')?.textContent.trim()==='Traditional sweets');
   if(sweets&&!sweets.dataset.sweetsMosaic){
    sweets.dataset.sweetsMosaic='true';sweets.className='geo-section designed-section round-two-mosaic sweets-mosaic';
    const copy=sweets.querySelector('.geo-copy');copy.querySelectorAll('figure,.local-product-feature').forEach(e=>e.remove());
    sweets.replaceChildren(copy);
    sweets.insertAdjacentHTML('beforeend',`<div class="mosaic-small"><img src="${media}cba4eb_16d40ab024454de2ad1eb2adb624c1bb~mv2.webp" alt="Traditional Cypriot loukoumi sweets" loading="lazy"><img src="${media}cba4eb_1ca18f178e3e485ab1595824a9298e73~mv2.jpg" alt="Local Cypriot sweets" loading="lazy"></div><div class="mosaic-main"><img src="${media}cba4eb_7451146bf5fe44d5818aad90d684c1fd~mv2.webp" alt="Colourful loukoumi sweets" loading="lazy"><div class="mosaic-brand" aria-hidden="true"><span>A LITTLE<br>LOCAL SWEETNESS.</span><img src="/assets/brand/logo-header.svg" alt=""></div></div>`);
   }
   const handmade=sections.find(s=>s.querySelector('h2')?.textContent.trim()==='Handmade traditions');
   if(handmade)handmade.classList.add('handmade-photo-cards');
  }
  if(page?.startsWith('events/')){
   main.querySelectorAll('.gallery-current-title').forEach(title=>{
    const clean=()=>{const value=title.textContent.replace(/\s*\/\s*\d+\s*$/,'');if(value!==title.textContent)title.textContent=value;};
    if(!title.dataset.cleanEventTitle){title.dataset.cleanEventTitle='true';new MutationObserver(clean).observe(title,{childList:true});}clean();
   });
   main.querySelectorAll('.section-booking-actions .bottom-cta-card').forEach(card=>{
    if(card.querySelector('a[href="#/contact"]')){
     card.classList.remove('event-enquiry-card');card.classList.add('event-contact-card');
     const img=card.querySelector('img');const src=photos[page.split('/')[1]];if(img&&img.src!==src)img.src=src;
    }
   });
  }
  if(page==='spa')main.querySelectorAll('.section-booking-actions .bottom-cta-card').forEach(card=>{
   if(card.dataset.spaCtaUpdated)return;card.dataset.spaCtaUpdated='true';
   const action=card.querySelector('a');if(!action)return;
   const breakfast=/Back to Leisure|Discover our Breakfast/i.test(action.textContent);
   const img=card.querySelector('img');
   if(breakfast){
    action.textContent='DISCOVER OUR BREAKFAST';action.href='#/breakfast';card.querySelector('h2').textContent='Discover our Breakfast';card.querySelector('p').textContent='Start your day with breakfast in our bright, colourful dining space.';
    if(img)img.src=media+'cba4eb_76735b02d221408288e83497d813f0f7~mv2.webp';
   }else if(img)img.src=media+'cba4eb_4559d9fc1d914e828ff63f590768c060~mv2.webp';
  });
  if(page==='contact'){
   main.querySelectorAll('select').forEach(select=>{
    const mark=()=>{const empty=!select.value||/choose an option/i.test(select.selectedOptions[0]?.textContent||'');select.classList.toggle('select-placeholder',empty);select.style.setProperty('color',empty?'#7b8587':'var(--emerald)','important');select.style.setProperty('-webkit-text-fill-color',empty?'#7b8587':'var(--emerald)','important');};mark();
    if(!select.dataset.placeholderBound){select.dataset.placeholderBound='true';select.addEventListener('change',mark);}
   });
   main.querySelectorAll('textarea').forEach(field=>{
    if(field.dataset.autoHeight)return;field.dataset.autoHeight='true';field.rows=2;
    const resize=()=>{field.style.setProperty('height','auto','important');field.style.setProperty('height',Math.max(64,field.scrollHeight)+'px','important');};
    field.addEventListener('input',resize);resize();
   });
  }
  if(page==='faqs'){
   const hero=main.querySelector('.inner-hero');
   if(hero&&!hero.querySelector('img')){hero.classList.remove('pattern-hero');hero.insertAdjacentHTML('afterbegin',`<img src="${media}cba4eb_248b4fcfc5f144d8b37f614ecee3fd98~mv2.webp" alt="Larnaca seafront illuminated in the evening" fetchpriority="high">`);}
  }
 }
 let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();});}
 new MutationObserver(schedule).observe(main,{childList:true});new ResizeObserver(schedule).observe(document.querySelector('.site-header'));
 main.addEventListener('click',()=>{if(document.body.dataset.page?.startsWith('events/'))setTimeout(schedule,750);});
 new MutationObserver(()=>{if(document.body.dataset.page==='contact')schedule();}).observe(main,{childList:true,subtree:true});
 window.addEventListener('hashchange',schedule);update();
})();
