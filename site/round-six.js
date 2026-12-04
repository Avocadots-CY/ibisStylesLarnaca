(() => {
 const main=document.querySelector('main');
 const media='https://static.wixstatic.com/media/';
 function update(){
  const page=document.body.dataset.page;
  if(page==='local-products'){
   const images=main.querySelectorAll('.sweets-mosaic .mosaic-small img');
   const replacements=[['cba4eb_e74ea5bd02b048cb946e72b379f5c12a~mv2.jpg','Handmade traditional Cypriot pasta'],['cba4eb_b65c28870b204b1baa83b7836011fc0b~mv2.jpg','Traditional basket weaving in Cyprus']];
   images.forEach((img,i)=>{const item=replacements[i];if(item&&img.src!==media+item[0]){img.src=media+item[0];img.alt=item[1];}});
  }
  if(page==='discoveries'){
   main.querySelectorAll('.faq-layout details').forEach(detail=>{
    if(!detail.querySelector('summary')?.textContent.includes('Does ibis Styles operate these restaurants?'))return;
    const answer=detail.querySelector('.faq-answer p');
    const copy='The hotel has an arrangement with the featured restaurants to help guests discover local dining in Larnaca. Ask our reception team for details and help planning your visit.';
    if(answer&&answer.textContent!==copy)answer.textContent=copy;
   });
  }
  if(page==='events'){
   [...main.querySelectorAll(':scope>.geo-section')].filter(s=>s.querySelector('h2')?.textContent.trim()==='How to enquire').forEach(s=>{
    const art=s.querySelector('.section-brand-art');
    if(art)art.style.setProperty('background-image',`url("${media}cba4eb_cfb3524b52f0451b8d55628e8c63c052~mv2.png")`,'important');
   });
   main.querySelectorAll('.bottom-cta-card').forEach(card=>{
    if(!card.querySelector('a[href="#/contact"]'))return;
    const img=card.querySelector('img');const src=media+'cba4eb_3dc93f837c5347aa914fd897ca2168a1~mv2.webp';
    if(img&&img.src!==src){img.src=src;img.alt='Colourful bar at ibis Styles Larnaca';}
   });
  }
  if(page?.startsWith('accommodation/'))main.querySelectorAll('.gallery-current-title').forEach(title=>{
   const clean=()=>{const value=title.textContent.replace(/\s*\/\s*\d+\s*$/,'');if(value!==title.textContent)title.textContent=value;};
   if(!title.dataset.cleanRoomTitle){title.dataset.cleanRoomTitle='true';new MutationObserver(clean).observe(title,{childList:true});}clean();
  });
 }
 let queued=false;
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;update();});}
 new MutationObserver(schedule).observe(main,{childList:true});
 window.addEventListener('hashchange',schedule);update();
})();
