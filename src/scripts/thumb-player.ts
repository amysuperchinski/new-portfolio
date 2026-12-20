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
    // Timeline: hold the first screen, then each next screen (transition + hold), then back to screen 1.
    type Step = { from: number; to: number; at: number; dur: number; fx: string };
    const steps: Step[] = [];
    const num = (img: HTMLImageElement, k: string, d: number) => Number(img.dataset[k]) || d;
    let t = num(this.shots[0], 'hold', 1500);
    for (let i = 1; i <= n; i++) {
      const to = i % n;
      const fx = this.shots[to].dataset.fx || 'slide';
      const dur = num(this.shots[to], 'dur', fx === 'fade' ? FADE : SLIDE);
      steps.push({ from: i - 1, to, at: t, dur, fx });
      t += dur + (to === 0 ? 0 : num(this.shots[to], 'hold', 1300));
    }
    const total = t;

    const anims = this.shots.map((img, j) => {
      const frames: Keyframe[] = [{ offset: 0, opacity: j === 0 ? 1 : 0, transform: 'translateX(0)' }];
      const add = (ms: number, opacity: number, x = 0, easing = 'linear') =>
        frames.push({ offset: Math.min(1, ms / total), opacity, transform: `translateX(${x}%)`, easing });
      for (const s of steps) {
        const end = s.at + s.dur;
        if (s.fx === 'slide') {
          if (s.to === j) { add(s.at, 0, SHIFT, EASE); add(end, 1); }
          if (s.from === j) { add(s.at, 1, 0, EASE); add(end, 0, -SHIFT); }
          continue;
        }
        // Crossfade: whichever screen is on top does the fading, so it never dips through to black
        const incomingOnTop = s.to > s.from;
        if (s.to === j) {
          if (incomingOnTop) { add(s.at, 0, 0, 'ease-in-out'); add(end, 1); }
          else { add(s.at, 0); add(s.at, 1); } // already fully visible underneath
        }
        if (s.from === j) {
          if (incomingOnTop) { add(end, 1); add(end, 0); }
          else { add(s.at, 1, 0, 'ease-in-out'); add(end, 0); }
        }
      }
      const last = frames[frames.length - 1];
      if (last.offset !== 1) frames.push({ offset: 1, opacity: last.opacity, transform: last.transform });
      frames.forEach((f, k) => { if (k && (f.offset as number) < (frames[k - 1].offset as number)) f.offset = frames[k - 1].offset; });
      return img.animate(frames, { duration: total, fill: 'none' });
    });
    const rig = this.reframe(steps, total);
    return rig ? [...anims, rig] : anims;
  }

  /** Moves the whole phone up when a screen's important controls sit below the visible area. */
  private reframe(steps: { to: number; at: number; dur: number }[], total: number): Animation | null {
    const rig = this.el.querySelector<HTMLElement>('.tphone-rig');
    const view = this.el.querySelector<HTMLElement>('.tphone-view');
    if (!rig || !view) return null;
    const frame = this.el.getBoundingClientRect();
    const v = view.getBoundingClientRect(); // measured at rest, so it matches the current size
    const margin = frame.height * 0.05;
    const lift = (j: number) => {
      const f = Number(this.shots[j].dataset.focus);
      if (!f) return 0;
      return Math.max(0, Math.round(v.top + f * v.height + margin - frame.bottom));
    };
    const MOVE = 750;
    const points: [number, number][] = [[0, 0]];
    let cur = 0;
    for (const s of steps) {
      const target = lift(s.to);
      if (target === cur) continue; // same focal area: don't move
      // Moving up: once the new screen is fully in. Moving down: done before the next screen appears.
      // (So a screen cropped at the bottom is never seen lifted.)
      const start = target > cur ? s.at + s.dur : Math.max(points[points.length - 1][0], s.at - MOVE);
      points.push([start, cur], [start + MOVE, target]);
      cur = target;
    }
    if (points.length === 1) return null;
    const dur = Math.max(total, points[points.length - 1][0]);
    if (points[points.length - 1][0] < dur) points.push([dur, cur]);
    const frames: Keyframe[] = points.map(([ms, y], i) => ({
      offset: ms / dur,
      transform: `translateY(${-y}px)`,
      easing: i < points.length - 1 && points[i + 1][1] !== y ? 'cubic-bezier(0.45, 0, 0.55, 1)' : 'linear',
    }));
    return rig.animate(frames, { duration: dur, fill: 'none' });
  }
}

/** One browser window: a resting screenshot (scrolls gently if taller than the window),
 *  then the following screenshots crossfade in, then it fades back to the resting frame. */
