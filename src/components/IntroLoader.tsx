import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { skills } from '../content/skills';
import { SkillIcon } from './SkillIcon';
import { INTRO_LANDED_EVENT, projectScene, SCENE_READY_EVENT, type ScreenPlacement } from './heroHandoff';
import './intro-loader.css';

const SEEN_KEY = 'portfolio:intro-seen';
/** Fired when the intro starts handing over to the hero, so the hero copy can animate in underneath. */
export const INTRO_REVEAL_EVENT = 'portfolio:intro-reveal';
const MAX_WAIT_MS = 5000;

/** The intro plays once per browser session. */
export function shouldPlayIntro() {
  try { return sessionStorage.getItem(SEEN_KEY) !== '1'; } catch { return true; }
}

function markIntroSeen() {
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked: the intro simply plays again */ }
}

// Where each badge lands on the plinth: a row of four, then three stacked on top.
const SLOTS = [
  { left: 4, top: 60, rotation: -7 }, { left: 27, top: 62, rotation: 4 }, { left: 50, top: 60, rotation: -3 }, { left: 73, top: 62, rotation: 8 },
  { left: 15, top: 37, rotation: 6 }, { left: 39, top: 35, rotation: -6 }, { left: 62, top: 38, rotation: 5 },
] as const;

// The flight of the badges from the plinth into the hero picture.
const FLIGHT_SECONDS = 0.8;
const FLIGHT_STAGGER = 0.05;
const FLIGHT_ARC_PX = 46;
const HANDOFF_SECONDS = 0.3;
/** How long the landed badges wait for the 3D scene before handing over anyway. */
const SCENE_WAIT_MS = 4000;

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

/** Resolves when the fonts and the hero portrait are ready, or after `MAX_WAIT_MS` at the latest. */
function assetsReady() {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const portrait = document.querySelector<HTMLImageElement>('.hero-portrait');
  const image = !portrait || portrait.complete ? Promise.resolve() : new Promise<void>(resolve => {
    portrait.addEventListener('load', () => resolve(), { once: true });
    portrait.addEventListener('error', () => resolve(), { once: true });
  });
  return Promise.race([Promise.all([fonts, image]).then(() => undefined), wait(MAX_WAIT_MS)]);
}

function lockScroll() {
  const html = document.documentElement;
  const previous = { overflow: html.style.overflow, gutter: html.style.scrollbarGutter };
  html.style.scrollbarGutter = 'stable';
  html.style.overflow = 'hidden';
  return () => { html.style.overflow = previous.overflow; html.style.scrollbarGutter = previous.gutter; };
}

/** Jumps straight to a section when the visitor arrived through a link such as /#projects. */
function jumpToHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (target && id !== 'hero') target.scrollIntoView({ behavior: 'instant', block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'instant' });
  return Boolean(target && id !== 'hero');
}

/** Screen placement of a flat hero element: its centre, its own size and its 2D rotation, its parents' included. */
function placementOf(element: HTMLElement, within: HTMLElement): ScreenPlacement {
  const rect = element.getBoundingClientRect();
  let angle = 0;
  for (let node: HTMLElement | null = element; node && node !== within; node = node.parentElement) {
    const transform = getComputedStyle(node).transform;
    if (transform && transform !== 'none') { const m = new DOMMatrix(transform); angle += Math.atan2(m.b, m.a); }
  }
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, width: element.offsetWidth, height: element.offsetHeight, rotations: [['Z', angle]] };
}

interface HeroTargets { kind: 'scene' | 'static'; badges: ScreenPlacement[]; plinth: ScreenPlacement; flatTiles: HTMLElement[] }

/**
 * Where the hero's own badges and plinth are on screen, or null when the hero picture is not on screen to land on.
 * The 3D badges are worked out from the scene's layout, since the scene only starts after the landing.
 */
