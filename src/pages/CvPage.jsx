import React from 'react';
import { ArrowLeft, Award, BookOpen, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { getProfile } from '../data/profile.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import PdfDownloadButton from '../components/PdfDownloadButton.jsx';

export default function CvPage() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const meta = profile.documentsMeta.cv;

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
          url={profile.documents.cv.url}
          filename={profile.documents.cv.filename}
          label={meta.downloadLabel}
          downloadedLabel={meta.downloadedLabel}
          checkingLabel={meta.checkingLabel}
          missingPrefix={meta.missingPrefix}
          missingSuffix={meta.missingSuffix}
        />
      </div>

      <article className="surface-card mt-8 rounded-3xl p-6 sm:p-10">
        <header className="border-b border-white/[0.08] pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Curriculum Vitae
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {profile.name}
          </h2>
          <p className="mt-1 text-base font-medium text-accent">{profile.role}</p>

          <div className="mt-4 grid gap-2 text-xs text-secondary sm:grid-cols-2 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
              {profile.contact.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-accent" />
              {profile.contact.phone}
            </span>
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5 shrink-0 text-accent" />
              {profile.contact.githubHandle}
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-primary sm:col-span-2"
            >
              <Linkedin className="h-3.5 w-3.5 shrink-0 text-accent" />
              {profile.contact.linkedinHandle}
            </a>
          </div>
        </header>

        {/* 1. Profile */}
        <section className="border-b border-white/[0.08] py-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.profileTitle}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-[15px]">
            {meta.profileText}
          </p>
        </section>

        {/* 2. Education */}
        <section className="border-b border-white/[0.08] py-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {meta.educationTitle}
            </h3>
          </div>
          {profile.education.map((edu) => (
            <div key={edu.degree} className="mt-4 rounded-xl border border-white/[0.07] bg-bg/50 p-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="text-sm font-semibold text-primary sm:text-base">{edu.degree}</h4>
                <span className="font-mono text-xs text-muted">{edu.period}</span>
              </div>
              <p className="mt-0.5 text-sm text-slate-300">{edu.institution}</p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-secondary">
                <li>
                  <span className="font-medium text-slate-200">{meta.thesisTitleLabel}:</span>{' '}
                  {edu.thesisTitle}
                </li>
                <li>
                  <span className="font-medium text-slate-200">{meta.milestoneLabel}:</span>{' '}
                  {edu.milestone}
                </li>
              </ul>
            </div>
          ))}
        </section>

        {/* 3. Research, Publication & IP */}
        <section className="border-b border-white/[0.08] py-6">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {meta.researchTitle}
            </h3>
          </div>
          <div className="mt-4 space-y-3">
            {profile.researchAndIp.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/[0.07] bg-bg/50 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-accent">{item.type}</span>
                  <span className="font-mono text-[11px] text-muted">{item.year}</span>
                </div>
                <h4 className="mt-1.5 text-sm font-semibold text-primary sm:text-[15px]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Project Experience */}
        <section className="border-b border-white/[0.08] py-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.projectsTitle}
          </h3>
          <ul className="mt-4 space-y-3">
            {profile.cvProjects.map((project) => (
              <li
                key={project.name}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>
                  <strong className="font-semibold text-primary">{project.name}:</strong>{' '}
                  {project.description}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. Technical Skills */}
        <section className="pt-6">
          <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {meta.skillsTitle}
          </h3>
          <div className="mt-4 divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.08]">
            {profile.cvSkills.map((skill) => (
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
