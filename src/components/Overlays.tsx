import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  profile,
  services,
  projects,
  categories,
  certificates,
  testimonials,
  stats,
  socials,
  gigs,
  strings,
  Lang,
  Project,
  Category,
} from '../content';

/* ------------------------------ Hero overlay ------------------------------ */

export function HeroOverlay({ lang }: { lang: Lang }) {
  const t = strings[lang];
  return (
    <section id="scene-hero" className="relative flex h-[100vh] flex-col justify-center px-5 md:px-10" aria-label="Introduction">
      <div id="hero-overlay" className="pointer-events-none relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[13vw] font-black leading-[0.95] tracking-tight text-cream sm:text-7xl md:text-8xl">
            <span className="mask-line"><span>{t.heroLine1}</span></span>
            <span className="mask-line">
              <span>
                {t.heroLine2a}{' '}
                <em className="font-serif font-normal italic text-gold">{t.heroLine2b}</em>{' '}
                {t.heroLine2c}
              </span>
            </span>
          </h1>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 md:mt-16 md:flex-row md:items-end">
          <p className="max-w-xs text-center text-sm leading-relaxed text-cream/85 md:text-left">{t.heroLeft}</p>
          <p className="max-w-xs text-center text-sm leading-relaxed text-cream/85 md:text-right">{t.heroRight}</p>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-24 left-5 z-10 flex items-center gap-3 md:left-10">
        <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-gold" />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/80">{t.scrollHint}</span>
      </div>
    </section>
  );
}

/* ---------------------------- Services overlay ---------------------------- */

