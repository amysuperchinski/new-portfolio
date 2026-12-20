// Playback controller for the animated project previews on the homepage.
// - Autoplays once per visit when a preview is at least 60% visible; one preview plays at a time.
// - Replays on mouse hover or keyboard focus of the card, and from the round control (touch).
// - A pause from the control is respected: nothing restarts it automatically.
// - Stops when scrolled away, pauses while the tab is hidden, never runs with reduced motion.
// All motion uses the Web Animations API (transform + opacity), so there's no JavaScript loop.

type Source = 'auto' | 'hover' | 'user';
type State = 'idle' | 'playing' | 'paused';

const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const SLIDE = 300; // ms between different screens
const FADE = 320; // ms between reading modes
const SHIFT = 10; // % horizontal movement for slides

const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const hoverMQ = window.matchMedia('(hover: hover) and (pointer: fine)');

abstract class Preview {
  state: State = 'idle';
  autoplayed = false;
  userPaused = false;
  sysPaused = false;
  ratio = 0;
  anims: Animation[] = [];
  private loading?: Promise<boolean>;
  readonly btn: HTMLButtonElement;
  readonly card: HTMLElement;

  constructor(readonly el: HTMLElement) {
    this.card = el.closest('.pcard') as HTMLElement;
    this.btn = this.card.querySelector('.tp-ctrl')!;
  }

  /** Load and decode everything the animation needs. Resolves false if an image fails. */
  load(): Promise<boolean> {
    this.loading ??= this.prepare().then(() => true, () => false);
    return this.loading;
  }
  protected abstract prepare(): Promise<void>;
  protected abstract build(): Animation[];

  play(): boolean {
    this.cancel();
    this.anims = this.build();
    if (!this.anims.length) return false;
    this.setState('playing');
    const runs = this.anims;
    Promise.all(runs.map((a) => a.finished)).then(
      () => { if (this.anims === runs) { this.anims = []; this.setState('idle'); controller.ended(this); } },
      () => {}, // cancelled
    );
    return true;
  }
  pause() { this.anims.forEach((a) => a.pause()); this.setState('paused'); }
  resume() { this.anims.forEach((a) => a.play()); this.setState('playing'); }
  /** Back to the first frame. */
  cancel() {
    const a = this.anims; this.anims = [];
    a.forEach((x) => x.cancel());
    this.setState('idle');
  }
  setState(s: State) {
    this.state = s;
    const t = this.btn.dataset.title ?? 'project';
    this.btn.dataset.state = s;
    this.btn.setAttribute('aria-label',
      s === 'playing' ? `Pause ${t} preview` : s === 'paused' ? `Play ${t} preview` : `Replay ${t} preview`);
  }
}

/** One phone, a sequence of app screens. */
class PhonePreview extends Preview {
  shots = [...this.el.querySelectorAll<HTMLImageElement>('.tp-shot')];

  protected async prepare() {
    await Promise.all(this.shots.map((img) => {
      if (!img.getAttribute('src') && img.dataset.src) img.src = img.dataset.src;
      return img.decode();
    }));
  }

  protected build(): Animation[] {
    const n = this.shots.length;
    if (n < 2) return [];
    // Timeline: hold first screen, then for each next screen a transition + its hold, then slide back to screen 1.
    type Step = { from: number; to: number; at: number; dur: number; fx: string };
    const steps: Step[] = [];
    let t = Number(this.shots[0].dataset.hold) || 1500;
    for (let i = 1; i <= n; i++) {
      const to = i % n;
      const fx = to === 0 ? 'slide' : this.shots[to].dataset.fx || 'slide';
      const dur = fx === 'fade' ? FADE : SLIDE;
      steps.push({ from: i - 1, to, at: t, dur, fx });
      t += dur + (to === 0 ? 0 : Number(this.shots[to].dataset.hold) || 1300);
    }
    const total = t;

    return this.shots.map((img, j) => {
      const visible = j === 0;
      const frames: Keyframe[] = [{ offset: 0, opacity: visible ? 1 : 0, transform: 'translateX(0)' }];
      const add = (ms: number, opacity: number, x: number, easing = 'linear') =>
        frames.push({ offset: Math.min(1, ms / total), opacity, transform: `translateX(${x}%)`, easing });
      for (const s of steps) {
        if (s.to === j) {
          // Arriving: slides in from the right, or fades in on top (modes of the same screen)
          add(s.at, 0, s.fx === 'slide' ? SHIFT : 0, EASE);
          add(s.at + s.dur, 1, 0);
        } else if (s.from === j) {
          if (s.fx === 'slide') { add(s.at, 1, 0, EASE); add(s.at + s.dur, 0, -SHIFT); }
          else { add(s.at + s.dur - 1, 1, 0); add(s.at + s.dur, 0, 0); } // stays put under the fade, then hides
        }
      }
      if (frames[frames.length - 1].offset !== 1) {
        const last = frames[frames.length - 1];
        frames.push({ offset: 1, opacity: last.opacity, transform: last.transform });
      }
      frames.forEach((f, k) => { if (k && (f.offset as number) < (frames[k - 1].offset as number)) f.offset = frames[k - 1].offset; });
      return img.animate(frames, { duration: total, fill: 'none' });
    });
  }
}

