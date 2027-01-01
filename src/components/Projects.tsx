import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  Language,
  ProjectCategoryGroup,
  ProjectTranslation,
  TranslationSchema,
} from '../data/translations';
import { ProjectChart } from './ProjectCharts';
import { ProjectModal } from './ProjectModal';

interface ProjectsProps {
  t: TranslationSchema['projects'];
  language: Language;
}

export function Projects({ t, language }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategoryGroup>('all');
  const [selected, setSelected] = useState<ProjectTranslation | null>(null);

  const visibleItems =
    filter === 'all'
      ? t.items
      : t.items.filter((item) => item.group === filter);

  const filterOptions: { key: ProjectCategoryGroup; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'valuation', label: t.filterValuation },
    { key: 'risk', label: t.filterRisk },
  ];

  return (
    <section
      id="projects"
      className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0C121E] py-20 lg:py-28 theme-transition"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#8C6D23] dark:text-[#DFC378] mb-3">
              {t.index}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#0F2547] dark:text-white">
              {t.heading}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label={t.heading}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#090D16] p-1 self-start lg:self-end"
          >
            {filterOptions.map((option) => {
              const active = filter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setFilter(option.key)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 text-[12.5px] font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E] ${
                    active
                      ? 'bg-[#0F2547] text-white dark:bg-[#C9A652] dark:text-[#090D16]'
                      : 'text-slate-600 hover:text-[#0F2547] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Honesty Notice */}
        <p className="mb-10 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0F1623] px-5 py-3.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.disclaimer}
        </p>

        {/* Project Framework Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {visibleItems.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] p-6 sm:p-7 hover:border-[#0F2547]/40 dark:hover:border-[#C9A652]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-[12px] text-slate-500 dark:text-slate-400">
                  <span>{project.frameworkLabel}</span>
                  <span className="font-mono tabular-nums text-[#8C6D23] dark:text-[#DFC378]">
                    {project.index}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl sm:text-[22px] font-semibold text-[#0F2547] dark:text-white leading-snug">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-[14.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Conceptual Visual Diagram */}
                <figure className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80">
                  <ProjectChart id={project.id} language={language} />
                  <figcaption className="mt-2 text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug">
                    {project.diagramCaption}
                  </figcaption>
                </figure>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1">
                    {t.toolsLabel}
                  </p>
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.tools.join(' · ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-slate-300 dark:border-slate-700 px-4 py-2 text-[13px] font-semibold text-[#0F2547] dark:text-[#DFC378] hover:bg-[#0F2547] hover:text-white hover:border-[#0F2547] dark:hover:bg-[#C9A652] dark:hover:text-[#090D16] dark:hover:border-[#C9A652] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
                >
                  <span>{t.viewDetails}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selected}
        language={language}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
