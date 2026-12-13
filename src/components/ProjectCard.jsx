import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SmartImage from './SmartImage.jsx';

const statusStyles = {
  live: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  testing: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  dev: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
};

export default function ProjectCard({ project }) {
  const isExternal = project.type === 'external';
  const badgeClass = statusStyles[project.statusTone] || statusStyles.testing;

  return (
    <article className="surface-card card-lift group flex h-full flex-col overflow-hidden rounded-2xl">
      {/* Visual header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0E1420]">
        <SmartImage
          src={project.coverImage}
          alt={project.coverAlt}
          fallbackTitle={project.shortTitle}
          fallbackSubtitle={project.category}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B29]/80 via-transparent to-transparent"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-sm ${badgeClass}`}>
            {project.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-accent">{project.category}</span>
          <span className="font-mono text-[11px] text-muted">{project.year}</span>
        </div>

        <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-primary">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-secondary">{project.summary}</p>

        {/* Metrics / highlights */}
        {project.metrics?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-slate-300"
              >
                {metric}
              </span>
            ))}
          </div>
        )}

        {/* Strictly 1 primary action button per card */}
        <div className="mt-auto pt-6">
          {isExternal ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-accent/35 bg-accent-soft px-4 text-sm font-medium text-primary transition-colors hover:border-accent/60 hover:bg-accent/20"
            >
              <span>{project.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-accent" />
            </a>
          ) : (
            <a
              href={project.url}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 text-sm font-medium text-primary transition-colors hover:border-accent/40 hover:bg-white/[0.08]"
            >
              <span>{project.actionLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