function heroTargets(count: number): HeroTargets | null {
  const art = document.querySelector<HTMLElement>('.hero-art');
  const shell = art?.querySelector<HTMLElement>('.scene-shell');
  if (!art || !shell) return null;
  const box = art.getBoundingClientRect();
  if (box.width === 0 || box.top >= innerHeight || box.bottom <= 0) return null;
  if (art.dataset.badges === 'scene') return { kind: 'scene', ...projectScene(shell.getBoundingClientRect(), count), flatTiles: [] };
  const tiles = Array.from(shell.querySelectorAll<HTMLElement>('.clay-tile')).slice(0, count);
  const plinth = shell.querySelector<HTMLElement>('.static-plinth');
  if (tiles.length < count || !plinth) return null;
  // Hold the drift still so the badges land where the flat ones are, then let it carry on after the handover.
  tiles.forEach(tile => { tile.style.animationPlayState = 'paused'; });
  return { kind: 'static', badges: tiles.map(tile => placementOf(tile, shell)), plinth: placementOf(plinth, shell), flatTiles: tiles };
}

interface Flight { element: HTMLElement; start: { x: number; y: number; width: number; height: number; rotation: number }; target: ScreenPlacement; arc: number }

/** Draws an element `progress` (0 to 1) of the way along its flight, rising in an arc on the way. */
function drawFlight({ element, start, target, arc }: Flight, progress: number) {
  const x = (target.x - start.x) * progress;
  const y = (target.y - start.y) * progress - Math.sin(Math.PI * progress) * arc;
  const turn = target.rotations.map(([axis, angle]) => `rotate${axis}(${angle * progress}rad)`).join(' ');
  const scaleX = 1 + (target.width / start.width - 1) * progress;
  const scaleY = 1 + (target.height / start.height - 1) * progress;
  element.style.transform = `translate(${x}px, ${y}px) rotateZ(${start.rotation * (1 - progress)}rad) ${turn} scale(${scaleX}, ${scaleY})`;
}

