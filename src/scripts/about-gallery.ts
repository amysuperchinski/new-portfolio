// About page gallery: category tabs (WAI-ARIA tabs pattern). Photos are static.
// Without JavaScript, every category stays visible, stacked.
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

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((root) => {
  setupTabs(root);
});
