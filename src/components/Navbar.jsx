import React from 'react';
import { getProfile } from '../data/profile.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { scrollToHomeSection } from '../utils/hashRouter.js';

export default function Navbar({ route }) {
  const { lang, setLang } = useLanguage();
  const profile = getProfile(lang);

  const isRouteActive = (key) => {
    if (key === 'projects') {
      return route.name === 'projects' || route.name === 'project-doc';
    }
    return route.name === key;
  };

  const handleHomeClick = (event) => {
    event.preventDefault();
    if (route.name === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.location.hash !== '#/') {
        window.history.replaceState(null, '', '#/');
      }
      return;
    }
    window.location.hash = '#/';
  };

  const pageLinks = [
    { key: 'projects', label: profile.nav.projects, href: '#/projects' },
    { key: 'resume', label: profile.nav.resume, href: '#/resume' },
    { key: 'cv', label: profile.nav.cv, href: '#/cv' },
  ];

  const langToggle = (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex h-8 shrink-0 items-center rounded-lg border border-white/[0.08] bg-surface/90 p-0.5 font-mono text-[10.5px] font-medium"
    >
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`inline-flex h-full items-center justify-center rounded-md px-2 transition-colors duration-200 ${
          lang === 'id'
            ? 'bg-accent-soft text-primary'
            : 'text-muted hover:text-secondary'
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`inline-flex h-full items-center justify-center rounded-md px-2 transition-colors duration-200 ${
          lang === 'en'
            ? 'bg-accent-soft text-primary'
            : 'text-muted hover:text-secondary'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-bg/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Top row: Brand left, Nav + Lang right on md+, Brand + Lang on mobile */}
        <div className="flex items-center justify-between gap-3">
          {/* Left: Brand 'LL Luck Lee' preserved visually, active Home link */}
          <a
            href="#/"
            onClick={handleHomeClick}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-2.5 rounded-lg pr-1 text-primary transition-opacity hover:opacity-90"
            aria-label={profile.nav.homeAria}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-surface font-mono text-xs font-medium text-accent">
              {profile.initials}
            </span>
            <span className="truncate text-sm font-semibold tracking-tight sm:text-[15px]">
              {profile.shortName}
            </span>
          </a>

          {/* Desktop Right Group: About, Contact, Projects, Resume, CV + ID/EN */}
          <div className="hidden items-center gap-1 md:flex">
            <nav aria-label="Primary navigation" className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollToHomeSection('about')}
                className="inline-flex h-8 items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary"
              >
                {profile.nav.about}
              </button>
              <button
                type="button"
                onClick={() => scrollToHomeSection('contact')}
                className="inline-flex h-8 items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary"
              >
                {profile.nav.contact}
              </button>

              <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-white/[0.1]" />

              {pageLinks.map((item) => {
                const active = isRouteActive(item.key);
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative inline-flex h-8 min-w-[66px] items-center justify-center rounded-lg border px-3 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                      active
                        ? 'border-accent/40 bg-accent-soft text-primary'
                        : 'border-white/[0.08] bg-surface/70 text-secondary hover:border-white/20 hover:bg-surface-hover hover:text-primary'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-2.5 bottom-0.5 h-[1.5px] rounded-full bg-accent"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="ml-2 pl-2 border-l border-white/[0.1]">{langToggle}</div>
          </div>

          {/* Mobile right: compact language toggle */}
          <div className="md:hidden">{langToggle}</div>
        </div>

        {/* Mobile second row: sleek, proportional, zero-overflow nav strip */}
        <nav
          aria-label="Mobile navigation"
          className="mt-2 flex items-center justify-between gap-1 border-t border-white/[0.06] pt-2 md:hidden"
        >
          <button
            type="button"
            onClick={() => scrollToHomeSection('about')}
            className="inline-flex min-h-[36px] flex-1 items-center justify-center rounded-lg px-1.5 text-[11.5px] font-medium text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary"
          >
            {profile.nav.about}
          </button>
          <button
            type="button"
            onClick={() => scrollToHomeSection('contact')}
            className="inline-flex min-h-[36px] flex-1 items-center justify-center rounded-lg px-1.5 text-[11.5px] font-medium text-secondary transition-colors hover:bg-white/[0.05] hover:text-primary"
          >
            {profile.nav.contact}
          </button>
          {pageLinks.map((item) => {
            const active = isRouteActive(item.key);
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-[36px] flex-1 items-center justify-center rounded-lg border px-1.5 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'border-accent/40 bg-accent-soft text-primary'
                    : 'border-white/[0.07] bg-surface/60 text-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