export function IntroLoader({ onDone }: { onDone: () => void }) {
  const overlay = useRef<HTMLDivElement>(null);
  const featured = skills.filter(s => s.featured);

  useLayoutEffect(() => {
    const root = overlay.current;
    if (!root) return;
    markIntroSeen();
    const unlock = lockScroll();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = gsap.utils.selector(root);
    const stage = q('.intro-stage')[0] as HTMLElement;
    const tiles = q('.intro-tile');
    const counter = { value: 0 };
    const counterText = q('.intro-count-value')[0] as HTMLElement;
    const drawCounter = () => { counterText.textContent = String(Math.round(counter.value)).padStart(3, '0'); };
    const ready = assetsReady();
    let cancelled = false;
    let idle: gsap.core.Tween | undefined;
    /** Undo steps for things done outside GSAP: listeners and paused CSS animations. */
    const disposers: (() => void)[] = [];
    const dispose = () => disposers.splice(0).forEach(undo => undo());
    const reveal = () => window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
    const finish = () => { if (!cancelled) { dispose(); unlock(); onDone(); } };

    // A context so the cleanup can put every element back, which matters when React runs the effect twice.
    const ctx = gsap.context(() => {
      gsap.set('.hero-art', { opacity: 0 });
      // In the full intro the timeline only runs up to the handover; the badges' landing finishes the intro.
      const tl = gsap.timeline({ onComplete: reduced ? finish : undefined });

      if (reduced) {
        // Calm version for visitors who ask their system for less motion: fades only, nothing travels.
        tl.from(q('.intro-plinth, .intro-wordmark, .intro-count'), { opacity: 0, duration: 0.5, ease: 'power1.out' })
          .to(counter, { value: 99, duration: 1, ease: 'none', onUpdate: drawCounter }, 0)
          .addPause('+=0.1', () => { ready.then(() => { if (!cancelled) tl.resume(); }); })
          .to(counter, { value: 100, duration: 0.1, onUpdate: drawCounter })
          .add(() => { jumpToHash(); reveal(); })
          .to('.hero-art', { opacity: 1, duration: 0.5, ease: 'power1.out' })
          .to(root, { opacity: 0, duration: 0.5, ease: 'power1.out' }, '<');
        return;
      }

      const dropFrom = -(innerHeight * 0.6 + stage.getBoundingClientRect().height);
      gsap.set(tiles, { y: dropFrom, opacity: 1, transformOrigin: '50% 100%' });

      // 0.0 - 0.25: the plinth rises and the wordmark appears.
      tl.from(q('.intro-plinth'), { y: 40, opacity: 0, duration: 0.45, ease: 'back.out(1.6)' }, 0)
        .from(q('.intro-wordmark > span'), { y: 24, opacity: 0, stagger: 0.04, duration: 0.4, ease: 'back.out(2)' }, 0.05)
        .from(q('.intro-count'), { opacity: 0, duration: 0.3 }, 0.1);

      // 0.25 - 1.36: the badges fall one by one, squash on landing and spring back.
      const dropStart = 0.25, gap = 0.08, fall = 0.38;
      tiles.forEach((tile, i) => {
        const land = dropStart + i * gap + fall;
        tl.to(tile, { y: 0, duration: fall, ease: 'power2.in' }, dropStart + i * gap)
          .to(tile, { scaleX: 1.16, scaleY: 0.8, duration: 0.07, ease: 'power1.out' }, land)
          .to(tile, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'elastic.out(1.1, 0.45)' }, land + 0.07)
          .to(q('.intro-plinth'), { y: 3, duration: 0.06, yoyo: true, repeat: 1, ease: 'power1.out' }, land);
      });
      const landed = dropStart + (tiles.length - 1) * gap + fall + 0.25;
      tl.to(counter, { value: 99, duration: landed, ease: 'power1.inOut', onUpdate: drawCounter }, 0);

      // On a slow connection the badges keep floating, with the count held at 99, until the page is ready.
      tl.addPause(landed, () => {
        ready.then(() => { if (!cancelled) { idle?.kill(); gsap.to(stage, { y: 0, duration: 0.2 }); tl.resume(); } });
        if (!cancelled) idle = gsap.to(stage, { y: -8, duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.1 });
      });

      // 1.36 - 1.66: the count completes and the dot of "rafly." bounces once.
      tl.to(counter, { value: 100, duration: 0.15, onUpdate: drawCounter }, landed)
        .to(q('.intro-dot'), { y: -22, duration: 0.15, ease: 'power2.out' }, landed)
        .to(q('.intro-dot'), { y: 0, duration: 0.15, ease: 'bounce.out' }, landed + 0.15);

      // The hero's own badges stay hidden until the intro's badges have landed exactly where they are.
      gsap.set('.hero-art .scene-shell', { opacity: 0 });

      // 1.66 - 2.6: each badge flies in an arc to the place of its twin in the hero, the plinth onto the hero's plinth,
      // while the page fades in around them. Then the hero's badges take over in the same spots.
      const exit = landed + 0.3;
      tl.add(() => ctx.add(() => {
        idle?.kill();
        gsap.set(stage, { y: 0 });
        const heroBelow = jumpToHash();
        reveal();
        const targets = heroBelow ? null : heroTargets(tiles.length);
        const handOver = (seconds: number) => {
          targets?.flatTiles.forEach(tile => { tile.style.animationPlayState = ''; });
          gsap.to('.hero-art .scene-shell', { opacity: 1, duration: seconds, ease: 'power1.inOut' });
          gsap.to(stage, { opacity: 0, duration: seconds, ease: 'power1.inOut', onComplete: finish });
        };
        if (!targets) {
          // Nothing on screen to land on (the visitor came for another section): the stack just fades away.
          gsap.to(stage, { scale: 0.92, duration: 0.45, ease: 'power2.in' });
          handOver(0.45);
          return;
        }
        disposers.push(() => targets.flatTiles.forEach(tile => { tile.style.animationPlayState = ''; }));

        const plinth = q('.intro-plinth')[0] as HTMLElement;
        const flights: Flight[] = [
          ...tiles.map((tile, i) => ({ element: tile, rotation: SLOTS[i].rotation * Math.PI / 180, target: targets.badges[i], arc: FLIGHT_ARC_PX })),
          { element: plinth, rotation: 0, target: targets.plinth, arc: 0 },
        ].map(({ element, rotation, target, arc }) => {
          const box = element.getBoundingClientRect();
          return { element, target, arc, start: { x: box.left + box.width / 2, y: box.top + box.height / 2, width: element.offsetWidth, height: element.offsetHeight, rotation } };
        });
        // The slots' own tilt moves into each flight, so every badge travels in screen space.
        q('.intro-slot').forEach(slot => { slot.style.rotate = '0deg'; });
        flights.forEach((flight, i) => {
          flight.element.style.transformOrigin = '50% 50%';
          drawFlight(flight, 0);
          const progress = { value: 0 };
          gsap.to(progress, {
            value: 1, duration: FLIGHT_SECONDS, delay: i < tiles.length ? i * FLIGHT_STAGGER : 0, ease: 'power3.inOut',
            onUpdate: () => drawFlight(flight, progress.value),
          });
        });

        const landing = FLIGHT_SECONDS + (tiles.length - 1) * FLIGHT_STAGGER;
        gsap.delayedCall(landing, () => {
          if (targets.kind === 'static') { handOver(HANDOFF_SECONDS); return; }
          // The 3D scene starts now, under the landed badges, and takes over once it has drawn its first frame.
          // Any input from the visitor hands over straight away rather than keeping the page waiting.
          let handed = false;
          const take = (seconds: number) => { if (!handed) { handed = true; dispose(); handOver(seconds); } };
          const sceneReady = () => take(HANDOFF_SECONDS);
          const hurry = () => take(0.15);
          const timer = setTimeout(sceneReady, SCENE_WAIT_MS);
          window.addEventListener(SCENE_READY_EVENT, sceneReady);
          root.addEventListener('pointerdown', hurry);
          root.addEventListener('wheel', hurry, { passive: true });
          root.addEventListener('touchstart', hurry, { passive: true });
          window.addEventListener('keydown', hurry);
          disposers.push(() => {
            clearTimeout(timer);
            window.removeEventListener(SCENE_READY_EVENT, sceneReady);
            root.removeEventListener('pointerdown', hurry);
            root.removeEventListener('wheel', hurry);
            root.removeEventListener('touchstart', hurry);
            window.removeEventListener('keydown', hurry);
          });
          window.dispatchEvent(new Event(INTRO_LANDED_EVENT));
        });
      }), exit)
        .to(q('.intro-wordmark, .intro-count'), { y: -16, opacity: 0, duration: 0.25, ease: 'power2.in' }, exit)
        .to(root, { backgroundColor: 'rgba(245, 245, 239, 0)', duration: 0.5, ease: 'power1.inOut' }, exit + 0.1)
        .to('.hero-art', { opacity: 1, duration: 0.45, ease: 'power1.out' }, exit + 0.25);
    });

    return () => {
      cancelled = true;
      idle?.kill();
      dispose();
      ctx.revert();
      unlock();
    };
  }, [onDone]);

  return <div ref={overlay} className="intro-loader" aria-hidden="true">
    <div className="intro-stage">
      <div className="intro-plinth" />
      {featured.slice(0, SLOTS.length).map((skill, i) => (
        <div key={skill.id} className="intro-slot" style={{ left: `${SLOTS[i].left}%`, top: `${SLOTS[i].top}%`, rotate: `${SLOTS[i].rotation}deg` }}>
          <div className="intro-tile" style={{ backgroundColor: skill.color }}><SkillIcon skill={skill} /></div>
        </div>
      ))}
    </div>
    <p className="intro-wordmark">{'rafly'.split('').map((letter, i) => <span key={i}>{letter}</span>)}<span className="intro-dot">.</span></p>
    <p className="intro-count"><span className="intro-count-value">000</span><span>%</span></p>
  </div>;
}
