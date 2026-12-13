import React from 'react';
import { ArrowLeft, CheckCircle2, Info, Layers, Wrench } from 'lucide-react';
import { getProfile } from '../data/profile.js';
import { getProjectBySlug } from '../data/projects.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import SmartImage from '../components/SmartImage.jsx';

const statusBadgeStyles = {
  live: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  testing: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  dev: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
};

export default function ProjectDocPage({ slug }) {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const copy = profile.projectsPage;
  const project = getProjectBySlug(slug, lang);

  if (!project || !project.documentation) {
    return (
      <div
        key={lang}
        className="animate-lang-swap mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8"
      >
        <h1 className="text-2xl font-bold text-primary">{copy.docNotFoundTitle}</h1>
        <p className="mt-3 text-sm text-secondary">{copy.docNotFoundDesc}</p>
        <a
          href="#/projects"
          className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent-soft px-5 text-sm font-medium text-primary hover:bg-accent/20"
        >
          <ArrowLeft className="h-4 w-4 text-accent" />
          <span>{copy.backProjects}</span>
        </a>
      </div>
    );
  }

  const doc = project.documentation;
  const badgeClass = statusBadgeStyles[project.statusTone] || statusBadgeStyles.testing;

  return (
    <article
      key={`${slug}-${lang}`}
      className="animate-lang-swap mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="#/projects"
          className="inline-flex min-h-[38px] items-center gap-2 rounded-lg text-sm text-secondary transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{copy.backProjects}</span>
        </a>

        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${badgeClass}`}
        >
          {project.status}
        </span>
      </div>

      {/* Header */}
      <header className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          {copy.docEyebrow} • {project.category} • {project.year}
        </p>
        <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-primary sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-secondary">{doc.subtitle}</p>
      </header>

      {/* Gallery */}
      <section className="mt-8 grid gap-4 sm:gap-5">
        {doc.images.map((image, idx) => (
          <figure key={idx} className="surface-card overflow-hidden rounded-2xl">
            <div className="mx-auto aspect-[16/9] w-full max-w-4xl overflow-hidden bg-[#0E1420]">
              <SmartImage
                src={image.src}
                alt={image.caption || project.coverAlt}
                fallbackTitle={project.shortTitle}
                fallbackSubtitle={project.status}
                loading="eager"
                className="h-full w-full object-contain p-4 sm:p-8"
              />
            </div>
            {image.caption && (
              <figcaption className="border-t border-white/[0.06] px-5 py-3 font-mono text-[11px] text-secondary">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </section>

      {/* Overview & Background */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="surface-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-primary">{copy.docOverview}</h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{doc.overview}</p>
        </div>
        <div className="surface-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-primary">{copy.docBackground}</h2>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{doc.background}</p>
        </div>
      </section>

      {/* Architecture */}
      <section className="mt-8">
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold text-primary sm:text-xl">{copy.docArchitecture}</h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {doc.architecture.map((item, idx) => (
              <div
                key={item.layer}
                className="rounded-xl border border-white/[0.07] bg-bg/60 p-4"
              >
                <p className="font-mono text-[11px] text-accent">
                  0{idx + 1} • {item.layer}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Tech Stack */}
      <section className="mt-8 grid gap-5 lg:grid-cols-12">
        <div className="surface-card rounded-2xl p-6 sm:p-7 lg:col-span-7">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-semibold text-primary">{copy.docFeatures}</h2>
          </div>
          <ul className="mt-5 space-y-3">
            {doc.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm leading-relaxed text-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5">
              <Wrench className="h-4 w-4 text-accent" />
              <h2 className="text-base font-semibold text-primary">{copy.docTechStack}</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5">
              <Info className="h-4 w-4 text-accent" />
              <h2 className="text-base font-semibold text-primary">{copy.docStatus}</h2>
            </div>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-secondary">
              {doc.statusNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
