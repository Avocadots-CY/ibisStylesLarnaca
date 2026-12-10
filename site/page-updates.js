(() => {
 const main=document.querySelector('main');
 const enhance=()=>{
  const path=window.ibisRoute();document.body.dataset.page=path||'home';
  document.querySelectorAll('.menu-panel a,.footer-links a').forEach(a=>{if(['#/gallery','#/places-of-interest','#/sports-and-activities'].includes(a.getAttribute('href')))a.remove();else if(a.textContent.trim()==='General FAQs')a.textContent='FAQs';});
  const footer=document.querySelector('.footer'),pattern=document.querySelector('.footer-pattern'),photo=footer?.querySelector('.footer-photo');if(pattern&&photo&&photo.nextElementSibling!==pattern)photo.after(pattern);
  if(path==='breakfast')document.querySelectorAll('.design-mosaic .mosaic-brand span').forEach(e=>e.innerHTML='FOOD IS<br>MOOD.');
  document.querySelectorAll('.faq-index').forEach(e=>e.remove());
  const buttons=[...document.querySelectorAll('[data-dining-src]')];
  const tabList=buttons[0]?.closest('[role="tablist"]');
  if(tabList)tabList.setAttribute('aria-orientation',matchMedia('(max-width: 850px)').matches?'horizontal':'vertical');
  buttons.forEach((b,i)=>{if(b.dataset.bound)return;b.dataset.bound='true';const select=async()=>{const panel=document.getElementById('dining-photo-panel');
const ticket=String(Number(panel.dataset.transitionTicket||0)+1);panel.dataset.transitionTicket=ticket;
const preload=new Image();preload.src=b.dataset.diningSrc;try{await preload.decode();}catch{return;}
if(panel.dataset.transitionTicket!==ticket||!panel.isConnected)return;
const photo=panel.querySelector('img');panel.querySelectorAll('.dining-outgoing').forEach(e=>e.remove());
if(photo.src!==preload.src&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const old=photo.cloneNode();old.className='dining-outgoing';old.alt='';old.setAttribute('aria-hidden','true');photo.after(old);old.animate({opacity:[1,0]},{duration:550,easing:'ease-in-out'}).onfinish=()=>old.remove();photo.animate({opacity:[0,1],transform:['translateX(20px) scale(1.025)','translateX(0) scale(1)']},{duration:600,easing:'cubic-bezier(.22,1,.36,1)'});}
photo.src=preload.src;panel.querySelector('img').alt=b.dataset.diningAlt;panel.querySelector('figcaption').textContent=b.textContent;panel.setAttribute('aria-labelledby',b.id);buttons.forEach(other=>{other.setAttribute('aria-selected',String(other===b));other.tabIndex=other===b?0:-1;});};b.addEventListener('click',select);b.addEventListener('keydown',e=>{const horizontal=matchMedia('(max-width: 850px)').matches;const forward=horizontal?'ArrowRight':'ArrowDown';const backward=horizontal?'ArrowLeft':'ArrowUp';if(![forward,backward,'Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key===forward?1:-1)+buttons.length)%buttons.length;buttons[n].focus();buttons[n].click();});});
  requestShadow();
 };
 let frame;
 function requestShadow(){window.applyBrandButtons?.();}

 new MutationObserver(enhance).observe(main,{childList:true});window.addEventListener('hashchange',enhance);window.addEventListener('resize',enhance);enhance();
})();
