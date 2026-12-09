(() => {
  const widths = [320, 480, 640, 800, 1200, 1600];
  const photoBase = src => String(src).split('/v1/')[0];
  function optimizeImage(img) {
    if (img.closest('.gallery-viewer')) return;
    const src = img.getAttribute('src');
    if (!src || !src.startsWith('https://static.wixstatic.com/media/')) return;
    if (img.closest('.gallery-thumbnails')) {
      const thumb = window.ibisImageUrl(src, 220);
      if (src !== thumb) img.src = thumb;
      img.removeAttribute('srcset');
      return;
    }
    const base = photoBase(src);
    const next = widths.map(width => `${window.ibisImageUrl(base, width)} ${width}w`).join(', ');
    const size = `${Math.max(1, Math.ceil(img.getBoundingClientRect().width || 800))}px`;
    if (img.getAttribute('srcset') !== next) img.setAttribute('srcset', next);
    if (img.sizes !== size) img.sizes = size;
    img.decoding = 'async';
  }
  function enhance() {
    document.querySelectorAll('img').forEach(optimizeImage);
    document.querySelectorAll('a[href^="#/"],a[href^="/#/"]').forEach(anchor => {
      const hash = anchor.getAttribute('href').replace(/^\//, '');
      let route = hash.slice(2).replace(/\/$/, '');
      route = ({terms: 'terms-and-conditions', privacy: 'privacy-policy', cookies: 'cookie-policy'})[route] || route;
      const target = route === 'gallery' ? '/#/gallery' : window.ibisRoutes[route];
      if (target) {
        anchor.dataset.ibisHref = hash;
        anchor.setAttribute('href', target);
      }
    });
    const path = window.ibisRoute();
    const canonical = 'https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com' + (window.ibisRoutes[path] || location.pathname);
    function meta(selector, tag, attributes) {
      let node = document.head.querySelector(selector);
      if (!node) { node = document.createElement(tag); document.head.append(node); }
      Object.entries(attributes).forEach(([name, value]) => node.setAttribute(name, value));
    }
    meta('link[rel="canonical"]', 'link', {rel: 'canonical', href: canonical});
    meta('meta[property="og:url"]', 'meta', {property: 'og:url', content: canonical});
    meta('meta[property="og:title"]', 'meta', {property: 'og:title', content: document.title});
    meta('meta[property="og:description"]', 'meta', {property: 'og:description', content: document.querySelector('meta[name="description"]').content});
    const socialImage = 'https://static.wixstatic.com/media/cba4eb_b8f7cc9f4ebd483380f02886a7d2f30f~mv2.jpg/v1/fill/w_1200,h_630,al_c,q_80/9072.webp';
    meta('meta[property="og:image"]', 'meta', {property: 'og:image', content: socialImage});
    meta('meta[property="og:type"]', 'meta', {property: 'og:type', content: 'website'});
    meta('meta[name="twitter:card"]', 'meta', {name: 'twitter:card', content: 'summary_large_image'});
    document.querySelectorAll('.menu-panel a').forEach(anchor => {
      if (anchor.getAttribute('href') === window.ibisRoutes[path]) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    });
  }
  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; enhance(); });
  };
  new MutationObserver(schedule).observe(document.querySelector('#app') || document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['src']});
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  document.fonts?.ready.then(schedule);
  enhance();
})();
