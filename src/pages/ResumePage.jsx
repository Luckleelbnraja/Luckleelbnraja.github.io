import React from 'react';
import { ArrowLeft, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { getProfile } from '../data/profile.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import PdfDownloadButton from '../components/PdfDownloadButton.jsx';

export default function ResumePage() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const meta = profile.documentsMeta.resume;

  return (
    <div
      key={lang}
      className="animate-lang-swap mx-auto max-w-4xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14"
    >
      {/* Top action bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <a
            href="#/"
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg text-sm text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{meta.backHome}</span>
          </a>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {meta.eyebrow}
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-primary">{meta.heading}</h1>
        </div>

        <PdfDownloadButton
          url={profile.documents.resume.url}
          filename={profile.documents.resume.filename}
          label={meta.downloadLabel}
          downloadedLabel={meta.downloadedLabel}
          checkingLabel={meta.checkingLabel}
          missingPrefix={meta.missingPrefix}
          missingSuffix={meta.missingSuffix}
        />
      </div>

      {/* 1-page editorial resume sheet */}
      <article className="surface-card mt-8 rounded-3xl p-6 sm:p-10">
        <header className="border-b border-white/[0.08] pb-6">
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {profile.name}
          </h2>
          <p className="mt-1 text-base font-medium text-accent">{profile.role}</p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-secondary sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 text-accent" />
              {profile.contact.email}
            </a>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5 text-accent" />
              {profile.contact.githubHandle}
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-primary"
            >
              <Linkedin className="h-3.5 w-3.5 text-accent" />
              {profile.contact.linkedinHandle}
            </a>
          </div>
        </header>

        <section className="border-b border-white/[0.08] py-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.summaryTitle}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-[15px]">
            {meta.summaryText}
          </p>
        </section>

        <section className="border-b border-white/[0.08] py-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.projectsTitle}
          </h3>
          <div className="mt-4 space-y-5">
            {profile.resumeExperience.map((item) => (
              <div key={item.title}>
                <h4 className="text-sm font-semibold text-primary sm:text-[15px]">{item.title}</h4>
                <ul className="mt-2 space-y-1.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-white/[0.08] py-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.educationTitle}
          </h3>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="mt-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="text-sm font-semibold text-primary sm:text-[15px]">
                  {edu.degree} — {edu.institution}
                </h4>
                <span className="font-mono text-xs text-muted">{edu.period}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                <span className="font-medium text-slate-200">{meta.thesisLabel}:</span>{' '}
                {edu.thesisTitle} ({edu.milestone})
              </p>
            </div>
          ))}
        </section>

        <section className="pt-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.skillsTitle}
          </h3>
          <div className="mt-4 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.08]">
            {profile.resumeSkills.map((skill) => (
              <div
                key={skill.category}
                className="grid gap-1 bg-bg/50 px-4 py-3 sm:grid-cols-12 sm:gap-4"
              >
                <p className="text-xs font-semibold text-primary sm:col-span-4 sm:text-sm">
                  {skill.category}
                </p>
                <p className="text-xs leading-relaxed text-secondary sm:col-span-8 sm:text-sm">
                  {skill.value}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
