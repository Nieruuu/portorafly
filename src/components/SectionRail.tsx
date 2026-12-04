import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { site } from '../content/site';
import './section-rail.css';

const icons: Record<string, ReactNode> = {
  hero: <path d="M3.5 10.5 12 4l8.5 6.5V20h-5.5v-5.5h-6V20H3.5z" />,
  about: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20.5c.6-3.9 3.7-6 7.5-6s6.9 2.1 7.5 6" /></>,
  projects: <path d="m8 7.5-4.5 4.5L8 16.5m8-9 4.5 4.5-4.5 4.5M13.6 5l-3.2 14" />,
  certificates: <><circle cx="12" cy="9" r="5.5" /><path d="m8.6 13.4-1.4 7.6 4.8-2.6 4.8 2.6-1.4-7.6" /></>,
  skills: <><path d="m12 3.5 8.5 4.75L12 13 3.5 8.25z" /><path d="m3.5 12.25 8.5 4.75 8.5-4.75M3.5 16.25 12 21l8.5-4.75" /></>,
  contact: <><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4 7.5 8 5.5 8-5.5" /></>,
};

const sections = [{ id: 'hero', label: 'Beranda' }, ...site.navigation];
const RING = 2 * Math.PI * 19;

/** The scroll range a section really occupies: a pinned section's spacer, otherwise the section itself. */
function extent(element: HTMLElement) {
  const parent = element.parentElement;
  return parent?.classList.contains('pin-spacer') ? parent : element;
}

export function SectionRail() {
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const marker = innerHeight * 0.45;
      const scrollable = document.documentElement.scrollHeight - innerHeight;
      const atEnd = scrollable - scrollY < 4;
      let current = 0;
      const progress = sections.map(({ id }, index) => {
        const target = document.getElementById(id);
        if (!target) return 0;
        const box = extent(target).getBoundingClientRect();
        if (box.top <= marker) current = index;
        return Math.min(1, Math.max(0, (marker - box.top) / Math.max(box.height, 1)));
      });
      if (atEnd) current = sections.length - 1;
      progress.forEach((value, index) => element.style.setProperty(`--p${index}`, (atEnd || index < current ? 1 : value).toFixed(3)));
      const fill = atEnd ? 1 : (current + progress[current]) / (sections.length - 1);
      element.style.setProperty('--rail-fill', Math.min(1, fill).toFixed(4));
      element.style.setProperty('--page', (scrollable > 0 ? scrollY / scrollable : 0).toFixed(4));
      element.dataset.percent = String(Math.round((scrollable > 0 ? scrollY / scrollable : 0) * 100));
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, []);

  return <nav ref={rail} className="section-rail" aria-label="Navigasi section" style={{ '--count': sections.length } as CSSProperties}>
    <ol>
      <li className="rail-track" aria-hidden="true"><span /></li>
      {sections.map((section, index) => {
        const state = index === active ? 'active' : index < active ? 'passed' : 'upcoming';
        return <li key={section.id} className={`rail-item is-${state}`} style={{ '--progress': `var(--p${index}, 0)` } as CSSProperties}>
          <a href={`#${section.id}`} aria-current={index === active ? 'location' : undefined}>
            <svg className="rail-ring" viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="19" />
              <circle cx="22" cy="22" r="19" style={{ strokeDasharray: RING }} />
            </svg>
            <svg className="rail-icon" viewBox="0 0 24 24" aria-hidden="true">{icons[section.id]}</svg>
            <span className="rail-label"><span className="rail-index" aria-hidden="true">{String(index).padStart(2, '0')}</span>{section.label}</span>
          </a>
        </li>;
      })}
    </ol>
    <span className="rail-percent" aria-hidden="true" />
  </nav>;
}
