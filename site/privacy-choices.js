(() => {
  const key = 'ibisPrivacyChoices.v1';
  let choice;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === 1 && saved.expires > Date.now()) choice = saved;
  } catch { /* Storage restrictions leave optional content disabled. */ }
  const panel = document.createElement('section');
  panel.className = 'privacy-banner';
  panel.setAttribute('aria-label', 'Cookie and privacy choices');
  panel.innerHTML = '<div><strong>Your privacy choices</strong><p>We use essential website services. The interactive map loads external services only with your permission. <a href="/cookies/index.html">Read our Cookie Policy</a>.</p></div><div class="privacy-actions"><button type="button" data-choice="essential">Essential only</button><button type="button" data-choice="maps">Allow external map</button><button type="button" data-choice="settings">Preferences</button></div>';
  const dialog = document.createElement('dialog');
  dialog.className = 'privacy-dialog';
  dialog.setAttribute('aria-labelledby', 'privacy-title');
  dialog.innerHTML = '<form method="dialog"><h2 id="privacy-title">Privacy preferences</h2><p>Essential services support security and website functions. They are always enabled.</p><label><input type="checkbox" checked disabled> Essential services</label><label><input type="checkbox" name="maps"> External interactive map</label><p>The map connects to OpenStreetMap and a library provider. External booking and social links open separate websites with their own privacy choices.</p><div class="privacy-actions"><button value="save">Save preferences</button><button value="cancel" formnovalidate>Cancel</button></div></form>';
  document.body.append(panel, dialog);
  panel.hidden = !!choice;
  function applyMaps() {
    document.querySelectorAll('iframe[data-map-src]').forEach(frame => {
      let placeholder = frame.parentElement.querySelector('.map-privacy-placeholder');
      if (choice?.maps) {
        if (frame.getAttribute('src') !== frame.dataset.mapSrc) frame.src = frame.dataset.mapSrc;
        frame.hidden = false;
        placeholder?.remove();
      } else {
        frame.removeAttribute('src');
        frame.hidden = true;
        if (!placeholder) {
          placeholder = document.createElement('div');
          placeholder.className = 'map-privacy-placeholder';
          placeholder.innerHTML = '<strong>Find us in Larnaca</strong><p>Allow the external map to explore the hotel location.</p><button class="button yellow" type="button">Map preferences</button><a href="https://www.google.com/maps/search/?api=1&amp;query=34.91324,33.63683" target="_blank" rel="noopener">Open directions in Google Maps</a>';
          placeholder.querySelector('button').addEventListener('click', openPreferences);
          frame.after(placeholder);
        }
      }
    });
  }
  function save(maps) {
    choice = {version: 1, maps, expires: Date.now() + 180 * 86400000};
    try { localStorage.setItem(key, JSON.stringify(choice)); } catch { /* Still apply for this page visit. */ }
    panel.hidden = true;
    applyMaps();
  }
  function openPreferences() {
    dialog.returnValue = 'cancel';
    dialog.querySelector('[name="maps"]').checked = !!choice?.maps;
    dialog.showModal();
  }
  panel.addEventListener('click', event => {
    const action = event.target.closest('[data-choice]')?.dataset.choice;
    if (action === 'settings') openPreferences();
    else if (action) save(action === 'maps');
  });
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'save') save(dialog.querySelector('[name="maps"]').checked);
  });
  const reopen = document.createElement('button');
  reopen.type = 'button';
  reopen.className = 'privacy-reopen';
  reopen.textContent = 'Privacy preferences';
  reopen.addEventListener('click', openPreferences);
  document.querySelector('.footer-bottom')?.append(reopen);
  new MutationObserver(applyMaps).observe(document.querySelector('main'), {childList: true});
  applyMaps();
})();
