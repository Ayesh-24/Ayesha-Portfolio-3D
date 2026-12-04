import { useEffect, useRef, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { profile, socials, strings, Lang } from '../content';
import { scrollState } from '../state';

/* ------------------------------- Preloader ------------------------------- */

export function Preloader({ onDone }: { onDone: () => void }) {
  const { progress, active, loaded, total } = useProgress();
  const [leaving, setLeaving] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [forced, setForced] = useState(false);

  // keep the monogram on screen briefly so it doesn't flash
  useEffect(() => {
    const id = setTimeout(() => setMinElapsed(true), 1200);
    return () => clearTimeout(id);
  }, []);

  // safety net: never trap the visitor behind the preloader
  useEffect(() => {
    const id = setTimeout(() => setForced(true), 12000);
    return () => clearTimeout(id);
  }, []);

  const assetsReady = total > 0 && loaded >= total && !active;

  // Keep the exit timer in a ref: an effect cleanup must never cancel it
  // (the `leaving` flip re-runs this effect, which previously cleared the
  // pending onDone timeout and trapped the preloader at 100% forever).
  const exitTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (leaving) return;
    if ((assetsReady && minElapsed) || forced) {
      setLeaving(true);
      exitTimer.current = window.setTimeout(onDone, 650);
    }
  }, [assetsReady, minElapsed, forced, leaving, onDone]);
  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  const count = forced ? 100 : Math.round(progress);

  return (
    <div
      data-preloader
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0b1026] transition-all duration-700"
      style={{ opacity: leaving ? 0 : 1, transform: leaving ? 'translateY(-4%)' : 'none' }}
      aria-hidden="true"
    >
      <div className="font-serif italic text-6xl text-gold">{profile.monogram}</div>
      <div className="mt-3 font-mono text-xs tracking-[0.35em] text-cream/70">{profile.name.toUpperCase()}</div>
      <div className="mt-8 h-px w-48 bg-cream/15">
        <div className="h-full bg-gold transition-[width] duration-100" style={{ width: `${count}%` }} />
      </div>
      <div className="mt-3 font-mono text-sm text-gold">{count}%</div>
    </div>
  );
}

/* -------------------------------- Cursor --------------------------------- */

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mouse = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let magnet: HTMLElement | null = null;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor]');
      magnet = el;
      dotRef.current?.classList.toggle('grow', Boolean(el));
    };
    const loop = () => {
      let tx = mouse.x;
      let ty = mouse.y;
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        tx = mouse.x * 0.6 + (r.left + r.width / 2) * 0.4;
        ty = mouse.y * 0.6 + (r.top + r.height / 2) * 0.4;
      }
      pos.x += (tx - pos.x) * 0.22;
      pos.y += (ty - pos.y) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}

/* -------------------------------- Tooltip -------------------------------- */

export function Tooltip({ label }: { label: string | null }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = `${e.clientX + 18}px`;
        ref.current.style.top = `${e.clientY + 18}px`;
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!label) return null;
  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-[70] rounded-full border border-gold/50 bg-[#061a6b]/85 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cream backdrop-blur"
    >
      {label}
    </div>
  );
}

/* ---------------------------------- HUD ---------------------------------- */

interface HUDProps {
  lang: Lang;
  onToggleLang: () => void;
  onNavigate: (id: string) => void;
  onLetsTalk: () => void;
}

const NAV_TARGETS = ['scene-work', 'scene-services', 'scene-finale', 'scene-finale'];

export function HUD({ lang, onToggleLang, onNavigate, onLetsTalk }: HUDProps) {
  const t = strings[lang];
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const p = scrollState.progress;
      if (barRef.current) barRef.current.style.width = `${p * 100}%`;
      if (counterRef.current) {
        const idx = p < 0.18 ? 1 : p < 0.3 ? 2 : p < 0.54 ? 3 : p < 0.84 ? 4 : 5;
        counterRef.current.textContent = `0${idx} / 05`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-0 z-50">
      {/* top bar */}
      <div className="flex items-start justify-between px-5 pt-5 md:px-10">
        <button
          data-cursor
          onClick={() => onNavigate('scene-hero')}
          className="pointer-events-auto text-left"
          aria-label="Back to top"
        >
          <span className="font-serif italic text-2xl leading-none text-gold">{profile.monogram}</span>
          <span className="ml-2 hidden font-mono text-[11px] uppercase tracking-[0.3em] text-cream/90 sm:inline">
            {profile.name}
          </span>
        </button>

        <nav className="pointer-events-auto flex items-center gap-4 md:gap-7" aria-label="Primary">
          {t.nav.map((label, i) => (
            <button
              key={label}
              data-cursor
              onClick={() => onNavigate(NAV_TARGETS[i])}
              className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-cream/85 transition hover:text-gold md:inline"
            >
              {label}
            </button>
          ))}
          <button
            data-cursor
            onClick={onToggleLang}
            className="rounded-full border border-cream/30 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cream/90 transition hover:border-gold hover:text-gold"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'EN / اردو' : 'اردو / EN'}
          </button>
          <button
            data-cursor
            onClick={onLetsTalk}
            className="rounded-full bg-gold px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#061a6b] transition hover:brightness-110"
          >
            {t.letsTalk}
          </button>
        </nav>
      </div>

      {/* social pills (left edge) */}
      <div className="pointer-events-auto absolute left-5 top-1/2 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
        {socials.slice(0, 4).map((s) => (
          <a
            key={s.label}
            data-cursor
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream/75 backdrop-blur transition hover:border-gold hover:text-gold"
          >
            {s.label}
          </a>
        ))}
      </div>

      {/* bottom bar */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-5 pb-5 md:px-10">
        <button
          data-cursor
          onClick={() => setSoundOn((v) => !v)}
          className="pointer-events-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-cream/80 transition hover:text-gold"
          aria-label="Toggle sound"
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{
              background: soundOn ? '#f2b632' : 'rgba(245,239,230,0.35)',
              boxShadow: soundOn ? '0 0 10px #f2b632' : 'none',
            }}
          />
          {t.sound} {soundOn ? 'ON' : 'OFF'}
        </button>

        <div className="mx-6 hidden h-px flex-1 bg-cream/15 sm:block" aria-hidden="true">
          <div ref={barRef} className="h-full bg-gold" style={{ width: '0%' }} />
        </div>

        <span ref={counterRef} className="font-mono text-[11px] tracking-[0.3em] text-cream/85">
          01 / 05
        </span>
      </div>
    </header>
  );
}
