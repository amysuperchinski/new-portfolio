// About page gallery: category tabs, paging (Places) and an accessible lightbox.
// Without JavaScript, everything stays visible and each photo links to its large version.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const enter = (el: HTMLElement) => {
  if (!reduce.matches) el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' });
};

function setupTabs(root: HTMLElement) {
  const tablist = root.querySelector<HTMLElement>('[data-gallery-tabs]');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-gallery-panel]')];
  if (!tablist || tabs.length < 2) return;
  root.classList.add('is-enhanced');
  tablist.hidden = false;
  panels.forEach((p) => { p.setAttribute('role', 'tabpanel'); p.tabIndex = -1; });

  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    enter(panels[i]);
    if (focus) tabs[i].focus();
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
  tabs.forEach((t, k) => { panels[k].hidden = t.getAttribute('aria-selected') !== 'true'; });
}

function setupPager(panel: HTMLElement) {
  const pages = [...panel.querySelectorAll<HTMLElement>('[data-page]')];
  const pager = panel.querySelector<HTMLElement>('[data-pager]');
  if (!pager || pages.length < 2) return;
  pager.hidden = false;
  const current = pager.querySelector<HTMLElement>('[data-pager-current]')!;
  let page = 0;
  const show = (n: number, animate = true) => {
    page = (n + pages.length) % pages.length;
    pages.forEach((p, k) => { p.hidden = k !== page; });
    current.textContent = String(page + 1).padStart(2, '0');
    if (animate) enter(pages[page]);
  };
  pager.querySelector('[data-pager-prev]')!.addEventListener('click', () => show(page - 1));
  pager.querySelector('[data-pager-next]')!.addEventListener('click', () => show(page + 1));
  show(0, false);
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
    if (opener && opener.offsetParent !== null) opener.focus();
    else opener?.closest<HTMLElement>('[data-gallery-panel]')?.querySelector<HTMLElement>('[data-pager-next], a')?.focus();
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
  root.querySelectorAll<HTMLElement>('[data-gallery-panel]').forEach(setupPager);
  setupLightbox(root);
});
