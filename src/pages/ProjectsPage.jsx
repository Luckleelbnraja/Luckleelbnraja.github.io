import React, { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getProfile } from '../data/profile.js';
import { localizeProject, projectCategories, projects } from '../data/projects.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const profile = getProfile(lang);
  const copy = profile.projectsPage;
  const [activeCategory, setActiveCategory] = useState('All');

  const localizedProjects = useMemo(
    () => projects.map((project) => localizeProject(project, lang)),
    [lang]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return localizedProjects;
    return localizedProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory, localizedProjects]);

  return (
    <div
      key={lang}
      className="animate-lang-swap mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14"
    >
      <a
        href="#/"
        className="inline-flex min-h-[38px] items-center gap-2 rounded-lg text-sm text-secondary transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{copy.backHome}</span>
      </a>

      <header className="mt-5 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{copy.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {copy.heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
          {copy.description}
        </p>
      </header>

      {/* Instant Category Filter */}
      <div
        role="tablist"
        aria-label={copy.filterAria}
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {projectCategories.map((category) => {
          const active = activeCategory === category.key;
          const count =
            category.key === 'All'
              ? projects.length
              : projects.filter((p) => p.category === category.key).length;

          return (
            <button
              key={category.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category.key)}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:text-sm ${
                active
                  ? 'border-accent/45 bg-accent-soft text-primary shadow-sm'
                  : 'border-white/[0.08] bg-surface text-secondary hover:border-white/20 hover:text-primary'
              }`}
            >
              <span>{category.label[lang] || category.label.id}</span>
              <span className="font-mono text-[11px] opacity-75">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Filtered Grid with smooth card transition */}
      {filteredProjects.length === 0 ? (
        <div className="surface-card mt-8 rounded-2xl p-10 text-center text-sm text-secondary">
          {copy.empty}
        </div>
      ) : (
        <div key={activeCategory} className="mt-8 grid gap-5 md:grid-cols-2 lg:gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={`${activeCategory}-${project.slug}`}
              className="card-filter-enter h-full"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
