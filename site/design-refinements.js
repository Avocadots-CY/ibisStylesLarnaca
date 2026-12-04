(() => {
 const main=document.querySelector('main');
 const menu=document.querySelector('.menu-panel'),grid=menu?.querySelector('.menu-grid');
 if(grid){const sections=[...grid.querySelectorAll(':scope>section')];const find=word=>sections.find(s=>s.querySelector('.eyebrow')?.textContent.includes(word));const contact=grid.querySelector('.menu-end');grid.replaceChildren(...['ACCOMMODATION','LEISURE','DISCOVER','EVENTS'].map(find).filter(Boolean),contact);if(!grid.querySelector('a[href="#/"]'))find('DISCOVER')?.querySelector('.eyebrow').insertAdjacentHTML('afterend','<a class="menu-home-link" href="#/">Homepage</a>');contact?.querySelectorAll('img').forEach(i=>i.remove());}
 function enhance(){
  const path=location.hash.replace(/^#\/?/,'').replace(/\/$/,'');
  const footer=document.querySelector('.footer'),photo=document.querySelector('.footer-photo'),pattern=document.querySelector('.footer-pattern');if(footer&&photo&&pattern&&pattern.nextElementSibling!==footer)footer.before(photo,pattern);
  const patterns=['houndstooth-purple-yellow','stripes-orange-purple','grid-pink','stripes-emerald-purple','diamonds-turquoise'];
  const routeIndex=['about','location','accommodation','accommodation/standard','accommodation/premium','breakfast','spa','events','events/weddings','events/christenings','events/conferences','discoveries','local-products'].indexOf(path);
  document.querySelectorAll('.section-brand-art,.section-pattern').forEach((e,i)=>e.style.setProperty('background-image',`url('/assets/brand/patterns/${patterns[(Math.max(0,routeIndex)+i)%patterns.length]}.webp')`,'important'));
  document.querySelectorAll('.room-gallery-thumbs button').forEach(button=>{if(button.dataset.bound)return;button.dataset.bound='true';button.addEventListener('click',()=>{const gallery=button.closest('.room-photo-gallery'),image=button.querySelector('img');gallery.querySelector('.room-gallery-stage').src=image.src;gallery.querySelector('.room-gallery-stage').alt=image.alt;gallery.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));});});
  if(path)document.querySelectorAll('main h1 em,main h2 em,main h3 em').forEach(e=>e.replaceWith(...e.childNodes));
  window.applyBrandButtons?.();
 }
 new MutationObserver(enhance).observe(main,{childList:true});window.addEventListener('hashchange',enhance);enhance();
})();
