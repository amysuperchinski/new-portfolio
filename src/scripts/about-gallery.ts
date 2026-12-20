// Turns the stacked gallery categories into tabs (WAI-ARIA tabs pattern, manual activation not needed:
// arrows move and select, Home/End jump). Without JavaScript every category stays visible.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function setup(root: HTMLElement) {
  const tablist = root.querySelector<HTMLElement>('[data-gallery-tabs]');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-gallery-panel]')];
  if (!tablist || tabs.length < 2) return;

  root.classList.add('is-enhanced'); // hides the per-panel labels (the tabs name the panels now)
  tablist.hidden = false;
  panels.forEach((p) => { p.setAttribute('role', 'tabpanel'); p.tabIndex = 0; });

  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    const panel = panels[i];
    if (!reduce.matches) panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
    if (focus) tabs[i].focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n
        : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
      if (next < 0) return;
      e.preventDefault();
      select(next, true);
    });
  });
  // initial state without the fade
  tabs.forEach((t, k) => { panels[k].hidden = t.getAttribute('aria-selected') !== 'true'; });
}

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(setup);
