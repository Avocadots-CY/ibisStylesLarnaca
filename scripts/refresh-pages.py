"""Refresh crawlable page HTML from the existing local preview (port 4173).

Requires Python Playwright and its Chromium browser. Run after changing page
content or templates, before check/build. Does not connect to or publish Wix.
"""
import asyncio
import html
import json
import re
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
ORIGIN = 'https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com'
MAIN = re.compile(r'(<main\b[^>]*>)(.*?)(</main>)', re.S)

def metadata(source, title, description, canonical, image, noindex=False):
    source = re.sub(r'<title>.*?</title>', '<title>' + html.escape(title) + '</title>', source, count=1, flags=re.S)
    source = re.sub(r'<meta name="description"[^>]*>', '<meta name="description" content="' + html.escape(description, quote=True) + '">', source, count=1)
    source = re.sub(r'<(?:link\b[^>]*rel="canonical"|meta\b[^>]*(?:property="og:[^"]+"|name="twitter:card"))[^>]*>', '', source)
    tags = '<link rel="canonical" href="' + canonical + '">'
    for prop, value in {'title': title, 'description': description, 'url': canonical, 'image': image, 'type': 'website'}.items():
        tags += '<meta property="og:' + prop + '" content="' + html.escape(value, quote=True) + '">'
    tags += '<meta name="twitter:card" content="summary_large_image">'
    if noindex:
        source = source.replace('name="robots" content="index,follow"', 'name="robots" content="noindex,follow"')
    return source.replace('</head>', tags + '</head>', 1)

async def run():
    original = (SITE / 'index.html').read_text(encoding='utf-8')
    home = MAIN.search(original).group(2)
    # Regenerating never nests or duplicates the inert home source.
    original = re.sub(r'<template id="ibis-home-source">.*?</template>', '', original, flags=re.S)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        page = await browser.new_page(viewport={'width': 1440, 'height': 1000})
        page.on('pageerror', lambda error: print('Browser error:', error, flush=True))
        await page.goto('http://127.0.0.1:4173/', wait_until='domcontentloaded')
        await page.wait_for_function('window.ibisRoutes && window.ibisDesign', timeout=5000)
        routes = await page.evaluate('window.ibisRoutes')
        for route, url in routes.items():
            await page.goto('http://127.0.0.1:4173/#/' + route, wait_until='domcontentloaded')
            await page.wait_for_timeout(650)
            data = await page.evaluate('''() => ({
              title: document.title,
              description: document.querySelector('meta[name="description"]').content,
              main: document.querySelector('main').innerHTML,
              image: document.querySelector('meta[property="og:image"]').content
            })''')
            result = metadata(original, data['title'], data['description'], ORIGIN + url, data['image'])
            if route:
                result = MAIN.sub(lambda match: match.group(1) + data['main'] + match.group(3), result, count=1)
                home_data = json.dumps(home).replace('<', '\\u003c')
                result = result.replace('</main>', '</main><script type="application/json" id="ibis-home-source">' + home_data + '</script>', 1)
                result = result.replace('<body', '<body class="inner-page" data-page="' + route + '"', 1)
            path = SITE / (url.lstrip('/') or 'index.html')
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text('\n'.join(line.rstrip() for line in result.splitlines()).rstrip() + '\n', encoding='utf-8', newline='\n')
            print('Rendered', url, flush=True)
        # A useful fallback document; the host must serve this with HTTP 404.
        await page.goto('http://127.0.0.1:4173/#/__missing__', wait_until='domcontentloaded')
        await page.wait_for_timeout(300)
        body = await page.locator('main').inner_html()
        fallback = MAIN.sub(lambda match: match.group(1) + body + match.group(3), original, count=1)
        fallback = fallback.replace('</main>', '</main><script type="application/json" id="ibis-home-source">' + json.dumps(home).replace('<', '\\u003c') + '</script>', 1)
        fallback = metadata(fallback, 'Page not found | ibis Styles Larnaca', 'Find your way back to ibis Styles Larnaca.', ORIGIN + '/404.html', data['image'], True)
        (SITE / '404.html').write_text('\n'.join(line.rstrip() for line in fallback.splitlines()).rstrip() + '\n', encoding='utf-8', newline='\n')
        await browser.close()

asyncio.run(run())
