"""Audit room names, links and complete card photo coverage across breakpoints."""
import asyncio
from playwright.async_api import async_playwright

async def audit():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch()
  page=await browser.new_page()
  errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  await page.goto('http://127.0.0.1:4173/')
  await page.locator('[data-choice="essential"]').click()
  for width,height in [(320,568),(390,844),(820,1180),(851,800),(1024,768),(1280,580),(1440,900),(1920,1080),(2560,1440)]:
   await page.set_viewport_size({'width':width,'height':height})
   for route,selector in [('/', '.home-room-cards'),('/accommodation/index.html','.category-design-grid')]:
    await page.goto('http://127.0.0.1:4173'+route)
    gallery=page.locator(selector);await gallery.scroll_into_view_if_needed()
    photos=gallery.locator('.room-card > img,.category-design-photo > img')
    assert await photos.count()==2
    for photo in await photos.all():
     await photo.scroll_into_view_if_needed()
     await photo.evaluate('e=>e.decode()')
    result=await photos.evaluate_all("""es=>es.map(img=>{
     const r=img.getBoundingClientRect(),p=img.parentElement.getBoundingClientRect();
     const details=img.parentElement.nextElementSibling;
     return {detailsHeight:details?.classList.contains('category-design-copy')?details.getBoundingClientRect().height:0,loaded:img.naturalWidth>0,photoHeight:r.height,frameHeight:p.height,covers:r.left<=p.left+.5&&r.right>=p.right-.5&&r.top<=p.top+.5&&r.bottom>=p.bottom-.5,fit:getComputedStyle(img).objectFit};
    })""")
    assert all(r['loaded'] and r['covers'] and r['photoHeight']>=180 and r['fit']=='cover' for r in result),(width,route,result)
    assert all(r['photoHeight']>=r['detailsHeight']-.5 for r in result),(width,route,result)
    if width>850 or route=='/':assert abs(result[0]['frameHeight']-result[1]['frameHeight'])<1,(width,route,result)
    assert not await page.locator('body').evaluate("e=>/premium/i.test(e.innerText)"),(width,route)
    if width in [390,1280,1920]:await gallery.screenshot(path=f'artifacts/room-cards-{width}-'+('home' if route=='/' else 'accommodation')+'.png')
    if width<=850 and route=='/':
     for toggle in await gallery.locator('.mobile-room-toggle').all():
      await toggle.click();await page.wait_for_timeout(400)
      assert await toggle.get_attribute('aria-expanded')=='true'
     assert await photos.evaluate_all('es=>es.every(e=>e.getBoundingClientRect().height>=e.parentElement.getBoundingClientRect().height-1)')
   print('PASS card image coverage',width,height,flush=True)
  await page.set_viewport_size({'width':1440,'height':1000})
  await page.goto('http://127.0.0.1:4173/')
  routes=await page.evaluate('Object.values(window.ibisRoutes)')
  for route in routes:
   await page.goto('http://127.0.0.1:4173'+route)
   texts=await page.evaluate("({body:document.body.innerText,title:document.title,description:document.querySelector('meta[name=description]').content,labels:[...document.querySelectorAll('img[alt],[aria-label]')].map(e=>e.getAttribute('alt')||e.getAttribute('aria-label')).join(' ')})")
   assert all('premium' not in value.lower() for value in texts.values()),(route,texts)
  await page.goto('http://127.0.0.1:4173/accommodation/index.html')
  superior=page.locator('.category-design-card').filter(has_text='Superior Rooms')
  await superior.get_by_role('link',name='View room',exact=True).click()
  await page.wait_for_url('**/rooms/premium/index.html')
  assert 'Superior' in await page.locator('h1').inner_text()
  assert not errors,errors
  print('PASS room naming on every route, metadata and image labels; Superior room link works')
  await browser.close()

asyncio.run(audit())