/** One browser window, scrolling a tall page screenshot. */
class ScrollPreview extends Preview {
  page = this.el.querySelector<HTMLImageElement>('.tb-page:not(.tb-page--reset)')!;
  reset = this.el.querySelector<HTMLImageElement>('.tb-page--reset')!;
  view = this.el.querySelector<HTMLElement>('.tbrowser-view')!;
  pauses = (this.el.dataset.pauses ?? '').split(',').map(Number).filter((x) => x > 0 && x < 1);

  protected async prepare() {
    this.page.loading = 'eager';
    await this.page.decode();
    this.reset.src = this.page.currentSrc || this.page.src;
    await this.reset.decode();
  }

  protected build(): Animation[] {
    // Measured every time it plays, so it is always right for the current size.
    const h = this.page.getBoundingClientRect().height;
    const vh = this.view.clientHeight;
    const dist = Math.max(0, h - vh);
    if (dist < 1) return [];

    const HOLD_TOP = 1500, PAUSE = 1000, HOLD_END = 1000, XFADE = 600;
    const SCROLL = Math.min(9000, Math.max(5500, dist * 4.2)); // total scrolling time, comfortable at any size
    // Stops: each pause puts its section near the top of the window
    const stops = [...this.pauses.map((p) => Math.min(dist, Math.max(0, p * h - vh * 0.06))), dist]
      .filter((y, i, a) => i === 0 || y > a[i - 1] + 8);

    const frames: Keyframe[] = [];
    let t = HOLD_TOP, y = 0;
    const timeline: [number, number][] = [[0, 0], [t, 0]];
    stops.forEach((stop, i) => {
      t += SCROLL * ((stop - y) / dist);
      y = stop;
      timeline.push([t, y]);
      if (i < stops.length - 1) { t += PAUSE; timeline.push([t, y]); }
    });
    t += HOLD_END;
    timeline.push([t, y]);
    const total = t + XFADE;
    timeline.push([total, y]);
    timeline.forEach(([ms, py], i) => frames.push({
      offset: ms / total,
      transform: `translateY(${-py}px)`,
      easing: i < timeline.length - 1 && timeline[i + 1][1] !== py ? 'cubic-bezier(0.45, 0, 0.35, 1)' : 'linear',
    }));

    // The page doesn't scroll back up: a copy at the top fades in over it, then everything resets.
    const fade = this.reset.animate(
      [{ opacity: 0, offset: 0 }, { opacity: 0, offset: (total - XFADE) / total, easing: 'ease-in-out' }, { opacity: 1, offset: 1 }],
      { duration: total, fill: 'none' },
    );
    return [this.page.animate(frames, { duration: total, fill: 'none' }), fade];
  }
}

