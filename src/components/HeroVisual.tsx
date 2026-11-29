import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { skills } from '../content/skills';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { SkillIcon } from './SkillIcon';
import portrait from '../../assets/rafly-portrait.webp';
import './hero-portrait.css';
const TechScene = lazy(() => import('./TechScene'));

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function StaticBadges({ motion = false }: { motion?: boolean }) {
  const badges = useRef<HTMLDivElement>(null);
  const featured = skills.filter(s => s.featured);
  useEffect(() => {
    if (!motion || !badges.current) return;
    const tiles = Array.from(badges.current.querySelectorAll<HTMLElement>('.clay-tile-position'));
    const journey = gsap.timeline({ paused: true });
    const finalBadgePositions = [
      ['0%', '0%'], ['0%', '25%'], ['0%', '50%'], ['0%', '75%'],
      ['75%', '0%'], ['75%', '25%'], ['75%', '50%'],
    ] as const;
    tiles.forEach((tile, i) => {
      const [left, top] = finalBadgePositions[i] ?? ['0%', '0%'];
      journey.to(tile, { left, top, duration: 1, ease: 'none' }, 0);
    });
    const plinth = badges.current.querySelector('.static-plinth');
    if (plinth) journey.to(plinth, { y: 18, duration: 1, ease: 'none' }, 0);
    const sync = (event: Event) => journey.progress((event as CustomEvent<number>).detail ?? 0);
    window.addEventListener('portfolio:hero-progress', sync);
    sync(new CustomEvent('portfolio:hero-progress', { detail: 0 }));
    return () => {
      window.removeEventListener('portfolio:hero-progress', sync);
      journey.kill();
    };
  }, [motion]);
  return <div ref={badges} className={`static-badges${motion ? ' badges-drifting' : ''}`} aria-hidden="true">{featured.map((skill, i) => {
    const angle = i / featured.length * Math.PI * 2 + 0.2;
    return <div className="clay-tile-position" key={skill.id} style={{ left: `${37 + Math.cos(angle) * 36}%`, top: `${38 - Math.sin(angle) * 36}%`, transform: `rotate(${Math.sin(i * 3) * 14}deg)` }}><div className="clay-tile" style={{ backgroundColor: skill.color, animationDelay: `${i * -0.8}s` }}><SkillIcon skill={skill} /></div></div>;
  })}<div className="static-plinth" /></div>;
}

export function HeroVisual({ motion = true }: { motion?: boolean }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const narrow = useMediaQuery('(max-width: 600px)');
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    setSupported(Boolean(context));
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { rootMargin: '100px' });
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const animated = motion && supported && !reduced && !failed && visible && !narrow;
  const fallback = <StaticBadges motion={motion && !reduced && visible} />;
  return <div className="hero-art" ref={host}>
    <img className="hero-portrait" src={portrait} alt="Foto Rafly Sugiarto di kawasan perbukitan" />
    <div className="art-caption"><span className="tiny-orbit" /> Teknologi yang saya gunakan</div>
    <div className="scene-shell" role="img" aria-label={`Logo teknologi: ${skills.filter(s => s.featured).map(s => s.name).join(', ')}`}>
      <SceneBoundary fallback={fallback}>
        {animated ? <Suspense fallback={fallback}><TechScene onFailure={() => setFailed(true)} /></Suspense> : fallback}
      </SceneBoundary>
    </div>

  </div>;
}
