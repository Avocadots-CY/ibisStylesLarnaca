"""Local regression checks for the December 9 mobile changes; requires Playwright."""
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(tempfile.mkdtemp(prefix='ibis-mobile-dec9-'))
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={'width': 390, 'height': 844}, has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in [320, 390, 820]:
        page.set_viewport_size({'width': width, 'height': 844})
        page.goto('http://127.0.0.1:4173/', wait_until='domcontentloaded')
        page.wait_for_timeout(500)
        if page.locator('.privacy-banner').is_visible():
            page.locator('[data-choice="essential"]').click()
        hero = page.evaluate('''() => {
          const s=document.querySelector('.hero-sticker').getBoundingClientRect();
          const p=document.querySelector('.hero-purple-panel').getBoundingClientRect();
          return {gap:p.top-s.bottom,kicker:getComputedStyle(document.querySelector('.hero-panel-kicker')).fontSize};
        }''')
        assert hero['gap'] >= 24 and hero['kicker'] == '11px', hero
        for i in range(2):
            card = page.locator('.room-card').nth(i)
            button = page.locator('.mobile-room-toggle').nth(i)
            assert card.locator('.room-hover-content').get_attribute('aria-hidden') == 'true'
            assert card.locator('.room-meta').evaluate('e=>getComputedStyle(e).visibility') == 'hidden'
            assert card.locator('.room-front h3').evaluate('e=>parseFloat(getComputedStyle(e).fontSize)') >= 30
            assert card.locator('.room-front h3 em').evaluate('e=>parseFloat(getComputedStyle(e).fontSize)') >= 30
            card.hover()
            assert card.locator('.room-hover-content').evaluate('e=>getComputedStyle(e).opacity') == '0'
            button.click()
            assert button.get_attribute('aria-expanded') == 'true'
            assert card.locator('.room-meta').evaluate('e=>getComputedStyle(e).visibility') == 'visible'
            spacing = card.evaluate('''e => {
              const d=e.querySelector('.room-hover-content').getBoundingClientRect();
              const f=e.querySelector('.room-front').getBoundingClientRect();
              return {gap:f.top-d.bottom,height:e.offsetHeight};
            }''')
            assert spacing['gap'] >= 24, spacing
            if width == 390:
                card.locator('..').screenshot(path=str(out / ('room-open-' + str(i) + '.png')))
            button.click()
            assert card.locator('.room-hover-content').get_attribute('aria-hidden') == 'true'
            assert card.locator('.room-meta').evaluate('e=>getComputedStyle(e).visibility') == 'hidden'
        if width == 390:
            page.locator('.home-hero').screenshot(path=str(out / 'hero.png'))
            page.locator('.home-location-photo').screenshot(path=str(out / 'home-slogan.png'))
            page.locator('.footer-bottom').screenshot(path=str(out / 'footer.png'))
        lefts = page.locator('.footer-bottom').evaluate('e=>[...e.children].map(c=>Math.round(c.getBoundingClientRect().left))')
        assert len(set(lefts)) == 1, lefts
        routes = page.evaluate('Object.keys(window.ibisRoutes)')
        for route in routes:
            page.goto('http://127.0.0.1:4173/#/' + route, wait_until='domcontentloaded')
            page.wait_for_timeout(150)
            cards = page.locator('[data-mobile-brand]').evaluate_all('''nodes => nodes.map(e => {
              const r=e.getBoundingClientRect(),t=e.querySelector('strong,.mobile-brand-title');
              const k=e.querySelector('.eyebrow,.mobile-brand-kicker');
              return {width:r.width,height:r.height,square:e.classList.contains('mosaic-brand'),font:getComputedStyle(t).fontSize,
                overflow:e.scrollHeight>e.clientHeight,
                gap:k?t.getBoundingClientRect().top-k.getBoundingClientRect().bottom:null};
            })''')
            for card in cards:
                expected_height = min(400, width - 64) if card['square'] else 400
                assert abs(card['height'] - expected_height) < 1 and abs(card['width'] - min(400, width - 64)) < 1 and card['font'] == '34px' and not card['overflow'], (width, route, card)
                if card['gap'] is not None:
                    assert card['gap'] >= 30, (width, route, card)
            for title in page.locator('.unified-gallery .gallery-current-title').all():
                info = title.evaluate('''e => {
                  const r=e.getBoundingClientRect(),s=e.closest('.gallery-stage').getBoundingClientRect();
                  return {left:r.left-s.left,top:r.top-s.top,clipped:e.scrollWidth>e.clientWidth};
                }''')
                assert info['left'] == 12 and info['top'] == 12 and not info['clipped'], info
            if width == 390 and route == 'breakfast':
                page.locator('.mosaic-main').first.screenshot(path=str(out / 'food-slogan.png'))
        print('Passed mobile width', width, 'across', len(routes), 'routes', flush=True)
    page.set_viewport_size({'width': 1440, 'height': 1000})
    page.goto('http://127.0.0.1:4173/', wait_until='domcontentloaded')
    page.wait_for_timeout(200)
    assert page.locator('.mobile-room-toggle').count() == 0
    assert page.locator('.home-room-cards > a.room-card').count() == 2
    assert page.locator('.gallery-stage-bottom > .gallery-current-title').count() > 0
    assert not errors, errors
    browser.close()
print('Passed desktop restoration. Evidence:', out, flush=True)
