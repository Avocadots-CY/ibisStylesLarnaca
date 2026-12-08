(() => {
  const routes = {
    '': '/', about: '/about/index.html', location: '/location/index.html',
    accommodation: '/accommodation/index.html', 'accommodation/standard': '/rooms/standard/index.html',
    'accommodation/premium': '/rooms/premium/index.html', breakfast: '/breakfast/index.html',
    spa: '/aura-spa/index.html', events: '/events/index.html',
    'events/weddings': '/events/weddings/index.html', 'events/christenings': '/events/christenings/index.html',
    'events/conferences': '/events/conferences/index.html', discoveries: '/discoveries/index.html',
    'local-products': '/local-products/index.html', contact: '/contact/index.html', faqs: '/faqs/index.html',
    'terms-and-conditions': '/terms/index.html', 'privacy-policy': '/privacy/index.html', 'cookie-policy': '/cookies/index.html'
  };
  const aliases = {terms: 'terms-and-conditions', privacy: 'privacy-policy', cookies: 'cookie-policy'};
  window.ibisRoutes = routes;
  window.ibisRoute = () => {
    if (location.hash.startsWith('#/')) {
      const path = location.hash.slice(2).replace(/\/$/, '');
      return aliases[path] || path;
    }
    const pathname = location.pathname.replace(/\/index\.html$/, '/');
    return Object.keys(routes).find(key => routes[key].replace(/\/index\.html$/, '/') === pathname) ?? '__missing__';
  };
  // Fit preserves the original composition; CSS continues to control each crop.
  window.ibisImageUrl = (src, width = 800) => {
    const base = String(src).split('/v1/')[0];
    if (!/^https:\/\/static\.wixstatic\.com\/media\/[^/]+\.(?:jpe?g|png|webp)$/i.test(base)) return src;
    return `${base}/v1/fit/w_${width},h_${width},q_80/file.webp`;
  };
  window.ibisPreparePage = markup => markup.replace(/(<iframe\b[^>]*?)\bsrc="([^"]+)"/g,
    (match, before, src) => /maps\.google|hotel-map\.html/.test(src) ? before + 'data-map-src="' + src + '"' : match);
})();
