import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { site } from './content/site';
import { type Project } from './content/projects';
import { skills } from './content/skills';
import { HeroVisual } from './components/HeroVisual';
import { ProjectGallery } from './components/ProjectGallery';
import { CertificateGallery } from './components/CertificateGallery';
import { ProjectSiteLink } from './components/ProjectSiteLink';
import { AttendancePreview } from './components/AttendancePreview';
import { useMediaQuery } from './hooks/useMediaQuery';
import { SkillsWorkbench } from './components/SkillsWorkbench';
import { AboutSection, ContactSection } from './components/ProfileSections';
import { NeighborhoodPreview } from './components/NeighborhoodPreview';
import { SectionRail } from './components/SectionRail';
import { INTRO_REVEAL_EVENT, IntroLoader, shouldPlayIntro } from './components/IntroLoader';
import cvUrl from '../assets/CV-Rafly-Sugiarto.pdf?url';
import './motion.css';
import './sections.css';
gsap.registerPlugin(ScrollTrigger);

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-6-6 6 6-6 6'} /></svg>;
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) return <img src={project.image} alt={project.imageAlt} loading="lazy" width="1200" height="750" />;
  if (project.id === 'school-attendance-app') return <AttendancePreview />;
  if (project.id === 'komplek-hari-bahagia') return <NeighborhoodPreview />;
  return <div className="revishit-visual" aria-label="Ringkasan alur aplikasi Revishit">
    <div className="rev-brand">revishit</div>
    <div className="flow-board"><span>Alur aplikasi</span><strong>Langkah berikutnya,<br />lebih terarah.</strong>
      <div className="flow-step"><span className="flow-dot" />Pendaftaran <span>✓</span></div>
      <div className="flow-step"><span className="flow-dot" />Membership <span>✓</span></div>
      <div className="flow-step current"><span className="flow-dot" />Review dokumen <Arrow /></div>
    </div>
    <span className="rev-footnote">Member area & content management</span>
  </div>;
}