class ScrollPreview extends Preview {
  page = this.el.querySelector<HTMLImageElement>('.tb-page:not(.tb-page--reset)')!;
  reset = this.el.querySelector<HTMLImageElement>('.tb-page--reset')!;
  nexts = [...this.el.querySelectorAll<HTMLImageElement>('.tb-next')];
  view = this.el.querySelector<HTMLElement>('.tbrowser-view')!;

  protected async prepare() {
    this.page.loading = 'eager';
    await this.page.decode();
    await Promise.all(this.nexts.map((img) => { if (!img.getAttribute('src')) img.src = img.dataset.src!; return img.decode(); }));
    this.reset.src = this.page.currentSrc || this.page.src;
    await this.reset.decode();
  }

  protected build(): Animation[] {
    const FADE_IN = 400, FADE_BACK = 450;
    const vh = this.view.clientHeight; // the content area only (the toolbar is outside .tbrowser-view)
    type Stop = { at: number; anchor: 'top' | 'bottom'; hold: number };
    const ease = 'cubic-bezier(0.45, 0, 0.35, 1)';

    /** Time track for one screenshot: its own height, its own scroll distance, always starting at 0. */
    const plan = (img: HTMLImageElement, start: number) => {
      const h = img.getBoundingClientRect().height;
      const dist = Math.max(0, Math.round(h - vh));
      const points: [number, number][] = [[start, 0]];
      let t = start + (Number(img.dataset.hold) || 2000), y = 0;
      points.push([t, 0]);
      if (dist > 24) { // never scroll something that already fits
        let stops: Stop[] = [];
        try { stops = JSON.parse(img.dataset.path || '[]'); } catch {}
        for (const s of stops) {
          const target = Math.round(Math.min(dist, Math.max(0, s.anchor === 'bottom' ? s.at * h - vh : s.at * h)));
          if (Math.abs(target - y) < 4) continue;
          t += Math.min(1600, Math.max(900, Math.abs(target - y) * 4)); // gentle, proportional to distance
          y = target;
          points.push([t, y]);
          t += s.hold;
          points.push([t, y]);
        }
      }
      return { points, end: t };
    };
    const toFrames = (points: [number, number][], total: number): Keyframe[] => {
      const pts = points[0][0] > 0 ? [[0, 0] as [number, number], ...points] : points;
      if (pts[pts.length - 1][0] < total) pts.push([total, pts[pts.length - 1][1]]);
      return pts.map(([ms, y], i) => ({
        offset: Math.min(1, ms / total),
        transform: `translateY(${-y}px)`,
        easing: i < pts.length - 1 && pts[i + 1][1] !== y ? ease : 'linear',
      }));
    };

    const tracks: { img: HTMLImageElement; points: [number, number][]; fadeAt?: number }[] = [];
    let t = 0;
    const first = plan(this.page, 0);
    tracks.push({ img: this.page, points: first.points });
    t = first.end;
    for (const img of this.nexts) {
      const fadeAt = t;
      const p = plan(img, t + FADE_IN);
      tracks.push({ img, points: p.points, fadeAt });
      t = p.end;
    }
    if (tracks.length === 1 && tracks[0].points.length <= 2) return [];
    const total = t + FADE_BACK;

    const fadeIn = (img: HTMLElement, at: number, dur: number) => img.animate([
      { offset: 0, opacity: 0 },
      { offset: at / total, opacity: 0, easing: 'ease-in-out' },
      { offset: Math.min(1, (at + dur) / total), opacity: 1 },
      { offset: 1, opacity: 1 },
    ], { duration: total, fill: 'none' });

    const anims: Animation[] = [];
    for (const tr of tracks) {
      anims.push(tr.img.animate(toFrames(tr.points, total), { duration: total, fill: 'none' }));
      if (tr.fadeAt !== undefined) anims.push(fadeIn(tr.img, tr.fadeAt, FADE_IN));
    }
    // Back to the resting frame (top of the first screenshot) with a crossfade, never a fast scroll up
    anims.push(fadeIn(this.reset, total - FADE_BACK, FADE_BACK));
    return anims;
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
    const widths = new Map<Element, number>();
    const ro = new ResizeObserver((es) => es.forEach((e) => {
      const w = Math.round(e.contentRect.width), prev = widths.get(e.target);
      widths.set(e.target, w);
      const p = this.find(e.target);
      if (p && prev !== undefined && prev !== w && p.state !== 'idle') { p.cancel(); if (this.current === p) this.current = null; }
    }));
    this.previews.forEach((p) => ro.observe(p.el));
    this.cleanups.push(() => ro.disconnect());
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
