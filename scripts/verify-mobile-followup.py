"""Check requested mobile footer, menu, dining gallery and zoom placement."""
import asyncio
from playwright.async_api import async_playwright

async def run():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch()
  for width,height in [(320,568),(390,844),(820,1180)]:
   page=await browser.new_page(viewport={"width":width,"height":height})
   errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
   await page.goto('http://127.0.0.1:4173/')
   await page.locator('[data-choice="essential"]').click()
   await page.locator('.menu-trigger').click()
   fonts=await page.locator('.menu-grid a,.menu-end p:not(.eyebrow)').evaluate_all("es=>es.map(e=>({text:e.textContent,size:getComputedStyle(e).fontSize}))")
   assert all(e['size']=='16px' for e in fonts),fonts
   await page.keyboard.press('Escape')
   await page.wait_for_timeout(350)
   cells=page.locator('.footer-main>.footer-contact')
   assert await cells.count()==5
   for cell in await cells.all():
    assert await cell.locator(':scope>:nth-child(3)').evaluate("e=>getComputedStyle(e).marginTop==='12px'")
   socials=page.locator('.footer-social-contact .social-links>a')
   social_boxes=[await e.bounding_box() for e in await socials.all()]
   assert abs(social_boxes[1]['y']-social_boxes[0]['y']-24)<1,social_boxes
   await page.locator('.footer-main').screenshot(path=f'artifacts/footer-followup-{width}.png')
   await page.goto('http://127.0.0.1:4173/location/index.html')
   card=page.locator('.section-brand-card').first
   box=await card.bounding_box();assert abs(box['width']-box['height'])<1,box
   await card.screenshot(path=f'artifacts/location-square-{width}.png')
   for route in ['/', '/rooms/standard/index.html','/rooms/premium/index.html','/events/weddings/index.html','/events/christenings/index.html','/events/conferences/index.html','/discoveries/index.html']:
    await page.goto('http://127.0.0.1:4173'+route)
    gallery=page.locator('.unified-gallery:visible').first
    await gallery.wait_for()
    stage=await gallery.locator('.gallery-stage').bounding_box()
    zoom=await gallery.locator('.gallery-zoom').bounding_box()
    right=await gallery.locator('[data-gallery-step="1"]').bounding_box()
    assert zoom['y']>=stage['y']+stage['height']-1,(route,stage,zoom)
    assert abs(zoom['x']+zoom['width']-right['x']-right['width'])<1,(zoom,right)
    assert zoom['y']+zoom['height']<right['y'],(zoom,right)
    await gallery.locator('.gallery-zoom').click()
    await page.locator('.gallery-viewer[open]').wait_for()
    await page.get_by_role('button',name='Close image gallery',exact=True).click()
    await page.wait_for_function("!document.querySelector('.gallery-viewer').open")
    if route=='/discoveries/index.html':
     assert await page.locator('.dining-desktop-selector').is_hidden()
     assert await gallery.locator('.gallery-thumb').count()==8
     await gallery.scroll_into_view_if_needed()
     for thumb in await gallery.locator('.gallery-thumb').all():
      await thumb.click()
      await page.wait_for_function("e=>e.getAttribute('aria-pressed')==='true'",arg=await thumb.element_handle())
      await page.wait_for_timeout(200)
      assert await gallery.locator('.gallery-main-image:not(.gallery-outgoing)').is_visible()
      imagebox=await gallery.locator('.gallery-main-image:not(.gallery-outgoing)').bounding_box()
      thumbbox=await thumb.bounding_box()
      assert imagebox['y']>=60 and imagebox['y']+imagebox['height']<=height,(imagebox,height)
      assert thumbbox['y']+thumbbox['height']<=height,(thumbbox,height)
     await page.wait_for_timeout(650)
     await gallery.screenshot(path=f'artifacts/dining-mobile-{width}.png')
    assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
   assert not errors,errors
   print(f'PASS mobile followup {width}')
   await page.close()
  page=await browser.new_page(viewport={"width":1440,"height":1000})
  await page.goto('http://127.0.0.1:4173/discoveries/index.html')
  assert await page.locator('.dining-desktop-selector').is_visible()
  assert await page.locator('.mobile-dining-gallery').is_hidden()
  await page.locator('[data-dining-src]').nth(1).click()
  await page.wait_for_function("document.querySelector('#dining-photo-panel figcaption').textContent==='Kyma by the Beach'")
  print('PASS desktop dining preserved')
  await browser.close()
asyncio.run(run())
