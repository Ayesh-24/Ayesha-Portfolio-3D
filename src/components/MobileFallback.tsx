import { useState } from 'react';
import {
  profile,
  services,
  projects,
  categories,
  certificates,
  testimonials,
  stats,
  socials,
  Category,
} from '../content';

/**
 * Lightweight non-3D fallback for mobile, low-end devices,
 * reduced-motion preference, or when WebGL is unavailable.
 * Same content, stacked sections.
 */
export default function MobileFallback() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const visible = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2b3040] via-[#0a2cff] to-[#061a6b] text-cream">
      <header className="sticky top-0 z-20 flex items-center justify-between bg-[#061a6b]/70 px-5 py-4 backdrop-blur">
        <span className="font-serif italic text-2xl text-gold">{profile.monogram}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">{profile.name}</span>
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-gold px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#061a6b]"
        >
          Let's talk
        </a>
      </header>

      <main className="px-5 pb-16">
        {/* Hero */}
        <section className="pt-10 text-center" aria-label="Introduction">
          <img src={profile.avatarUrl} alt="Ayesha Madni" className="mx-auto h-56 w-auto" />
          <h1 className="mt-4 text-4xl font-black leading-tight">
            I'm Ayesha.
            <br />A <em className="font-serif font-normal italic text-gold">creative</em> technologist.
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-cream/85">
            Graphic designer and app developer turning ideas into visuals, apps and AI-powered videos.
            From the first prompt to the final publish — one creator, no handoffs.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {socials.slice(0, 4).map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-cream/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
              >
                {s.label}
              </a>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="mt-16" aria-label="Services">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">01 — What I do</p>
          <h2 className="mt-3 text-3xl font-black">
            Design, code and <em className="font-serif font-normal italic text-gold">AI,</em> under one roof.
          </h2>
          <ul className="mt-6 space-y-3">
            {services.map((s, i) => (
              <li key={s.id} className="glass rounded-2xl p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em]">
                  <span className="mr-2 text-gold">0{i + 1}</span>
                  {s.title}
                </p>
                <p className="mt-1 text-sm text-cream/75">{s.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Work */}
        <section className="mt-16" aria-label="Selected work">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">02 — Selected work</p>
          <h2 className="mt-3 text-3xl font-black">
            Step into <em className="font-serif font-normal italic text-gold">my work.</em>
          </h2>
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest ${
                  filter === c ? 'border-gold bg-gold text-[#061a6b]' : 'border-cream/30 text-cream/85'
                }`}
                aria-pressed={filter === c}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {visible.map((p) => {
              const url = p.videoUrl ?? p.link;
              const card = (
                <>
                  <img src={p.image} alt={`${p.title} — ${p.subtitle}`} className="h-44 w-full object-cover" loading="lazy" />
                  <div className="p-4">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-gold">{p.category}</p>
                    <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                    <p className="font-serif italic text-gold/90">{p.subtitle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-cream/75">{p.description}</p>
                  </div>
                </>
              );
              return url ? (
                <a key={p.id} href={url} target="_blank" rel="noreferrer" className="glass overflow-hidden rounded-2xl">
                  {card}
                </a>
              ) : (
                <article key={p.id} className="glass overflow-hidden rounded-2xl">
                  {card}
                </article>
              );
            })}
          </div>
        </section>

        {/* About & proof */}
        <section className="mt-16" aria-label="About and proof">
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-gold">03 — About & proof</p>
          <p className="mt-4 text-base leading-relaxed text-cream/90">{profile.about}</p>
          <dl className="mt-6 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-xl px-2 py-3 text-center">
                <dd className="text-xl font-black text-gold">{s.value}</dd>
                <dt className="mt-1 font-mono text-[8px] uppercase tracking-widest text-cream/65">{s.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="mt-6 grid grid-cols-2 gap-2">
            {certificates.map((c) => (
              <li key={c.title} className="glass overflow-hidden rounded-lg">
                {c.image ? (
                  <img src={c.image} alt={`${c.title} certificate from ${c.issuer}`} className="h-20 w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex h-20 items-center justify-center bg-[#061a6b] font-mono text-[9px] uppercase tracking-widest text-gold">
                    {c.issuer}
                  </div>
                )}
                <p className="px-2 py-1.5 text-[10px] text-cream/80">
                  {c.title} · {c.year}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3">
            {testimonials.map((tm, i) => (
              <blockquote key={i} className="glass rounded-2xl p-4">
                <p className="text-sm leading-relaxed text-cream/90">“{tm.quote}”</p>
                <footer className="mt-2 font-mono text-[9px] uppercase tracking-widest text-gold">
                  {tm.name} — {tm.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="mt-16 text-center" aria-label="Contact">
          <h2 className="text-4xl font-black leading-tight">
            Let's build something{' '}
            <em className="font-serif font-normal italic text-gold">unforgettable.</em>
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-gold px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#061a6b]"
            >
              Book a call
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-cream/40 px-6 py-3 font-mono text-[11px] uppercase tracking-widest"
            >
              Email me
            </a>
            <a
              href={profile.cvUrl}
              download
              className="rounded-full border border-cream/40 px-6 py-3 font-mono text-[11px] uppercase tracking-widest"
            >
              Download CV
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream/10 px-5 py-6 text-center">
        <div className="flex flex-wrap justify-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-cream/20 px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-cream/75"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.3em] text-cream/50">
          © {new Date().getFullYear()} {profile.name} — {profile.location}
        </p>
      </footer>
    </div>
  );
}