export function ServicesOverlay({ lang }: { lang: Lang }) {
  const t = strings[lang];
  return (
    <section id="scene-services" className="relative h-[160vh]" aria-label="Services">
      {/* sticky frame: headline + labels stay fully on-screen (clear of the
          fixed HUD) while the 3D object explodes behind them */}
      <div className="sticky top-0 flex h-[100vh] items-center overflow-hidden px-5 pb-24 pt-24 md:px-10">
        <div
          className="outline-word pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[26vw] font-black leading-none tracking-tighter opacity-60"
          aria-hidden="true"
        >
          CREATE
        </div>

        <div id="services-overlay" className="pointer-events-none relative z-10 grid w-full gap-10 lg:grid-cols-2">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">{t.servicesEyebrow}</p>
          <h2 className="mt-4 text-4xl font-black leading-[1.02] text-cream md:text-6xl">
            <span className="mask-line"><span>{t.servicesHeadlineA}</span></span>
            <span className="mask-line">
              <span>
                <em className="font-serif font-normal italic text-gold">{t.servicesHeadlineB}</em>{' '}
                {t.servicesHeadlineC}
              </span>
            </span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/85">{t.servicesPara}</p>
        </div>

        <ul className="flex flex-col justify-center gap-4 lg:pl-24" aria-label="Skill list">
          {services.map((s, i) => (
            <li key={s.id} className="service-label border-l border-gold/40 pl-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-cream">
                <span className="mr-2 text-gold">0{i + 1}</span>
                {lang === 'ur' ? s.urdu : s.title}
              </p>
              <p className="mt-1 text-sm text-cream/70">{s.description}</p>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Gallery overlay ----------------------------- */

interface GalleryOverlayProps {
  lang: Lang;
  filter: 'All' | Category;
  onFilter: (c: 'All' | Category) => void;
}

export function GalleryOverlay({ lang, filter, onFilter }: GalleryOverlayProps) {
  const t = strings[lang];
  return (
    <section id="scene-work" className="relative h-[220vh]" aria-label="Selected work">
      <div className="sticky top-0 flex h-[100vh] flex-col justify-between px-5 pb-24 pt-24 md:px-10">
        <div id="gallery-overlay" className="pointer-events-none relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">{t.workEyebrow}</p>
          <h2 className="mt-3 text-4xl font-black leading-none text-cream md:text-5xl">
            {t.workHeadlineA}{' '}
            <em className="font-serif font-normal italic text-gold">{t.workHeadlineB}</em>
          </h2>
          <p className="mt-3 max-w-sm text-sm text-cream/75">
            Hover a card to preview, click to open. Use the filters to explore by craft.
          </p>
        </div>

        <div className="pointer-events-auto relative z-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              data-cursor
              onClick={() => onFilter(c)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-widest backdrop-blur transition ${
                filter === c
                  ? 'border-gold bg-gold text-[#061a6b]'
                  : 'border-cream/30 text-cream/85 hover:border-gold hover:text-gold'
              }`}
              aria-pressed={filter === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Finale overlay ----------------------------- */

interface FinaleProps {
  lang: Lang;
  onContact: () => void;
}

export function FinaleOverlay({ lang, onContact }: FinaleProps) {
  const t = strings[lang];
  return (
    <section id="scene-finale" className="relative px-5 pb-16 pt-10 md:px-10" aria-label="About and contact">
      <div id="finale-overlay" className="relative z-10 mx-auto max-w-6xl" style={{ clipPath: 'circle(0% at 50% 40%)' }}>
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">{t.aboutEyebrow}</p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-start gap-5">
              <img
                src={profile.aboutIllustration}
                alt="Illustration of Ayesha Madni coding with a laptop, books and coffee"
                className="hidden w-36 rounded-2xl border border-cream/15 sm:block"
                loading="lazy"
              />
              <p className="text-base leading-relaxed text-cream/90">{profile.about}</p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 sm:grid-cols-5">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-xl px-3 py-3 text-center">
                  <dt className="order-2 mt-1 block font-mono text-[9px] uppercase tracking-widest text-cream/65">{s.label}</dt>
                  <dd className="text-2xl font-black text-gold">{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/80">Certificates</h3>
              <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {certificates.map((c) => (
                  <li key={c.title} className="glass overflow-hidden rounded-lg">
                    {c.image ? (
                      <img src={c.image} alt={`${c.title} certificate from ${c.issuer}`} className="h-16 w-full object-cover" loading="lazy" />
                    ) : (
                      <div className="flex h-16 items-center justify-center bg-[#061a6b] font-mono text-[9px] uppercase tracking-widest text-gold">
                        {c.issuer}
                      </div>
                    )}
                    <p className="px-2 py-1.5 text-[10px] leading-tight text-cream/80">
                      {c.title} · {c.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {testimonials.map((tm, i) => (
              <blockquote key={i} className="glass rounded-2xl p-5">
                <p className="text-sm leading-relaxed text-cream/90">“{tm.quote}”</p>
                <footer className="mt-3 font-mono text-[10px] uppercase tracking-widest text-gold">
                  {tm.name} — {tm.role}
                </footer>
              </blockquote>
            ))}
            <div className="glass rounded-2xl p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/80">Fiverr services</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-cream/85">
                {gigs.map((g) => (
                  <li key={g.label} className="flex justify-between">
                    <span>{g.label}</span>
                    <span className="font-mono text-gold">from {g.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-5xl font-black leading-[1.02] text-cream md:text-7xl">
            {t.finaleHeadlineA}{' '}
            <em className="font-serif font-normal italic text-gold">{t.finaleHeadlineB}</em>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              data-cursor
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gold px-7 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#061a6b] transition hover:brightness-110"
            >
              {t.bookCall}
            </a>
            <button
              data-cursor
              onClick={onContact}
              className="rounded-full border border-cream/40 px-7 py-3 font-mono text-xs uppercase tracking-widest text-cream transition hover:border-gold hover:text-gold"
            >
              Send a message
            </button>
            <a
              data-cursor
              href={profile.cvUrl}
              download
              className="rounded-full border border-cream/40 px-7 py-3 font-mono text-xs uppercase tracking-widest text-cream transition hover:border-gold hover:text-gold"
            >
              {t.downloadCv}
            </a>
            <a
              data-cursor
              href={`mailto:${profile.email}`}
              className="rounded-full border border-cream/40 px-7 py-3 font-mono text-xs uppercase tracking-widest text-cream transition hover:border-gold hover:text-gold"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <footer className="mt-16 flex flex-col items-center gap-4 border-t border-cream/10 pt-8">
          <div className="flex flex-wrap justify-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                data-cursor
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream/75 transition hover:border-gold hover:text-gold"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/50">
            © {new Date().getFullYear()} {profile.name} — {profile.location}
          </p>
        </footer>
      </div>
    </section>
  );
}

/* ------------------------------ Project modal ------------------------------ */

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onNext }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const visitUrl = project?.videoUrl ?? project?.link;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.article
            className="glass max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={project.image} alt={`${project.title} — ${project.subtitle}`} className="h-64 w-full object-cover sm:h-80" />
              <button
                data-cursor
                onClick={onClose}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-cream transition hover:bg-gold hover:text-[#061a6b]"
                aria-label="Close project"
              >
                ✕
              </button>
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#061a6b]">
                {project.category}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-3xl font-black text-cream">{project.title}</h3>
              <p className="mt-1 font-serif text-lg italic text-gold">{project.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-cream/85">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools used">
                {project.tools.map((tool) => (
                  <li key={tool} className="rounded-full border border-cream/25 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cream/80">
                    {tool}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                {visitUrl && (
                  <a
                    data-cursor
                    href={visitUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-gold px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#061a6b] transition hover:brightness-110"
                  >
                    {project.linkLabel ?? 'Visit'}
                  </a>
                )}
                <button
                  data-cursor
                  onClick={onNext}
                  className="rounded-full border border-cream/40 px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-cream transition hover:border-gold hover:text-gold"
                >
                  Next project →
                </button>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------ Contact modal ------------------------------ */

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [form, setForm] = useState({ name: '', email: '', service: 'Graphic Design', budget: '', message: '' });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hi Ayesha! I'm ${form.name}.\nService: ${form.service}\nBudget: ${form.budget || '—'}\nEmail: ${form.email}\n\n${form.message}`;
    window.open(`${profile.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    onClose();
  };

  const field =
    'w-full rounded-xl border border-cream/25 bg-[#061a6b]/60 px-4 py-2.5 text-sm text-cream placeholder:text-cream/40';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Contact form"
        >
          <motion.form
            className="glass w-full max-w-lg rounded-3xl p-6 sm:p-8"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={submit}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-black text-cream">Start a project</h3>
                <p className="mt-1 text-sm text-cream/70">Tell me what you are building — I reply personally.</p>
              </div>
              <button
                type="button"
                data-cursor
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-cream transition hover:bg-gold hover:text-[#061a6b]"
                aria-label="Close contact form"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input
                required
                className={field}
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-label="Your name"
              />
              <input
                required
                type="email"
                className={field}
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-label="Email"
              />
              <select
                className={field}
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                aria-label="Service"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.title} className="bg-[#061a6b]">
                    {s.title}
                  </option>
                ))}
              </select>
              <input
                className={field}
                placeholder="Budget (optional)"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                aria-label="Budget"
              />
            </div>
            <textarea
              required
              className={`${field} mt-3 min-h-28 resize-y`}
              placeholder="Tell me about your project…"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              aria-label="Message"
            />

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                data-cursor
                className="rounded-full bg-gold px-6 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#061a6b] transition hover:brightness-110"
              >
                Send via WhatsApp
              </button>
              <a
                data-cursor
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Project inquiry — ' + form.service)}&body=${encodeURIComponent(form.message)}`}
                className="rounded-full border border-cream/40 px-6 py-2.5 font-mono text-[11px] uppercase tracking-widest text-cream transition hover:border-gold hover:text-gold"
              >
                Email instead
              </a>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
