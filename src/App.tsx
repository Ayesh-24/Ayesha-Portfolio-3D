import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Scene from './components/Scene';
import { HUD, Cursor, Preloader, Tooltip } from './components/HUD';
import {
  HeroOverlay,
  ServicesOverlay,
  GalleryOverlay,
  FinaleOverlay,
  ProjectModal,
  ContactModal,
} from './components/Overlays';
import MobileFallback from './components/MobileFallback';
import { projects, Lang, Project, Category } from './content';
import { scrollState } from './state';

gsap.registerPlugin(ScrollTrigger);

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [filter, setFilter] = useState<'All' | Category>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const useFallback = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const small = window.innerWidth < 768;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return small || reduced || !webglAvailable();
  }, []);

  /* pointer tracking for parallax */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  /* Lenis + GSAP scroll choreography */
  useEffect(() => {
    if (useFallback) return;

    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // master progress → drives the 3D camera
      gsap.to(scrollState, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scroll-root',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });

      // hero text fades as the camera dives through the portal
      gsap.to('#hero-overlay', {
        opacity: 0,
        y: -70,
        ease: 'none',
        scrollTrigger: { trigger: '#scene-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // services: mask-line reveals + labels
      gsap.to('#services-overlay .mask-line > span', {
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '#scene-services', start: 'top 65%' },
      });
      gsap.from('#services-overlay .service-label', {
        opacity: 0,
        x: 30,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '#scene-services', start: 'top 55%' },
      });

      // finale circular mask reveal
      gsap.fromTo(
        '#finale-overlay',
        { clipPath: 'circle(0% at 50% 40%)' },
        {
          clipPath: 'circle(130% at 50% 40%)',
          ease: 'power3.inOut',
          scrollTrigger: { trigger: '#scene-finale', start: 'top 88%', end: 'top 35%', scrub: true },
        },
      );
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      scrollState.progress = 0;
    };
  }, [useFallback]);

  /* hero headline reveal after preloader */
  useEffect(() => {
    if (!preloaderDone || useFallback) return;
    gsap.to('#hero-overlay .mask-line > span', {
      y: 0,
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.14,
      delay: 0.15,
    });
  }, [preloaderDone, useFallback]);

  const handlePreloaderDone = useCallback(() => setPreloaderDone(true), []);

  const navigate = (id: string) => {
    lenisRef.current?.scrollTo(`#${id}`, { duration: 1.8 });
  };

  const nextProject = () => {
    if (!selected) return;
    const idx = projects.findIndex((p) => p.id === selected.id);
    setSelected(projects[(idx + 1) % projects.length]);
  };

  if (useFallback) {
    return <MobileFallback />;
  }

  return (
    <div className="grain relative">
      <Scene
        filter={filter}
        onSelect={setSelected}
        onCardHover={(p) => setTooltip(p ? `${p.title} · ${p.category}` : null)}
        onTileHover={setTooltip}
      />

      <div id="scroll-root" className="relative z-10" dir={lang === 'ur' ? 'rtl' : 'ltr'}>
        <HeroOverlay lang={lang} />
        {/* portal dive spacer */}
        <section className="h-[80vh]" aria-hidden="true" />
        <ServicesOverlay lang={lang} />
        <GalleryOverlay lang={lang} filter={filter} onFilter={setFilter} />
        <FinaleOverlay lang={lang} onContact={() => setContactOpen(true)} />
      </div>

      <HUD
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ur' : 'en'))}
        onNavigate={navigate}
        onLetsTalk={() => setContactOpen(true)}
      />
      <Cursor />
      <Tooltip label={tooltip} />
      <ProjectModal project={selected} onClose={() => setSelected(null)} onNext={nextProject} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      {!preloaderDone && <Preloader onDone={handlePreloaderDone} />}
    </div>
  );
}
