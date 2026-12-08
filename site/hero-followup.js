(() => {
 const main=document.querySelector('main');
 let observedHero;
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)document.body.classList.toggle('home-hero-visible',entry.isIntersecting);},{threshold:0});
 function update(){
  const hero=main.querySelector('.home-hero');
  if(hero!==observedHero){observer.disconnect();observedHero=hero;document.body.classList.remove('home-hero-visible');if(hero)observer.observe(hero);}
 }
 new MutationObserver(update).observe(main,{childList:true});window.addEventListener('hashchange',update);update();
})();
