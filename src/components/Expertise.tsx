import type { ComponentType } from 'react';
import {
  Activity,
  BarChart3,
  BookOpenCheck,
  Calculator,
  GitCompareArrows,
  LineChart,
  PieChart,
  ShieldAlert,
  Sigma,
  TrendingUp,
} from 'lucide-react';
import { TranslationSchema } from '../data/translations';

interface ExpertiseProps {
  t: TranslationSchema['expertise'];
}

const SKILL_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  'financial-modelling': Calculator,
  'equity-analysis': LineChart,
  'investment-analysis': TrendingUp,
  'risk-assessment': ShieldAlert,
  'portfolio-analysis': PieChart,
  'statistical-quant': Sigma,
  'correlation-analysis': GitCompareArrows,
  'variance-analysis': Activity,
  'performance-analysis': BarChart3,
  'sme-research': BookOpenCheck,
};

export function Expertise({ t }: ExpertiseProps) {
  return (
    <section
      id="expertise"
      className="border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#090D16] py-20 lg:py-28 theme-transition"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14">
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

        {/* Hairline 10-card architectural grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-slate-200 dark:border-slate-800/90">
          {t.skills.map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.id] ?? BarChart3;
            return (
              <article
                key={skill.id}
                className="group flex flex-col justify-between p-6 border-r border-b border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#090D16] hover:bg-slate-50/90 dark:hover:bg-[#0F1623] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <Icon
                      className="h-5 w-5 stroke-[1.6] text-[#0F2547] dark:text-[#DFC378] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#0F2547] dark:text-slate-100 leading-snug">
                    {skill.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] text-slate-600 dark:text-slate-400 leading-[1.6]">
                    {skill.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
