(() => {
 const icon = type => `<span class="social-icon" aria-hidden="true">${type==='Instagram'?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r=".7" fill="currentColor" stroke="none"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 21v-8h3l.5-4h-3.5V7c0-1.3.5-2 2-2H18V2.5a18 18 0 0 0-2.4-.2C12.7 2.3 11 4 11 7v2H8v4h3v8"/></svg>'}</span>`;
 // Profile URLs are configured only once the hotel supplies its official accounts.
 const socialUrls={Instagram:'https://www.instagram.com/ibisstylesfinikoudesbeach/',Facebook:'https://www.facebook.com/p/Ibis-Styles-Larnaca-Finikoudes-Beach-Hotel-61592823535185/'};
 const socials = (labels=true) => ['Instagram','Facebook'].map(name => `<a href="${socialUrls[name]}" target="_blank" rel="noopener" aria-label="${name}">${icon(name,labels?'footer':'menu')}${labels?name:''}</a>`).join('');
 const footer = document.querySelector('.footer-main');
 footer.querySelector('.footer-lower').insertAdjacentHTML('beforebegin',`<div class="footer-contact footer-social-contact"><span class="contact-icon" aria-hidden="true">${icon('Instagram')}</span><p class="eyebrow">FOLLOW US</p><div class="social-links" id="social-links">${socials()}</div></div>`);
 document.querySelector('.footer-social')?.remove();
 const shareIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg>';
 footer.querySelector('.footer-social-contact .contact-icon').innerHTML=shareIcon;
 footer.querySelector('.footer-contact:first-child .contact-icon').innerHTML='';
 const menu = document.querySelector('.menu-panel');
 const grid = menu.querySelector('.menu-grid');
 const sections = [...grid.querySelectorAll(':scope > section')];
 const exploreSection=grid.querySelector('a[href="#/local-products"]')?.closest('section');
 const contact = grid.querySelector('.menu-end');
 contact.querySelectorAll('form,.button,.socials').forEach(el=>el.remove());
 [...contact.querySelectorAll('.eyebrow')].slice(1).forEach(el=>el.remove());
 grid.replaceChildren(...sections,contact);
 menu.insertAdjacentHTML('beforeend',`<div class="menu-socials">${socials(false)}</div>`);
 const pinned=document.querySelector('.pinned-booking');
 const updatePinned=()=>{const open=menu.classList.contains('open');(open?menu:document.body).append(pinned);pinned.inert=false;};
 new MutationObserver(updatePinned).observe(menu,{attributes:true,attributeFilter:['aria-hidden']});updatePinned();
 document.addEventListener('click',event=>{if(event.target.closest('[data-social]')){event.preventDefault();const toast=document.querySelector('.toast');toast.textContent='Official social profile links are awaiting confirmation.';toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),3500);}});
 const newsletter=document.querySelector('.footer-newsletter form');
 newsletter.removeAttribute('data-demo-form');newsletter.setAttribute('action','/api/newsletter');newsletter.setAttribute('method','post');
 const sendButton=newsletter.querySelector('button');sendButton.setAttribute('aria-label','Sign me up');sendButton.innerHTML='<span>SIGN ME UP</span>';sendButton.classList.add('text-link');
 const email=newsletter.querySelector('input');email.name='email';email.required=true;email.autocomplete='email';email.maxLength=254;
 newsletter.insertAdjacentHTML('afterend','<p class="newsletter-status" role="status" aria-live="polite"></p>');
 newsletter.addEventListener('submit',async event=>{
  event.preventDefault();if(!newsletter.reportValidity())return;
  const button=newsletter.querySelector('button');const status=document.querySelector('.newsletter-status');button.disabled=true;status.textContent='Saving your signup…';
  try{const response=await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.value})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Please try again.');status.textContent='You’re on the list. Thank you for signing up!';newsletter.reset();}
  catch(error){status.textContent='We couldn’t save your signup. '+error.message;}
  finally{button.disabled=false;}
 });
 const running=new WeakMap();
 const animate=(details,open)=>{
  running.get(details)?.cancel();
  const start=details.getBoundingClientRect().height;
  details.open=true;details.dataset.expanded=String(open);
  const target=open?details.scrollHeight:details.querySelector('summary').getBoundingClientRect().height+parseFloat(getComputedStyle(details).paddingTop)+parseFloat(getComputedStyle(details).paddingBottom)+parseFloat(getComputedStyle(details).borderTopWidth)+parseFloat(getComputedStyle(details).borderBottomWidth);
  const motion=details.animate({height:[start+'px',target+'px']},{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:240,easing:'cubic-bezier(.25,.8,.25,1)'});
  running.set(details,motion);motion.onfinish=()=>{details.open=open;running.delete(details);};
 };
 // Keep filled actions distinct from the surface behind them, including hover.
 const ensureButtonContrast=()=>window.applyBrandButtons?.();
 const initFaq=()=>{
  ensureButtonContrast();
  const home=document.querySelector('.home-faq');
  if(home && !home.querySelector('.faq-heading')){
    const left=document.createElement('div');left.className='faq-heading';left.append(home.querySelector('h2'));left.insertAdjacentHTML('beforeend','<a class="text-link" href="#/faqs">View all FAQs</a>');home.prepend(left);
  }
  document.querySelectorAll('.editorial:has(>.faq-section)').forEach(section=>section.classList.add('faq-layout'));

  document.querySelectorAll('.home-faq-list details,.faq-section details').forEach(details=>{
   if(details.querySelector('.faq-answer'))return;
   const summary=details.querySelector('summary');const answer=document.createElement('div');answer.className='faq-answer';
   [...details.childNodes].filter(node=>node!==summary).forEach(node=>answer.append(node));details.append(answer);details.dataset.expanded=String(details.open);
  });
 };
 document.addEventListener('click',event=>{
  const summary=event.target.closest('.home-faq-list summary,.faq-section summary');if(!summary)return;
  event.preventDefault();const details=summary.parentElement;const open=details.dataset.expanded!=='true';
  if(open)document.querySelectorAll('.home-faq-list details[data-expanded="true"],.faq-section details[data-expanded="true"]').forEach(other=>{if(other!==details)animate(other,false);});
  animate(details,open);
 });
 new MutationObserver(initFaq).observe(document.querySelector('main'),{childList:true});initFaq();
})();
