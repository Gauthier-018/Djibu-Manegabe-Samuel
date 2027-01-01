import { useState } from 'react';
import { BookOpen, ExternalLink, Info } from 'lucide-react';
import { SITE_CONFIG, isValidExternalUrl } from '../config/siteConfig';
import { TranslationSchema } from '../data/translations';

interface ResearchProps {
  t: TranslationSchema['research'];
}

export function Research({ t }: ResearchProps) {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);
  const paperUrl = SITE_CONFIG.research.url;
  const hasLiveUrl = isValidExternalUrl(paperUrl);

  const handlePaperClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasLiveUrl) {
      event.preventDefault();
      setShowPlaceholderNotice(true);
    }
  };

  return (
    <section
      id="research"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Monograph Cover Placeholder (Editorial Navy Linen Visual) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[320px] aspect-[3/4] rounded-lg bg-[#0F2547] dark:bg-[#111A2E] border border-[#0F2547]/90 dark:border-[#C9A652]/30 p-7 sm:p-8 flex flex-col justify-between text-white shadow-lg">
              {/* Hairline inner frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-[4px] border border-[#C9A652]/35"
              />

              <div className="relative">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#DFC378]">
                  {t.coverKicker}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-3 h-px w-10 bg-[#C9A652]"
                />
              </div>

              <div className="relative my-auto py-4">
                <h3 className="font-serif text-[20px] sm:text-[21px] font-medium leading-[1.35] text-white">
                  {SITE_CONFIG.research.title}
                </h3>
                <p className="mt-5 text-[13px] font-medium text-slate-200">
                  {SITE_CONFIG.research.author}
                </p>
                <p className="mt-1 text-[12px] text-slate-300/85">
                  {SITE_CONFIG.research.institution}
                </p>
              </div>

              <div className="relative flex items-center justify-between text-[11px] text-slate-300 border-t border-white/15 pt-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[#DFC378]" aria-hidden="true" />
                  <span>{t.coverFooter}</span>
                </span>
                <span className="font-mono text-[#DFC378]">
                  {SITE_CONFIG.monogram}
                </span>
              </div>
            </div>
          </div>

          {/* Paper Details & Overview */}
          <div className="lg:col-span-8">
            <h3 className="font-serif text-2xl sm:text-[28px] font-semibold leading-[1.25] text-[#0F2547] dark:text-white">
              {t.paperTitle}
            </h3>

            {/* Accession Metadata Grid */}
            <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 border-t border-b border-slate-200 dark:border-slate-800 divide-y sm:divide-y-0 sm:gap-x-8">
              <div className="py-4 sm:border-b sm:border-slate-200 dark:sm:border-slate-800">
                <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  {t.metaAuthorLabel}
                </dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-[#0F2547] dark:text-slate-100">
                  {SITE_CONFIG.research.author}
                </dd>
              </div>

              <div className="py-4 sm:border-b sm:border-slate-200 dark:sm:border-slate-800">
                <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  {t.metaInstitutionLabel}
                </dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-[#0F2547] dark:text-slate-100">
                  {SITE_CONFIG.research.institution}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  {t.metaPlatformLabel}
                </dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-[#0F2547] dark:text-slate-100">
                  {SITE_CONFIG.research.platform}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  {t.metaStatusLabel}
                </dt>
                <dd className="mt-1 text-[13.5px] font-mono text-slate-700 dark:text-slate-300 break-all">
                  {hasLiveUrl ? paperUrl : SITE_CONFIG.research.url}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <h4 className="text-[13px] font-semibold tracking-[0.04em] text-[#0F2547] dark:text-[#DFC378] mb-3">
                {t.abstractHeading}
              </h4>
              <p className="text-[15px] sm:text-[16px] text-slate-600 dark:text-slate-300 leading-[1.75] max-w-[65ch]">
                {t.abstractText}
              </p>
            </div>

            <div className="mt-8 flex flex-col items-start gap-4">
              <a
                href={hasLiveUrl ? paperUrl : '#research'}
                target={hasLiveUrl ? '_blank' : undefined}
                rel={hasLiveUrl ? 'noopener noreferrer' : undefined}
                onClick={handlePaperClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#0F2547] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B365D] dark:bg-[#C9A652] dark:text-[#090D16] dark:hover:bg-[#DFC378] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
              >
                <span>{t.readButton}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              {!hasLiveUrl && showPlaceholderNotice && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F1623] px-4 py-3 text-[13px] text-slate-700 dark:text-slate-300 max-w-xl"
                >
                  <Info
                    className="h-4 w-4 shrink-0 mt-0.5 text-[#8C6D23] dark:text-[#DFC378]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">{t.placeholderNotice}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
