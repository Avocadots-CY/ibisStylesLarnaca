(() => {
 const main=document.querySelector('main');
 const phone='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9 11a16 16 0 0 0 4 4l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></svg>';
 document.querySelector('.footer-contact:nth-child(2) .contact-icon').innerHTML=phone;
 document.querySelectorAll('.footer-contact>a').forEach(a=>{if(a.textContent.includes('→')){const text=a.textContent.replace('→','').trim();a.innerHTML='<span>'+text+'</span><span aria-hidden="true">→</span>';}});
 const menu=document.querySelector('.menu-panel');menu.querySelector('.menu-home-link').textContent='Home';const group=[...menu.querySelectorAll('.menu-grid>section')].find(e=>e.querySelector('a[href="#/about"]'));if(group)group.querySelector('.eyebrow').textContent='DISCOVER YOUR STAY';
 function enhance(){
  const path=location.hash.replace(/^#\/?/,'').replace(/\/$/,'');menu.querySelectorAll('a[href^="#/"]').forEach(a=>{if(a.getAttribute('href')==='#/'+path)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  document.querySelectorAll('.inner-hero').forEach(hero=>{if(!hero.querySelector('.hero-pin-accent'))hero.insertAdjacentHTML('beforeend','<span class="hero-pin-accent" aria-hidden="true"></span>');});
  document.querySelectorAll('.contact-form>.form-status').forEach(e=>{if(e.textContent.startsWith('Preview form'))e.remove();});
  document.querySelectorAll('.event-photo-gallery').forEach(gallery=>{if(gallery.dataset.galleryReady)return;gallery.dataset.galleryReady='true';const photos=[...gallery.querySelectorAll('img')].map(i=>({src:i.getAttribute('src'),alt:i.alt}));let current=0;gallery.classList.add('event-slider');gallery.innerHTML='<div class="event-slider-stage"><img src="'+photos[0].src+'" alt="'+photos[0].alt+'"></div><div class="event-slider-controls"><button type="button" class="button yellow" data-step="-1" aria-label="Previous event image">PREVIOUS</button><span class="event-slider-counter">1 / '+photos.length+'</span><button type="button" class="button yellow" data-step="1" aria-label="Next event image">NEXT</button></div>';gallery.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{current=(current+Number(b.dataset.step)+photos.length)%photos.length;const image=gallery.querySelector('img');image.src=photos[current].src;image.alt=photos[current].alt;gallery.querySelector('.event-slider-counter').textContent=(current+1)+' / '+photos.length;}));});
  document.querySelectorAll('.bottom-cta-card').forEach(card=>card.closest('.section-booking-actions')?.classList.toggle('single-cta',card.closest('.section-booking-actions').querySelectorAll('.bottom-cta-card').length===1));
  window.applyBrandButtons?.();
 }
 new MutationObserver(enhance).observe(main,{childList:true});window.addEventListener('hashchange',enhance);enhance();
})();
