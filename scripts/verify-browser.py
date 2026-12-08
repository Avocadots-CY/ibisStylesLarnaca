"""Focused local browser regression checks. Requires Playwright/Chromium and preview :4173."""
import asyncio
import json
import re
import tempfile
from pathlib import Path
from playwright.async_api import async_playwright

BASE = 'http://127.0.0.1:4173'

async def run():
    out = Path(tempfile.mkdtemp(prefix='ibis-qc-fixes-'))
    findings = {'pages': [], 'layouts': [], 'errors': []}
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        context = await browser.new_context(viewport={'width': 1440, 'height': 1000})
        page = await context.new_page()
        page.on('pageerror', lambda error: findings['errors'].append(str(error)))
        await page.goto(BASE, wait_until='domcontentloaded')
        routes = await page.evaluate('window.ibisRoutes')
        await page.locator('[data-choice="essential"]').click()
        titles = set()
        for route, url in routes.items():
            response = await page.goto(BASE + url, wait_until='domcontentloaded')
            await page.wait_for_timeout(250)
            source = await response.text()
            title = await page.title()
            row = {'route': route, 'status': response.status, 'title': title,
                   'h1': await page.locator('main h1').count(),
                   'canonical': await page.locator('link[rel="canonical"]').get_attribute('href')}
            assert response.status == 200 and row['h1'] == 1, row
            assert title not in titles, ('Duplicate title', title)
            assert not re.search(r'http-equiv="refresh"|Design Preview', source), url
            assert '<main' in source and '<meta property="og:image"' in source, url
            titles.add(title)
            findings['pages'].append(row)
        for width in [390, 820, 1440]:
            await page.set_viewport_size({'width': width, 'height': 1000})
            for url in ['/', '/breakfast/index.html', '/rooms/premium/index.html', '/local-products/index.html']:
                await page.goto(BASE + url, wait_until='domcontentloaded')
                await page.wait_for_timeout(700)
                row = await page.evaluate('''() => ({
                  width: innerWidth, path: location.pathname,
                  overflow: document.documentElement.scrollWidth > innerWidth,
                  menuHeight: document.querySelector('.menu-trigger').getBoundingClientRect().height,
                  mosaics: [...document.querySelectorAll('.mosaic-main')].map(e => {
                    const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width};
                  })
                })''')
                assert not row['overflow'] and row['menuHeight'] >= 44, row
                assert all(item['left'] >= -1 and item['right'] <= width + 1 for item in row['mosaics']), row
                gallery = page.locator('.unified-gallery').first
                if await gallery.count():
                    await gallery.scroll_into_view_if_needed()
                    await page.wait_for_timeout(500)
                    geometry = await gallery.evaluate('''e => {
                      const stage=e.querySelector('.gallery-stage').getBoundingClientRect();
                      const buttons=e.querySelector('.gallery-controls').getBoundingClientRect();
                      return {gap:stage.bottom-buttons.bottom, widths:[...e.querySelectorAll('.gallery-controls button')].map(b=>b.getBoundingClientRect().width)};
                    }''')
                    assert abs(geometry['gap']) <= 1 and min(geometry['widths']) >= 44, geometry
                    old = await gallery.locator('.gallery-counter').inner_text()
                    await gallery.locator('[data-gallery-step="1"]').click()
                    await page.wait_for_function("old => document.querySelector('.unified-gallery .gallery-counter').textContent !== old", arg=old, timeout=20000)
                if width == 390 and url == '/breakfast/index.html':
                    await page.locator('.mosaic-main').first.screenshot(path=str(out / 'mobile-dining.png'))
                findings['layouts'].append(row)
                print('Checked layout:', width, url, flush=True)
        await context.close()
        context = await browser.new_context()
        page = await context.new_page()
        map_requests = []
        page.on('request', lambda request: map_requests.append(request.url) if 'tile.openstreetmap.org' in request.url else None)
        await page.goto(BASE + '/location/index.html', wait_until='domcontentloaded')
        await page.wait_for_timeout(500)
        assert await page.locator('.privacy-banner').is_visible()
        assert not await page.locator('iframe[data-map-src]').get_attribute('src')
        assert not map_requests
        await page.locator('[data-choice="essential"]').click()
        await page.reload(wait_until='domcontentloaded')
        assert await page.locator('.privacy-banner').is_hidden()
        assert not await page.locator('iframe[data-map-src]').get_attribute('src')
        await page.locator('.privacy-reopen').click()
        await page.locator('.privacy-dialog [name="maps"]').check()
        await page.locator('.privacy-dialog button[value="save"]').click()
        await page.wait_for_timeout(2000)
        assert 'hotel-map.html' in await page.locator('iframe[data-map-src]').get_attribute('src')
        await page.reload(wait_until='domcontentloaded')
        assert await page.locator('.privacy-banner').is_hidden()
        assert 'hotel-map.html' in await page.locator('iframe[data-map-src]').get_attribute('src')
        await page.locator('.privacy-reopen').click()
        await page.locator('.privacy-dialog [name="maps"]').uncheck()
        await page.locator('.privacy-dialog button[value="save"]').click()
        await page.wait_for_function("!document.querySelector('iframe[data-map-src]').getAttribute('src')")
        findings['privacy'] = 'Fresh choice, essential-only persistence, map enable persistence and withdrawal passed'
        assert not findings['errors'], findings['errors']
        await browser.close()
    (out / 'verification.json').write_text(json.dumps(findings, indent=2), encoding='utf-8')
    print('Passed:', len(findings['pages']), 'direct pages,', len(findings['layouts']), 'responsive layouts, privacy controls, gallery navigation. Evidence:', out)

asyncio.run(run())
