"""Check history restoration and collision-free mobile menu flow."""
import asyncio
from playwright.async_api import async_playwright

async def run():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch()
  for width,height in [(320,568),(390,844),(430,780),(640,360),(820,1180)]:
   page=await browser.new_page(viewport={"width":width,"height":height},has_touch=True)
   await page.goto('http://127.0.0.1:4173/')
   await page.locator('[data-choice="essential"]').click()
   button=page.locator('.home-room-cards .room-card').first.locator('.room-view-button')
   await button.scroll_into_view_if_needed()
   await page.wait_for_timeout(200)
   before=await page.evaluate("({y:scrollY})")
   await button.click()
   assert before and before['y']>300,before
   await page.wait_for_url('**/rooms/standard/index.html')
   await page.wait_for_timeout(300)
   await page.go_back()
   await page.wait_for_timeout(600)
   actual=await page.evaluate('scrollY')
   assert abs(actual-before['y'])<8,(width,before,actual)
   await page.locator('.menu-trigger').click()
   await page.wait_for_timeout(400)
   result=await page.locator('#site-menu').evaluate("""menu=>{
    const rect=e=>e.getBoundingClientRect();
    const social=menu.querySelector(':scope>.menu-socials'),book=menu.querySelector(':scope>.pinned-booking'),grid=menu.querySelector('.menu-grid');
    const overlaps=[];
    const content=[...grid.querySelectorAll('section>a,section>.eyebrow,.menu-end>a,.menu-end>p')];
    for(let i=0;i<content.length;i++)for(let j=i+1;j<content.length;j++){
     if(content[i].contains(content[j])||content[j].contains(content[i]))continue;
     const a=rect(content[i]),b=rect(content[j]);
     if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)overlaps.push([content[i].textContent,content[j].textContent]);
    }
    return {overlaps,headings:[...grid.querySelectorAll('section>.eyebrow')].map(e=>parseFloat(getComputedStyle(e).fontSize)),items:[...grid.querySelectorAll('section>a')].map(e=>parseFloat(getComputedStyle(e).fontSize)),flow:rect(social).top>=rect(grid).bottom+8&&rect(book).top>=rect(grid).bottom+8&&Math.abs(rect(book).top+rect(book).height/2-rect(social).top-rect(social).height/2)<4,width:menu.scrollWidth<=menu.clientWidth+1,scroll:menu.scrollHeight>=menu.clientHeight};
   }""")
   assert not result['overlaps'],(width,result)
   assert min(result['headings'])>=max(result['items']),(width,result)
   assert result['flow'] and result['width'],(width,result)
   await page.locator('#site-menu').evaluate('e=>e.scrollTop=e.scrollHeight')
   await page.screenshot(path=f'artifacts/menu-flow-{width}.png')
   print('PASS mobile history and menu',width)
   await page.close()
  await browser.close()
asyncio.run(run())
