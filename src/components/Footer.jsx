import React from 'react';
import { getProfile } from '../data/profile.js';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Footer() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-bg/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-primary">{profile.name}</p>
          <p className="mt-1 text-xs text-secondary">{profile.location}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-1.5">
          <a
            href="#/"
            className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.04] hover:text-primary"
          >
            {profile.footer.home}
          </a>
          <a
            href="#/projects"
            className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.04] hover:text-primary"
          >
            {profile.footer.projects}
          </a>
          <a
            href="#/resume"
            className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.04] hover:text-primary"
          >
            {profile.footer.resume}
          </a>
          <a
            href="#/cv"
            className="inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.04] hover:text-primary"
          >
            {profile.footer.cv}
          </a>
        </nav>

        <p className="font-mono text-[11px] text-muted">© {year} {profile.shortName}</p>
      </div>
    </footer>
  );
}
