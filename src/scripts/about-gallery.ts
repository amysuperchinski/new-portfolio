// About page gallery: category tabs and an accessible lightbox.
// Without JavaScript, everything stays visible and each photo links to its large version.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const fadeIn = (el: HTMLElement) => {
  if (!reduce.matches) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing: 'ease-out' });
};

function setupTabs(root: HTMLElement) {
  const tablist = root.querySelector<HTMLElement>('[data-gallery-tabs]');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-gallery-panel]')];
  const copies = new Map([...root.querySelectorAll<HTMLElement>('[data-copy-for]')].map((c) => [c.dataset.copyFor, c]));
  // One category only: show its text in the side column, no tabs needed
  root.querySelectorAll<HTMLElement>('[data-inline-copy]').forEach((c) => { c.hidden = true; });
  root.classList.add('is-enhanced');
  if (!tablist || tabs.length < 2) {
    const only = panels[0];
    if (only) copies.get(only.dataset.id)!.hidden = false;
    return;
  }
  tablist.hidden = false;
  panels.forEach((p) => { p.setAttribute('role', 'tabpanel'); p.tabIndex = -1; });

  const select = (i: number, focus = false, animate = true) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
      copies.get(panels[k].dataset.id)!.hidden = !on;
    });
    if (animate) { fadeIn(panels[i]); fadeIn(copies.get(panels[i].dataset.id)!); }
    if (focus) tabs[i].focus({ preventScroll: true });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { if (tab.getAttribute('aria-selected') !== 'true') select(i); });
    tab.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
      if (next < 0) return;
      e.preventDefault();
      select(next, true);
    });
  });
  select(Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')), false, false);
}

function setupLightbox(root: HTMLElement) {
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
  if (!dialog || typeof dialog.showModal !== 'function') return; // falls back to opening the image
  const img = dialog.querySelector<HTMLImageElement>('[data-lb-img]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lb-caption]')!;
  const count = dialog.querySelector<HTMLElement>('[data-lb-count]')!;
  let items: HTMLAnchorElement[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;

  const render = () => {
    const a = items[index];
    const thumb = a.querySelector('img')!;
    img.src = a.dataset.full!;
    img.width = Number(a.dataset.width); img.height = Number(a.dataset.height);
    img.alt = thumb.alt;
    caption.textContent = a.dataset.caption ?? '';
    count.textContent = items.length > 1 ? `${index + 1} / ${items.length}` : '';
    dialog.classList.toggle('is-single', items.length < 2);
  };
  const go = (d: number) => { index = (index + d + items.length) % items.length; render(); };

  root.querySelectorAll<HTMLAnchorElement>('[data-lightbox]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let "open in new tab" work
      e.preventDefault();
      const panel = a.closest('[data-gallery-panel]')!;
      items = [...panel.querySelectorAll<HTMLAnchorElement>('[data-lightbox]')]; // every photo in the category, all pages
      index = items.indexOf(a);
      opener = a;
      render();
      document.documentElement.classList.add('lightbox-open'); // stops the page scrolling behind
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-lb-close]')!.focus();
    });
  });

  dialog.querySelector('[data-lb-close]')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lb-prev]')!.addEventListener('click', () => go(-1));
  dialog.querySelector('[data-lb-next]')!.addEventListener('click', () => go(1));
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click outside the photo
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('lightbox-open');
    img.removeAttribute('src');
    // If the photo is on a hidden page (Places), return focus to its category instead
    opener?.focus({ preventScroll: true });
  });

  // Swipe left / right on touch screens
  let startX = 0, startY = 0;
  dialog.addEventListener('pointerdown', (e) => { startX = e.clientX; startY = e.clientY; });
  dialog.addEventListener('pointerup', (e) => {
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (e.pointerType !== 'mouse' && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  });
}

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((root) => {
  setupTabs(root);
  setupLightbox(root);
});
