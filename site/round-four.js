(() => {
 const main=document.querySelector('main');
 const media='https://static.wixstatic.com/media/';
 const patterns={standard:media+'cba4eb_e752f119dff947199b58029196838fb3~mv2.png',premium:media+'cba4eb_73a3d0819cdf411cb761923775e54b9f~mv2.png',location:media+'cba4eb_ce9006ffe4fd46fca781d5ab33c62d47~mv2.png',contact:media+'cba4eb_06b1a767c7a541a48f247a55993aecc3~mv2.png','events/weddings':media+'cba4eb_8776962b03c046678f7663f894ab537e~mv2.png','events/christenings':media+'cba4eb_06b1a767c7a541a48f247a55993aecc3~mv2.png','events/conferences':media+'cba4eb_ae0122d6a7dd45f69db6a16201548e9f~mv2.png'};
 function pattern(element,url){if(element)element.style.setProperty('background-image',`url("${url}")`,'important');}
 function update(){
  const page=document.body.dataset.page;
  const sections=[...main.querySelectorAll(':scope>.geo-section')];
  if(page?.startsWith('accommodation/')){
   const kind=page.split('/')[1];
   const facts=main.querySelector('.room-facts');
   if(facts&&!facts.dataset.extraFeatures){
    facts.dataset.extraFeatures='true';
    const icons=['<path d="M3 8h15v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM18 9h2a3 3 0 0 1 0 6h-2M7 2v3M12 2v3"/>','<path d="M3 21V3h7v18M14 21V3h7v18M8 11h8m-3-3 3 3-3 3"/>'];
    [['Breakfast','Depends on booked rate'],['Connecting rooms','Ask hotel about availability']].forEach(([title,description],i)=>facts.insertAdjacentHTML('beforeend',`<div><span class="comparison-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg></span><p><strong>${title}</strong><span>${description}</span></p></div>`));
   }
   let close=sections.find(s=>s.querySelector('h2')?.textContent.trim()==='Close to everything');
   if(!close&&kind==='premium'&&facts){
    close=document.createElement('section');close.className='geo-section designed-section';
    close.innerHTML='<div class="geo-copy"><h2>Close to everything</h2><p>Finikoudes Beach, the promenade, cafés and restaurants are a short walk from the hotel, so you can spend less time getting around and more time enjoying Larnaca.</p></div>';
    facts.closest('.geo-section').after(close);
   }
   if(close&&!close.dataset.roomPattern){
    close.dataset.roomPattern='true';close.className='geo-section designed-section design-brand room-close-brand';
    close.removeAttribute('style');
    close.insertAdjacentHTML('afterbegin',`<div class="section-brand-art" aria-hidden="true"><div class="section-brand-card"><span>IBIS STYLES LARNACA<br>FINIKOUDES BEACH</span><strong>${kind==='premium'?'MORE ROOM<br>TO EXPLORE.':'YOUR CITY.<br>YOUR STAY.'}</strong></div></div>`);
   }
   pattern(close?.querySelector('.section-brand-art'),patterns[kind]);
  }
  if(page==='about'){
   const slogan=main.querySelector('.design-mosaic .mosaic-brand>span');
   if(slogan&&slogan.innerHTML!=='A FLASH OF<br>INSPIRATION')slogan.innerHTML='A FLASH OF<br>INSPIRATION';
  }
  if(page==='location'||page==='contact')sections.forEach(s=>pattern(s.querySelector('.section-brand-art'),patterns[page]));
  if(page==='location'){
   const frame=main.querySelector('.location-map iframe');
   if(frame&&!frame.dataset.mapSrc?.includes('?v=5'))frame.dataset.mapSrc='/hotel-map.html?v=5';
  }
  if(page==='events')main.querySelectorAll('.event-mosaic-sections>.round-two-mosaic').forEach(s=>{
   const title=s.querySelector('h2')?.textContent;
   if(title==='Weddings')s.classList.add('wedding-teal-card');
   if(title==='Christenings')s.classList.add('christening-purple-card');
  });
  if(page?.startsWith('events/')){
   const first=sections[0];first?.classList.add('event-intro-grey');
   pattern(first?.querySelector('.section-brand-art'),patterns[page]);
   sections.slice(1).filter(s=>s.querySelector('a[href="#/contact"]')).forEach(s=>{
    s.classList.add('event-enquiry-photo');
    const photos={'events/weddings':'cba4eb_b0018fccd0d54feab83285d568c05a24~mv2.webp','events/christenings':'cba4eb_2fcf9e8142a141b094fb93e69e3a2bf4~mv2.webp','events/conferences':'cba4eb_b13165b20e0440cd90bf27e52aaf4315~mv2.webp'};
    s.style.setProperty('--section-photo',`url("${media+photos[page]}")`);
   });
   main.querySelectorAll('.bottom-cta-card').forEach(card=>{
    if(card.querySelector('a[href="#/contact"]')){
     card.classList.add('event-contact-card');
     const title=card.querySelector('h2');if(title.textContent!=='Enquire about your event')title.textContent='Enquire about your event';
    }
   });
  }
  if(page==='discoveries')main.querySelector('.faq-layout')?.classList.add('contact-faq-aligned');
 }
 let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();});};
 new MutationObserver(schedule).observe(main,{childList:true});window.addEventListener('hashchange',schedule);update();
})();