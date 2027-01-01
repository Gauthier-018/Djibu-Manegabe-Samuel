import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Language, ProjectTranslation } from '../data/translations';
import { ProjectChart } from './ProjectCharts';

interface ProjectModalProps {
  project: ProjectTranslation | null;
  language: Language;
  onClose: () => void;
}

export function ProjectModal({ project, language, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#090D16]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#0F1623] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0F1623]/95 backdrop-blur-sm px-6 py-5">
          <div>
            <p className="text-[12px] font-medium text-[#8C6D23] dark:text-[#DFC378]">
              <span className="font-mono tabular-nums mr-2">{project.index}.</span>
              {project.frameworkLabel}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#0F2547] dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={project.modal.closeLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 hover:text-[#0F2547] hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-7">
          <figure className="rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090D16]/70 p-4">
            <ProjectChart id={project.id} large language={language} />
            <figcaption className="mt-2 text-center text-[12px] text-slate-500 dark:text-slate-400">
              {project.diagramCaption}
            </figcaption>
          </figure>

          <div>
            <h4 className="text-[13px] font-semibold tracking-[0.03em] text-[#0F2547] dark:text-[#DFC378] mb-2">
              {project.modal.objectiveHeading}
            </h4>
            <p className="text-[14.5px] text-slate-700 dark:text-slate-200 leading-relaxed">
              {project.modal.objectiveText}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.03em] text-[#0F2547] dark:text-[#DFC378] mb-3">
                {project.modal.scopeHeading}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.modal.scopeItems.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A6832E] dark:bg-[#DFC378]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold tracking-[0.03em] text-[#0F2547] dark:text-[#DFC378] mb-3">
                {project.modal.methodologiesHeading}
              </h4>
              <ul className="space-y-2.5 text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.modal.methodologies.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0F6B50] dark:bg-[#34A885]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="rounded-md bg-slate-50 dark:bg-[#090D16] border border-slate-200 dark:border-slate-800 px-4 py-3 text-[12.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.modal.statusNote}
          </p>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B365D] dark:bg-[#C9A652] dark:text-[#090D16] dark:hover:bg-[#DFC378] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
            >
              {project.modal.closeLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
