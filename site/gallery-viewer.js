(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-viewer';
  dialog.setAttribute('aria-label', 'Image gallery');
  dialog.innerHTML = '<button type="button" class="gallery-viewer-close" aria-label="Close image gallery">×</button><div class="gallery-viewer-shell"><img class="gallery-viewer-image" alt=""><div class="gallery-viewer-caption" role="status" aria-live="polite"></div></div><button type="button" class="gallery-viewer-prev" aria-label="Previous image">←</button><button type="button" class="gallery-viewer-next" aria-label="Next image">→</button>';
  document.body.append(dialog);
  const photo = dialog.querySelector('img');
  const caption = dialog.querySelector('[role="status"]');
  let sources = [], current = 0, generation = 0, trigger, onClose, overflow, start;
  async function show(index) {
    current = (index + sources.length) % sources.length;
    const source = sources[current], ticket = ++generation;
    caption.textContent = `${current + 1} / ${sources.length} · ${source.title}`;
    dialog.setAttribute('aria-busy', 'true');
    const preload = new Image();
    preload.src = window.ibisImageUrl(source.src, 2400);
    try { await preload.decode(); }
    catch {
      if (ticket === generation && dialog.open) {
        dialog.removeAttribute('aria-busy');
        caption.textContent += ' · Image could not load. Try another image.';
      }
      return;
    }
    if (ticket !== generation || !dialog.open) return;
    photo.src = preload.src; photo.alt = source.alt || source.title;
    dialog.removeAttribute('aria-busy');
  }
  dialog.addEventListener('close', () => {
    generation++;
    document.documentElement.style.overflow = overflow;
    onClose?.(current);
    if (trigger?.isConnected) trigger.focus({preventScroll: true});
    photo.removeAttribute('src');
  });
  dialog.querySelector('.gallery-viewer-close').onclick = () => dialog.close();
  dialog.querySelector('.gallery-viewer-prev').onclick = () => show(current - 1);
  dialog.querySelector('.gallery-viewer-next').onclick = () => show(current + 1);
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.classList.contains('gallery-viewer-shell')) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (!['Escape', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault(); event.stopPropagation();
    if (event.key === 'Escape') dialog.close();
    else show(current + (event.key === 'ArrowRight' ? 1 : -1));
  });
  photo.addEventListener('pointerdown', event => { start = {x: event.clientX, y: event.clientY}; });
  photo.addEventListener('pointerup', event => {
    if (!start) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) show(current + (dx < 0 ? 1 : -1));
    start = undefined;
  });
  photo.addEventListener('pointercancel', () => { start = undefined; });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
  window.ibisGalleryViewer = {open(items, index, opener, callback) {
    if (dialog.open || !items.length) return;
    sources = items; trigger = opener; onClose = callback;
    overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal(); dialog.querySelector('.gallery-viewer-close').focus();
    show(index);
  }};
})();
