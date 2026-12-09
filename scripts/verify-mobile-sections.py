"""Check mobile section widths, card shapes, FAQ placement, comparison cells and menu."""
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

out=Path(tempfile.mkdtemp(prefix='ibis-mobile-sections-'))
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    for width in [320,390,820]:
        page.set_viewport_size({'width':width,'height':844})
        page.goto('http://127.0.0.1:4173/',wait_until='domcontentloaded')
        page.wait_for_timeout(300)
        if page.locator('.privacy-banner').is_visible():page.locator('[data-choice="essential"]').click()
        for route in ['about','accommodation','accommodation/standard','accommodation/premium','local-products','breakfast','spa','events','discoveries']:
            page.goto('http://127.0.0.1:4173/#/'+route,wait_until='domcontentloaded')
            page.wait_for_timeout(200)
            result=page.evaluate('''() => ({
              narrow:[...document.querySelectorAll('.design-mosaic > .geo-copy')].filter(e=>{let p=e.parentElement,s=getComputedStyle(p);return e.offsetWidth < (p.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight))*.95}).map(e=>e.parentElement.className),
              cards:[...document.querySelectorAll('.mosaic-brand')].map(e=>({w:e.offsetWidth,h:e.offsetHeight,overflow:e.scrollHeight>e.clientHeight})),
              faq:[...document.querySelectorAll('.faq-layout')].map(e=>{let a=e.querySelector('.mobile-faq-action'),d=e.querySelector('.faq-section'),h=e.querySelector('.faq-heading h2');return {aligned:getComputedStyle(h).textAlign,buttonBelow:!a||a.getBoundingClientRect().top>=d.getBoundingClientRect().bottom+16}}),
              outlined:[document.querySelector('main'),...document.querySelectorAll('main>section')].filter(e=>!['none','hidden'].includes(getComputedStyle(e).outlineStyle)).map(e=>e.className)
            })''')
            assert not result['narrow'] and not result['outlined'],(width,route,result)
            assert all(abs(c['w']-c['h'])<=1 and not c['overflow'] for c in result['cards']),(width,route,result)
            assert all(f['aligned']=='left' and f['buttonBelow'] for f in result['faq']),(width,route,result)
            if route=='accommodation':
                rows=page.locator('.comparison-line').evaluate_all('''nodes=>nodes.map(e=>{let children=[...e.children].map(c=>c.getBoundingClientRect());let f=e.querySelector('.comparison-middle'),i=f.querySelector('.comparison-feature-icon').getBoundingClientRect(),t=f.querySelector('strong').getBoundingClientRect(),r=f.getBoundingClientRect();return {separated:children.every((c,j)=>!j||c.left>=children[j-1].right-1),stacked:t.top>=i.bottom+6,labelFits:t.left>=r.left&&t.right<=r.right+1}})''')
                assert rows and all(all(row.values()) for row in rows),(width,rows)
                broken=page.locator('.comparison-line').evaluate_all('''nodes=>{
                  const failures=[];
                  for(const row of nodes)for(const cell of row.querySelectorAll('p,strong')){
                    const walker=document.createTreeWalker(cell,NodeFilter.SHOW_TEXT);let node;
                    while(node=walker.nextNode())for(const match of node.textContent.matchAll(/[A-Za-z]+(?:[-\u2011][A-Za-z]+)*/g)){
                      const range=document.createRange();range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);
                      const rects=[...range.getClientRects()],b=cell.getBoundingClientRect();
                      if(rects.length>1||rects.some(r=>r.left<b.left-1||r.right>b.right+1))failures.push(match[0]);
                    }
                    if(getComputedStyle(cell).hyphens!=='none')failures.push('hyphens enabled');
                  }
                  return failures;
                }''')
                assert not broken,(width,broken)
                if width==390:page.locator('.accommodation-comparison').screenshot(path=str(out/'comparison-390.png'))
            if route=='local-products':
                geometry=page.locator('.sweets-mosaic').evaluate('''e=>{let s=e.getBoundingClientRect(),m=e.querySelector('.mosaic-main').getBoundingClientRect(),n=e.nextElementSibling.getBoundingClientRect();return {sectionBottom:s.bottom,imageBottom:m.bottom,nextTop:n.top}}''')
                assert geometry['imageBottom']<=geometry['sectionBottom']+1 and geometry['nextTop']>=geometry['sectionBottom']-1,(width,geometry)
                if width in [320,390]:
                    page.locator('.sweets-mosaic').screenshot(path=str(out/f'sweets-{width}.png'))
                    page.locator('.handmade-photo-cards').screenshot(path=str(out/f'handmade-{width}.png'))
            if width==390 and route in ['about','breakfast','spa','events']:
                page.locator('.design-mosaic').first.screenshot(path=str(out/(route+'-390.png')))
            if width==390 and route=='discoveries':page.locator('.faq-layout').screenshot(path=str(out/'faq-390.png'))
        page.locator('.menu-trigger').click()
        page.wait_for_timeout(500)
        menu=page.locator('.menu-end').evaluate('''e=>{let mail=e.querySelector('[href^="mailto:"]'),contact=e.querySelector('.mobile-menu-contact'),m=mail.getBoundingClientRect(),c=contact.getBoundingClientRect(),second=e.parentElement.querySelector(':scope>section:nth-child(2)').getBoundingClientRect();return {mailTop:m.top,contactTop:c.top,mailRight:m.right,contactLeft:c.left,secondLeft:second.left,uppercase:getComputedStyle(contact).textTransform}}''')
        assert abs(menu['mailTop']-menu['contactTop'])<=2 and menu['contactLeft']>=menu['mailRight'] and menu['uppercase']=='uppercase',(width,menu)
        assert abs(menu['contactLeft']-menu['secondLeft'])<=1,(width,menu)
        social=page.locator('.menu-socials').bounding_box()
        assert social['x']<=width*.06,(width,social)
        if width==390:page.screenshot(path=str(out/'menu-390.png'))
        page.keyboard.press('Escape')
        page.wait_for_timeout(200)
        footer=page.locator('.footer-contact').first.evaluate('e=>({height:e.offsetHeight,gap:getComputedStyle(e).gap,margins:[...e.children].map(c=>getComputedStyle(c).marginTop)})')
        assert footer['height']<260 and footer['margins']==['0px']*len(footer['margins']),footer
        titles=page.locator('.footer-contact').evaluate_all('''nodes=>nodes.map(e=>{let icon=e.querySelector(':scope>.contact-icon').getBoundingClientRect(),title=e.querySelector(':scope>.eyebrow').getBoundingClientRect();return Math.abs((icon.top+icon.bottom)/2-(title.top+title.bottom)/2)<=1&&title.left>icon.right})''')
        assert all(titles),(width,titles)
        assert page.locator('.footer-links>.eyebrow').first.evaluate('e=>getComputedStyle(e).marginBottom')=='12px'
        assert page.locator('.footer-lower').evaluate('e=>getComputedStyle(e).rowGap')=='48px'
        if width==390:page.locator('.footer-contact').first.screenshot(path=str(out/'footer-cell-390.png'))
        print('Passed section checks at',width,flush=True)
    page.set_viewport_size({'width':1440,'height':1000})
    page.wait_for_timeout(200)
    assert page.locator('.faq-heading a').count()>0
    assert page.locator('.mobile-faq-action').count()==0
    assert not errors,errors
    browser.close()
print('Passed desktop FAQ restoration. Screenshots:',out,flush=True)
