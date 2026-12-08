(() => {
 const selector='main .text-link,.button,.map-directions,.gallery-controls button,.footer-newsletter button,.contact-form button[type="submit"],.panel-submit,.home-room-cards i,.home-guide-grid i,.pinned-booking';
 const rgb=c=>(c.match(/[\d.]+/g)||[]).slice(0,3).map(Number);
 const opaque=c=>c!=='transparent'&&c!=='rgba(0, 0, 0, 0)';
 function behind(button){
  const r=button.getBoundingClientRect();const x=Math.min(innerWidth-2,Math.max(1,r.right+3)),y=Math.min(innerHeight-2,Math.max(1,r.top+r.height/2));
  if(r.top>=0&&r.top<innerHeight){for(const el of document.elementsFromPoint(x,y)){if(el===button||button.contains(el))continue;const c=getComputedStyle(el).backgroundColor;if(opaque(c))return c;}}
  for(let el=button.parentElement;el;el=el.parentElement){const c=getComputedStyle(el).backgroundColor;if(opaque(c))return c;}return 'rgb(255,255,255)';
 }
 function styleButton(el){
  if(el.matches('.gallery-controls button')){el.style.removeProperty('background');el.style.removeProperty('color');el.style.setProperty('box-shadow','none','important');return;}
  const roomLink = el.dataset.ibisHref || el.getAttribute("href");
  const roomType = document.body.dataset.page === "accommodation" && (el.closest(".category-design-card,.comparison-labels") || el.closest("[data-room-type-cta]")) && (roomLink?.endsWith("/standard") ? "standard" : roomLink?.endsWith("/premium") ? "premium" : null);
  if (roomType) {
    const fill = roomType === "standard" ? "var(--emerald)" : "var(--yellow)";
    const accent = roomType === "standard" ? "var(--yellow)" : "var(--purple)";
    el.dataset.ctaVariant = roomType;
    for (const [key, value] of Object.entries({background:fill,color:accent,"box-shadow":"4px 4px 0 " + accent})) el.style.setProperty(key,value,"important");
    return;
  }
  const c=rgb(behind(el));const purple=c.length===3&&c[0]>65&&c[0]<190&&c[1]<70&&c[2]>90;
  // Use primary everywhere except where purple accents collide with the surface.
  if(el.matches('.footer-newsletter button')){el.style.setProperty('background','transparent','important');el.style.setProperty('color','white','important');el.style.setProperty('box-shadow','none','important');el.style.setProperty('border','0','important');el.style.setProperty('border-bottom','1px solid white','important');return;}
  const custom=el.closest('.home-new-links article:last-child');const forcePrimary=el.closest('.about-resort-feature');const variant=custom?'yellow-teal':forcePrimary?'primary':purple?'dark-teal':'primary';const fill=(custom||forcePrimary)?'var(--yellow)':purple?'var(--emerald)':'var(--yellow)',accent=custom?'var(--emerald)':forcePrimary?'var(--purple)':purple?'var(--yellow)':'var(--purple)';el.dataset.ctaVariant=variant;
  for(const [k,v]of Object.entries({background:fill,color:accent,'box-shadow':`4px 4px 0 ${accent}`,border:'0','text-align':'center','justify-content':'center','align-items':'center'}))el.style.setProperty(k,v,'important');
  el.style.setProperty('--button-fill',fill);el.style.setProperty('--button-text',accent);el.style.setProperty('--button-shadow',accent);el.style.setProperty('--button-hover-fill',fill);el.style.setProperty('--button-hover-text',accent);
 }
 function apply(){document.querySelectorAll(selector).forEach(styleButton);}
 let frame;function onScroll(){if(frame)return;frame=requestAnimationFrame(()=>{frame=null;document.querySelectorAll('.pinned-booking,.hero-book').forEach(styleButton);});}
 window.applyBrandButtons=apply;new MutationObserver(apply).observe(document.querySelector('main'),{childList:true});window.addEventListener('hashchange',apply);window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',apply);apply();
})();