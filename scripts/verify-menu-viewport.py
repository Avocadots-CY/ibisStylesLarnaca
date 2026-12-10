"""Check menu touch targets, conditional scrolling, close clearance and collisions."""
import asyncio
from playwright.async_api import async_playwright
async def run():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch()
  for w,h in [(320,568),(360,640),(375,667),(390,664),(390,844),(430,780),(463,451),(640,360),(820,1180)]:
   page=await browser.new_page(viewport={"width":w,"height":h})
   await page.goto('http://127.0.0.1:4173/')
   await page.locator('[data-choice="essential"]').click()
   await page.locator('.menu-trigger').click();await page.wait_for_timeout(350)
   result=await page.locator('#site-menu').evaluate("""menu=>{
    const close=menu.querySelector('.close-menu'),grid=menu.querySelector('.menu-grid');
    const nodes=[close,...grid.querySelectorAll('section>.eyebrow,section>a,.menu-end>p,.menu-end>a'),...menu.querySelectorAll('.menu-socials>a,:scope>.pinned-booking')];
    const rects=nodes.map(e=>({e,r:e.getBoundingClientRect()}));
    const collisions=[];
    for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
     const a=rects[i],b=rects[j];if(a.e.contains(b.e)||b.e.contains(a.e))continue;
     if(Math.min(a.r.right,b.r.right)>Math.max(a.r.left,b.r.left)+1&&Math.min(a.r.bottom,b.r.bottom)>Math.max(a.r.top,b.r.top)+1)collisions.push([a.e.textContent,b.e.textContent]);
    }
    const scroll=menu.scrollHeight>menu.clientHeight+1;
    const minTap=Math.min(...[...menu.querySelectorAll('a,button')].map(e=>e.getBoundingClientRect().height));
    const clipped=rects.filter(({r})=>r.left<0||r.right>innerWidth+1||(!scroll&&(r.top<0||r.bottom>innerHeight+1))).map(({e,r})=>({text:e.textContent,rect:r.toJSON()}));
    const title=grid.querySelector('section>.eyebrow').getBoundingClientRect();
    const remaining=grid.getBoundingClientRect().bottom-Math.max(...[...grid.children].map(c=>c.getBoundingClientRect().bottom));
    return {minTap,remaining,collisions,clipped,scroll:menu.scrollHeight>menu.clientHeight+1,top:Math.abs(title.top-grid.querySelector('section:nth-child(2)>.eyebrow').getBoundingClientRect().top)<1,height:menu.getBoundingClientRect().height,viewport:innerHeight};
   }""")
   await page.screenshot(path=f'artifacts/menu-fit-{w}-{h}.png')
   print(w,h,result,flush=True)
   assert not result['collisions'] and not result['clipped'] and result['top'] and result['minTap']>=44,(w,h,result)
   if h>=844: assert not result['scroll'] and -4<=result['remaining']<=4,(w,h,result)
   if h<=568: assert result['scroll'],(w,h,result)
   if result['scroll']:
    await page.locator('#site-menu').evaluate('e=>e.scrollTop=e.scrollHeight')
    book=await page.locator('#site-menu>.pinned-booking').bounding_box()
    assert book['y']>=0 and book['y']+book['height']<=h,(w,h,book)
   await page.locator('.close-menu').click()
   await page.close()
  await browser.close()
asyncio.run(run())
