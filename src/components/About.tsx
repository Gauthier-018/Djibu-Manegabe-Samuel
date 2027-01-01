import { TranslationSchema } from '../data/translations';

interface AboutProps {
  t: TranslationSchema['about'];
}

export function About({ t }: AboutProps) {
  return (
    <section
      id="about"
      className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0C121E] py-20 lg:py-28 theme-transition"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Heading & Biography */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#8C6D23] dark:text-[#DFC378] mb-3">
              {t.index}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-[#0F2547] dark:text-white mb-7">
              {t.heading}
            </h2>

            <p className="text-[17px] sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-[1.65] max-w-[65ch]">
              {t.lead}
            </p>

            <div className="mt-6 space-y-5 text-[15px] sm:text-[16px] text-slate-600 dark:text-slate-300 leading-[1.75] max-w-[65ch]">
              {t.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Analytical Pillars List */}
          <div className="lg:col-span-5 lg:pt-10">
            <h3 className="text-[13px] font-semibold tracking-[0.04em] text-[#0F2547] dark:text-[#DFC378] pb-4 border-b border-slate-300/80 dark:border-slate-700/80">
              {t.focusHeading}
            </h3>
            <dl className="divide-y divide-slate-200 dark:divide-slate-800/90">
              {t.focusItems.map((item, idx) => (
                <div key={item.title} className="py-5">
                  <dt className="flex items-baseline gap-3 text-[15px] font-semibold text-[#0F2547] dark:text-slate-100">
                    <span className="font-mono text-xs tabular-nums text-[#8C6D23] dark:text-[#C9A652]">
                      0{idx + 1}
                    </span>
                    <span>{item.title}</span>
                  </dt>
                  <dd className="mt-2 pl-7 text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
