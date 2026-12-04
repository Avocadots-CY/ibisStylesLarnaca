(() => {
 const main=document.querySelector('main');
 let observedHero;
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)document.body.classList.toggle('home-hero-visible',entry.isIntersecting);},{threshold:0});
 function update(){
  const hero=main.querySelector('.home-hero');
  if(hero!==observedHero){observer.disconnect();observedHero=hero;document.body.classList.remove('home-hero-visible');if(hero)observer.observe(hero);}
  if(!hero||hero.querySelector('.hero-hotel-photo'))return;
  const image=document.createElement('img');image.className='hero-hotel-photo';
  image.src='https://static.wixstatic.com/media/cba4eb_881886a48ea64810b84ed715d696ed50~mv2.png';
  image.alt='Guest room with a sea-view terrace at ibis Styles Larnaca';
  image.width=1400;image.height=934;image.decoding='async';
  hero.querySelector('.hero-copy-stack').before(image);
 }
 new MutationObserver(update).observe(main,{childList:true});window.addEventListener('hashchange',update);update();
})();
