"""Exercise gallery overlays, shared menu links and responsive geometry locally."""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

async def run():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        for width, height in [(1440,1000),(390,844),(320,568)]:
            page = await browser.new_page(viewport={"width":width,"height":height},has_touch=width<850)
            errors=[]
            page.on("pageerror",lambda error: errors.append(str(error)))
            for route in ["/","/rooms/standard/index.html","/rooms/premium/index.html","/events/weddings/index.html","/events/christenings/index.html","/events/conferences/index.html"]:
                await page.goto("http://127.0.0.1:4173"+route)
                await page.locator(".gallery-expand").first.wait_for()
                for trigger in await page.locator(".gallery-expand").all():
                    await trigger.click()
                    modal=page.locator(".gallery-viewer[open]")
                    await modal.wait_for()
                    await page.wait_for_function("document.querySelector('.gallery-viewer img').naturalWidth > 0 && !document.querySelector('.gallery-viewer').hasAttribute('aria-busy')")
                    assert await modal.evaluate("e=>getComputedStyle(e,'::backdrop').backdropFilter.includes('blur')")
                    assert await modal.locator('img').evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1&&getComputedStyle(e).objectFit==='contain'}")
                    initial=await modal.locator('[role=status]').inner_text()
                    await modal.get_by_role('button',name='Next image',exact=True).click()
                    await page.wait_for_function("!document.querySelector('.gallery-viewer').hasAttribute('aria-busy')")
                    assert initial!=await modal.locator('[role=status]').inner_text()
                    await page.keyboard.press('ArrowLeft')
                    await page.wait_for_function("!document.querySelector('.gallery-viewer').hasAttribute('aria-busy')")
                    assert initial==await modal.locator('[role=status]').inner_text()
                    await page.screenshot(path=f"artifacts/gallery-{width}.png")
                    await page.keyboard.press('Escape')
                    await modal.wait_for(state='hidden')
                    assert await trigger.evaluate('e=>document.activeElement===e')
                    await page.wait_for_function("document.documentElement.style.overflow !== 'hidden'")
                assert not errors,errors
                print(f"PASS gallery {width} {route}")
            await page.goto('http://127.0.0.1:4173/')
            await page.locator('.menu-trigger').click()
            contact=page.locator('.mobile-menu-contact')
            await contact.wait_for()
            assert await contact.evaluate("e=>getComputedStyle(e).textTransform==='uppercase'")
            links=page.locator('a[href="https://maps.app.goo.gl/tvhe2LdrdzYQLDJb8"]')
            assert await links.count()==2,await links.count()
            print(f"PASS menu and footer {width}")
            await page.close()
        await browser.close()

asyncio.run(run())
