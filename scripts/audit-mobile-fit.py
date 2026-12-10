"""Audit text geometry on every local page, including closed/open room details and FAQs."""
import json
import os
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.environ.get('IBIS_AUDIT_URL', 'http://127.0.0.1:4173').rstrip('/')
SCAN = r'''() => {
  const issues=[], bodySizes=new Set();
  const root=document.querySelector('main');
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  const describe=e=>e.tagName.toLowerCase()+'.'+[...e.classList].slice(0,3).join('.');
  while(node=walker.nextNode()) {
    if(!node.textContent.trim() || node.parentElement.closest('script,style,svg,.sr-only,[aria-hidden="true"]')) continue;
    const el=node.parentElement;
    let visible=true;
    for(let p=el;p&&p!==root;p=p.parentElement) {
      const s=getComputedStyle(p);
      if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)<.05) {visible=false;break;}
    }
    if(!visible) continue;
    const range=document.createRange();range.selectNodeContents(node);
    const rects=[...range.getClientRects()].filter(r=>r.width>0&&r.height>0);
    if(!rects.length) continue;
    // Text inside an intentional horizontal carousel is reachable by scrolling;
    // keep checking its own card and vertical clipping below.
    let horizontalScroller = false;
    for (let p = el; p && p !== root; p = p.parentElement) {
      if (['auto','scroll'].includes(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth + 1) { horizontalScroller = true; break; }
    }
    if(!horizontalScroller && rects.some(r=>r.left < -3 || r.right > innerWidth+3)) {
      issues.push({text:node.textContent.trim().slice(0,90),element:describe(el),container:'viewport',xOverflow:true,yOverflow:false});
      continue;
    }
    if(el.closest('p:not(.eyebrow):not(.hero-panel-kicker)'))bodySizes.add(getComputedStyle(el).fontSize);
    let found=false, reachedScroller=false;
    for(let p=el;p&&p!==document.body&&!found;p=p.parentElement) {
      const s=getComputedStyle(p),b=p.getBoundingClientRect();
      const box=p.matches('.inner-hero-panel,.hero-purple-panel,[data-mobile-brand],.bottom-cta-content,.guide-card-copy');
      if (['auto','scroll'].includes(s.overflowX) && p.scrollWidth > p.clientWidth + 1) reachedScroller=true;
      const x=!reachedScroller&&(box||['hidden','clip'].includes(s.overflowX));
      const y=box||['hidden','clip'].includes(s.overflowY);
      if(!x&&!y)continue;
      for(const r of rects)if((x&&(r.left<b.left-3||r.right>b.right+3))||(y&&(r.top<b.top-3||r.bottom>b.bottom+3))) {
        issues.push({text:node.textContent.trim().slice(0,90),element:describe(el),container:describe(p),xOverflow:x&&(r.left<b.left-3||r.right>b.right+3),yOverflow:y&&(r.top<b.top-3||r.bottom>b.bottom+3)});
        found=true;break;
      }
    }
  }
  return {issues,bodySizes:[...bodySizes],horizontalOverflow:document.documentElement.scrollWidth>innerWidth};
}'''

out=Path(tempfile.mkdtemp(prefix='ibis-mobile-fit-'))
records=[]
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':390,'height':844},has_touch=True)
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.goto(BASE+'/',wait_until='domcontentloaded')
    page.wait_for_timeout(500)
    if page.locator('.privacy-banner').is_visible():page.locator('[data-choice="essential"]').click()
    routes=page.evaluate('Object.keys(window.ibisRoutes)')
    for width,height in [(320,568),(390,844),(640,360),(820,1180)]:
        page.set_viewport_size({'width':width,'height':height})
        for route in routes:
            page.goto(BASE+'/#/'+route,wait_until='domcontentloaded')
            page.wait_for_timeout(200)
            page.evaluate("document.querySelectorAll('main details').forEach(e=>e.open=true)")
            for button in page.locator('.mobile-room-toggle').all():button.click()
            page.wait_for_timeout(100)
            record=page.evaluate(SCAN)
            record.update(route=route,width=width,height=height)
            records.append(record)
            if route=='about' and width in [320,390,640]:
                page.locator('.inner-hero').screenshot(path=str(out/f'about-{width}.png'))
        print('Audited',len(routes),'routes at',width,'x',height,flush=True)
    browser.close()
(out/'findings.json').write_text(json.dumps({'records':records,'errors':errors},indent=2),encoding='utf-8')
issues=[dict(route=r['route'],width=r['width'],**issue) for r in records for issue in r['issues']]
print('Text fit issues:',len(issues),'Page errors:',len(errors),'Evidence:',out,flush=True)
print(json.dumps(issues[:50],indent=2),flush=True)
assert not issues and not errors and not any(r['horizontalOverflow'] for r in records), 'Mobile fit issues remain; inspect evidence'