function ProjectDialog({ project, close }: { project: Project | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project) return;
    const element = dialog.current;
    element?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { element?.close(); document.body.style.overflow = previousOverflow; };
  }, [project]);
  return <dialog ref={dialog} className="project-dialog" aria-labelledby="dialog-title" onClose={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
    {project && <><button className="close-dialog" onClick={close} aria-label="Tutup detail proyek">×</button>
      <p className="section-label">{project.category}</p><h2 id="dialog-title">{project.title}</h2>
      <p>{project.description}</p><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      <div className="project-tags">{project.skills.map(id => <span key={id}>{skills.find(s => s.id === id)?.name}</span>)}{project.tags?.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="dialog-links">
        <ProjectSiteLink project={project} />
        {project.github && <a className="button primary" href={project.github} target="_blank" rel="noreferrer">Lihat repositori <Arrow diagonal /></a>}
      </div>
      {project.visibility === 'confidential' && <p className="confidential-note">Kode sumber merupakan aset internal perusahaan.</p>}
    </>}
  </dialog>;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const motion = !reduced;
  const root = useRef<HTMLDivElement>(null);
  const [introPlaying, setIntroPlaying] = useState(shouldPlayIntro);
  const introWaiting = useRef(introPlaying);
  const endIntro = useCallback(() => setIntroPlaying(false), []);
  useEffect(() => {
    const revealed = () => { introWaiting.current = false; };
    window.addEventListener(INTRO_REVEAL_EVENT, revealed);
    return () => window.removeEventListener(INTRO_REVEAL_EVENT, revealed);
  }, []);
  useLayoutEffect(() => {
    if (!motion) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      // While the intro plays, the hero copy waits hidden and comes in as the intro hands over.
      const heroIn = gsap.from('.hero-copy > *', { y: 18, opacity: 0, stagger: 0.09, duration: 0.7, ease: 'power2.out', paused: introWaiting.current });
      const playHero = () => heroIn.play();
      window.addEventListener(INTRO_REVEAL_EVENT, playHero);
      const reveal = (targets: string, trigger: string) => gsap.from(targets, {
        y: 34, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger, start: 'top 78%', once: true },
      });
      reveal('#gallery-heading', '#projects');
      reveal('.certificate-heading > div > *, .certificate-heading > p, .certificate-count', '#certificates');
      reveal('.workshop-intro > *', '#skills');
      reveal('.contact-poster-copy > *', '#contact');
      gsap.set('.certificate-grid > li', { y: 60, opacity: 0, rotation: (i: number) => (i % 3 - 1) * 2.5, transformOrigin: '50% 100%' });
      ScrollTrigger.batch('.certificate-grid > li', {
        start: 'top 88%', once: true,
        onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, rotation: 0, stagger: 0.09, duration: 0.85, ease: 'power3.out', overwrite: true }),
      });
      gsap.from('.workbench', { y: 38, rotation: 1.5, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger: '#skills', start: 'top 72%', once: true } });
      gsap.from('.profile-intro > *, .profile-story > p, .profile-experience-heading', {
        y: 28, opacity: 0, stagger: 0.09, duration: 0.75, ease: 'power2.out',
        scrollTrigger: { trigger: '#about', start: 'top 72%', once: true },
      });
      gsap.from('.profile-timeline article', {
        y: 30, opacity: 0, stagger: 0.16, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: '.profile-timeline', start: 'top 78%', once: true },
      });
      gsap.fromTo('.profile-monogram', { y: 22, rotation: -9 }, { y: -28, rotation: 3, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      gsap.fromTo('.profile-sticker', { y: 15, rotation: 12 }, { y: -38, rotation: -4, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      gsap.from('.contact-stamp', { rotation: -35, scale: 0.8, ease: 'none',
        scrollTrigger: { trigger: '.contact-envelope', start: 'top 95%', end: 'center 55%', scrub: true } });
      gsap.fromTo('.contact-envelope', { rotation: -10, y: 30 }, { rotation: 3, y: -12, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: 0.8 } });
      return () => window.removeEventListener(INTRO_REVEAL_EVENT, playHero);
    });
    media.add('(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      const hero = document.querySelector('#hero');
      hero?.classList.add('hero-journey');
      const timeline = gsap.timeline({
        onUpdate: () => window.dispatchEvent(new CustomEvent('portfolio:hero-progress', { detail: timeline.progress() })),
        scrollTrigger: {
        id: 'hero-journey', trigger: hero, start: 'top 88px', end: () => `+=${innerHeight * 0.85}`,
        pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 10,
      } });
      timeline.to('.hero-copy', { y: -70, scale: 0.93, autoAlpha: 0, duration: 0.65, ease: 'power1.in' }, 0)
        .fromTo('.hero-transition', { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 0.4)
        .to('.hero-art', { x: -30, scale: 1.08, duration: 1, ease: 'none' }, 0)
        .to('.hero-footer', { autoAlpha: 0, duration: 0.2 }, 0);
      return () => hero?.classList.remove('hero-journey');
    });
    media.add('(max-width: 899px) and (prefers-reduced-motion: no-preference), (max-height: 699px) and (prefers-reduced-motion: no-preference)', () => {
      // Here the hero is taller than the viewport, so it is never pinned: pinning froze the page
      // with the portrait half off-screen. The art only drifts with normal scrolling, and the
      // badges keep their orbit because no hero-progress is sent.
      gsap.to('.hero-art', {
        y: -40, ease: 'none',
        scrollTrigger: { id: 'hero-art-drift', trigger: '.hero-art', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      });
    });
    const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(refresh); media.revert(); };
  }, [motion]);
  return <div ref={root} className={motion ? 'motion-on' : 'motion-off'}>
    {introPlaying && <IntroLoader onDone={endIntro} />}
    <a className="skip-link" href="#main">Lewati ke konten</a>
    <header className="site-header"><a className="wordmark" href="#hero" aria-label={`${site.name}, beranda`}>rafly<span className="wordmark-dot">.</span></a>
      <nav className="header-actions" aria-label="Aksi cepat">
        <a className="header-cv" href={cvUrl} download="CV-Rafly-Sugiarto.pdf">Unduh CV</a>
        <a href="#contact">Hubungi saya <Arrow diagonal /></a>
      </nav>
    </header>
    <SectionRail />
    <main id="main">
      <section className="hero wrap" id="hero">
        <div className="hero-copy"><p className="hero-intro">Halo, saya {site.name}<span className="hello-mark" aria-hidden="true">✳</span></p>
          <h1>{site.headline.map(line => <span key={line}>{line}</span>)}</h1>
          <p className="hero-description">{site.intro}</p>
          <nav className="hero-socials" aria-label="Media sosial Rafly">
            {site.links.map(link => (
              <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={link.iconPath} /></svg>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="hero-actions">
            <a className="button primary" href="#about">Kenali saya <Arrow /></a>
            <a className="button cv-download" href={cvUrl} download="CV-Rafly-Sugiarto.pdf">
              Unduh CV
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
              </svg>
            </a>
            <a className="text-link" href={`mailto:${site.email}`}>Kirim email <Arrow diagonal /></a>
          </div>
          <p className="hero-role">{site.role}</p>
        </div><div className="hero-transition" aria-hidden="true"><span>Tentang</span><span>saya</span><p>Gulir untuk mengenal saya <Arrow /></p></div><HeroVisual motion={motion} holdScene={introPlaying} />
        <div className="hero-footer"><span>Pengembangan web / Geospasial / DevOps</span><a href="#about">Kenali Rafly <span aria-hidden="true">↓</span></a></div>
      </section>
      <AboutSection />
      <ProjectGallery motion={motion} openProject={setSelectedProject} renderVisual={project => <ProjectVisual project={project} />} />
      <CertificateGallery />
      <SkillsWorkbench openProject={setSelectedProject} />
      <ContactSection />
    </main>
    <footer className="site-footer wrap"><a className="wordmark" href="#hero">rafly<span className="wordmark-dot">.</span></a><span>© {new Date().getFullYear()} {site.name}</span><a href="#hero">Kembali ke atas ↑</a></footer>
    <ProjectDialog project={selectedProject} close={() => setSelectedProject(null)} />
  </div>;
}