const controller = new (class {
  previews: Preview[] = [];
  current: Preview | null = null;
  observers: IntersectionObserver[] = [];
  cleanups: (() => void)[] = [];

  init() {
    const els = document.querySelectorAll<HTMLElement>('[data-thumb-player]');
    if (!els.length || !('animate' in Element.prototype)) return;
    this.previews = [...els].map((el) => (el.dataset.thumbPlayer === 'phone' ? new PhonePreview(el) : new ScrollPreview(el)));

    // Load a little before it's needed
    const near = new IntersectionObserver((es) => es.forEach((e) => {
      const p = e.isIntersecting ? this.find(e.target) : undefined;
      p?.load().then((ok) => { if (ok && !reduceMQ.matches) p.btn.hidden = false; });
    }), { rootMargin: '300px 0px' });

    const vis = new IntersectionObserver((es) => {
      es.forEach((e) => { const p = this.find(e.target); if (p) p.ratio = e.intersectionRatio; });
      for (const p of this.previews) {
        if (p.ratio < 0.15 && p.state === 'playing') { p.cancel(); if (this.current === p) this.current = null; }
      }
      this.next();
    }, { threshold: [0, 0.15, 0.3, 0.6, 0.8, 1] });

    for (const p of this.previews) {
      near.observe(p.el); vis.observe(p.el);
      p.setState('idle');

      const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse' && hoverMQ.matches) this.interact(p); };
      const onFocus = (e: FocusEvent) => {
        const t = e.target as HTMLElement;
        if (t.matches('.pcard-link') && t.matches(':focus-visible')) this.interact(p);
      };
      const onBtn = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation(); this.toggle(p); };
      p.card.addEventListener('pointerenter', onEnter);
      p.card.addEventListener('focusin', onFocus);
      p.btn.addEventListener('click', onBtn);
      this.cleanups.push(() => {
        p.card.removeEventListener('pointerenter', onEnter);
        p.card.removeEventListener('focusin', onFocus);
        p.btn.removeEventListener('click', onBtn);
        p.cancel();
      });
    }
    this.observers.push(near, vis);

    const onVis = () => {
      const c = this.current;
      if (!c) return;
      if (document.hidden && c.state === 'playing') { c.sysPaused = true; c.pause(); }
      else if (!document.hidden && c.sysPaused) { c.sysPaused = false; if (!c.userPaused) c.resume(); }
    };
    const onReduce = () => {
      if (reduceMQ.matches) { this.previews.forEach((p) => p.cancel()); this.current = null; }
      else this.next();
    };
    document.addEventListener('visibilitychange', onVis);
    reduceMQ.addEventListener('change', onReduce);
    this.cleanups.push(() => {
      document.removeEventListener('visibilitychange', onVis);
      reduceMQ.removeEventListener('change', onReduce);
    });
  }

  find(el: Element) { return this.previews.find((p) => p.el === el); }

  /** Autoplay the most visible preview that hasn't played yet, if nothing else is playing. */
  next() {
    if (reduceMQ.matches || document.hidden) return;
    if (this.current && this.current.state === 'playing') return; // a paused one doesn't block the others
    const cand = this.previews
      .filter((p) => p.ratio >= 0.6 && !p.autoplayed && !p.userPaused)
      .sort((a, b) => b.ratio - a.ratio)[0];
    if (cand) this.start(cand, 'auto');
  }

  async start(p: Preview, src: Source) {
    if (reduceMQ.matches) return;
    if (this.current && this.current !== p) this.current.cancel();
    this.current = p;
    const ok = await p.load();
    if (!ok || this.current !== p || reduceMQ.matches) return;
    if (src === 'auto' && (p.ratio < 0.6 || p.userPaused)) { this.current = null; return; }
    p.autoplayed = true; // played once this visit, by any means
    if (!p.play()) this.current = null;
  }

  /** Hover or keyboard focus: replay, unless it's already running or the user paused it. */
  interact(p: Preview) {
    if (reduceMQ.matches || p.userPaused || p.state !== 'idle') return;
    this.start(p, 'hover');
  }

  /** The round control: pause, resume or replay. */
  toggle(p: Preview) {
    if (p.state === 'playing') { p.userPaused = true; p.pause(); return; }
    p.userPaused = false;
    if (p.state === 'paused') {
      if (this.current && this.current !== p) this.current.cancel();
      this.current = p; p.resume();
    } else this.start(p, 'user');
  }

  /** Called when a preview finishes on its first frame. */
  ended(p: Preview) {
    if (this.current === p) this.current = null;
    this.next();
  }

  destroy() {
    this.observers.forEach((o) => o.disconnect());
    this.cleanups.forEach((f) => f());
    this.observers = []; this.cleanups = []; this.previews = []; this.current = null;
  }
})();

// Static site: set up once per page load and clean up when the page is left.
// (Also works if Astro's client router is added later.)
const boot = () => { controller.destroy(); controller.init(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', () => controller.destroy());
window.addEventListener('pagehide', (e) => { if (!e.persisted) controller.destroy(); });
