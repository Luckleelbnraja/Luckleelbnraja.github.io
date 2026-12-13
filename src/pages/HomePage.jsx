import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { getProfile } from '../data/profile.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import SmartImage from '../components/SmartImage.jsx';

const SLIDES = [
  { id: 'hero', label: { id: 'Hero', en: 'Hero' } },
  { id: 'about', label: { id: 'About', en: 'About' } },
  { id: 'capabilities', label: { id: 'Capabilities', en: 'Capabilities' } },
  { id: 'contact', label: { id: 'Contact', en: 'Contact' } },
];

export default function HomePage() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState('hero');
  const [seenSlides, setSeenSlides] = useState(() => new Set(['hero']));

  // Enable slide-snap on <html> only while HomePage is mounted
  useEffect(() => {
    document.documentElement.classList.add('home-slide-snap');
    return () => {
      document.documentElement.classList.remove('home-slide-snap');
    };
  }, []);

  // Track active slide & trigger presentation-slide entrance transitions
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setSeenSlides(new Set(SLIDES.map((s) => s.id)));
    }

    const sections = SLIDES.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (sections.length === 0) return;

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setSeenSlides((prev) => {
              if (prev.has(id)) return prev;
              const next = new Set(prev);
              next.add(id);
              return next;
            });
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        let bestEntry = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          setActiveSlide(bestEntry.target.id);
        }
      },
      { threshold: [0.25, 0.45, 0.65], rootMargin: '-12% 0px -18% 0px' }
    );

    sections.forEach((section) => {
      visibilityObserver.observe(section);
      activeObserver.observe(section);
    });

    return () => {
      visibilityObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  const scrollToSlide = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setActiveSlide(id);
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const isSlideActive = (id) => seenSlides.has(id);

  return (
    <div key={lang} className="animate-lang-swap relative">
      {/* Minimalist vertical slide dots indicator (desktop only) */}
      <nav
        aria-label={lang === 'id' ? 'Navigasi slide beranda' : 'Home slide navigation'}
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-white/[0.08] bg-surface/65 px-2 py-3 backdrop-blur-md lg:flex"
      >
        {SLIDES.map((slide) => {
          const active = activeSlide === slide.id;
          const label = slide.label[lang] || slide.label.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(slide.id)}
              aria-label={label}
              aria-current={active ? 'true' : undefined}
              className="group relative flex h-5 w-5 items-center justify-center rounded-full focus-visible:outline-accent"
            >
              {/* Subtle hover tooltip */}
              <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md border border-white/10 bg-[#0F1623]/95 px-2 py-1 font-mono text-[10px] text-primary opacity-0 shadow-card transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1">
                {label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-5 w-2 bg-accent shadow-[0_0_12px_rgba(56,189,248,0.55)]'
                    : 'h-2 w-2 bg-white/25 group-hover:scale-125 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Slide 1: Editorial Split-Hero */}
      <section
        id="hero"
        className="home-slide-section mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:py-12"
      >
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column (55% -> 7/12) */}
          <div className="lg:col-span-7">
            <div className="hero-stagger hero-delay-1 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{profile.heroBadge}</span>
            </div>

            <h1 className="hero-stagger hero-delay-2 mt-5 text-[2.2rem] font-bold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.4rem]">
              {profile.name}
            </h1>

            <p className="hero-stagger hero-delay-2 mt-3 text-base font-medium text-accent sm:text-lg lg:text-xl">
              {profile.role}
            </p>

            {/* Mobile-only proportional portrait below name/role */}
            <div className="hero-stagger hero-delay-3 relative mt-6 lg:hidden">
              <div
                aria-hidden="true"
                className="ambient-portrait-glow pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/15 via-indigo-500/10 to-transparent blur-2xl"
              />
              <div className="relative mx-auto aspect-[4/5] max-w-[290px] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-soft sm:max-w-[320px]">
                <SmartImage
                  src={profile.heroImage}
                  alt={profile.heroAlt}
                  fallbackVariant="hero"
                  fallbackTitle={profile.name}
                  fallbackSubtitle={profile.locationShort}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
                />
              </div>
            </div>

            <p className="hero-stagger hero-delay-3 mt-6 max-w-2xl text-[15px] leading-relaxed text-secondary sm:text-base">
              {profile.heroSummary}
            </p>

            {/* Primary CTA group */}
            <div className="hero-stagger hero-delay-4 mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#/projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-accent/45 bg-accent-soft px-5 text-sm font-semibold text-primary transition-colors hover:border-accent/70 hover:bg-accent/20"
              >
                <FolderGit2 className="h-4 w-4 text-accent" />
                <span>{profile.heroCta.projects}</span>
                <ArrowRight className="h-4 w-4 text-accent" />
              </a>
              <a
                href="#/resume"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface px-4 text-sm font-medium text-primary transition-colors hover:border-white/25 hover:bg-surface-hover"
              >
                <FileText className="h-4 w-4 text-secondary" />
                <span>{profile.heroCta.resume}</span>
              </a>
              <a
                href="#/cv"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface px-4 text-sm font-medium text-primary transition-colors hover:border-white/25 hover:bg-surface-hover"
              >
                <ScrollText className="h-4 w-4 text-secondary" />
                <span>{profile.heroCta.cv}</span>
              </a>
            </div>

            {/* Quick social/contact links */}
            <div className="hero-stagger hero-delay-5 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-sm text-secondary">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 transition-colors hover:text-primary"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex min-h-[38px] items-center gap-2 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                <span className="break-all">{profile.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right column (45% -> 5/12) Desktop portrait with subtle ambient glow */}
          <div className="hero-stagger hero-delay-3 relative hidden lg:col-span-5 lg:block">
            <div
              aria-hidden="true"
              className="ambient-portrait-glow pointer-events-none absolute -inset-4 ml-auto max-w-[440px] rounded-[2.5rem] bg-gradient-to-tr from-accent/18 via-indigo-500/12 to-transparent blur-3xl"
            />
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[410px] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-soft">
              <SmartImage
                src={profile.heroImage}
                alt={profile.heroAlt}
                fallbackVariant="hero"
                fallbackTitle={profile.name}
                fallbackSubtitle={profile.locationShort}
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F17]/40 via-transparent to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: About Section */}
      <section
        id="about"
        className="home-slide-section scroll-mt-16 border-t border-white/[0.06] py-16 lg:py-16"
      >
        <div
          className={`slide-stage mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${
            isSlideActive('about') ? 'is-active' : ''
          }`}
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {profile.about.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {profile.about.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">{profile.about.lead}</p>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-4 text-[15px] leading-relaxed text-secondary sm:text-base">
                {profile.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {profile.about.highlights.map((item) => (
                  <div key={item.label} className="surface-card rounded-xl px-4 py-4">
                    <p className="font-mono text-sm font-semibold text-primary sm:text-[15px]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-secondary">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 3: Capabilities / Core Stack */}
      <section
        id="capabilities"
        className="home-slide-section scroll-mt-16 border-t border-white/[0.06] py-16 lg:py-16"
      >
        <div
          className={`slide-stage mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${
            isSlideActive('capabilities') ? 'is-active' : ''
          }`}
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {profile.capabilitiesHeader.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {profile.capabilitiesHeader.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-secondary sm:text-base">
              {profile.capabilitiesHeader.description}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
            {profile.capabilities.map((group) => (
              <div key={group.title} className="surface-card card-lift rounded-2xl p-6">
                <h3 className="text-base font-semibold text-primary sm:text-lg">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 4: Modern 2-Column Contact Section */}
      <section
        id="contact"
        className="home-slide-section scroll-mt-16 border-t border-white/[0.06] py-16 lg:py-16"
      >
        <div
          className={`slide-stage mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${
            isSlideActive('contact') ? 'is-active' : ''
          }`}
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{profile.contactSection.badge}</span>
              </div>

              <h2 className="mt-5 text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-[2.15rem]">
                {profile.contactSection.heading}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-secondary sm:text-base">
                {profile.contactSection.description}
              </p>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-surface/80 px-4 py-3 text-sm text-secondary">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  <span className="text-muted">{profile.contactSection.locationLabel}: </span>
                  <span className="font-medium text-primary">{profile.location}</span>
                </span>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-3.5 lg:col-span-7">
              <div className="surface-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      {profile.contactSection.emailLabel}
                    </p>
                    <p className="mt-0.5 break-all text-base font-semibold text-primary sm:text-lg">
                      {profile.contact.email}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-accent/45 bg-accent-soft px-4 text-sm font-semibold text-primary transition-colors hover:border-accent/70 hover:bg-accent/20"
                  >
                    <Mail className="h-4 w-4 text-accent" />
                    <span>{profile.contactSection.sendEmail}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors ${
                      copied
                        ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                        : 'border-white/12 bg-white/[0.04] text-primary hover:border-white/25 hover:bg-white/[0.08]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>{profile.contactSection.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-secondary" />
                        <span>{profile.contactSection.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card card-lift group flex items-center justify-between gap-3 rounded-2xl p-5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors group-hover:border-accent/35 group-hover:text-accent">
                      <Github className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-primary">GitHub</p>
                      <p className="truncate font-mono text-[11px] text-secondary">
                        {profile.contactSection.githubLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>

                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card card-lift group flex items-center justify-between gap-3 rounded-2xl p-5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors group-hover:border-accent/35 group-hover:text-accent">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-primary">LinkedIn</p>
                      <p className="truncate font-mono text-[11px] text-secondary">
                        {profile.contactSection.linkedinLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
