import { useState } from 'react';
import { ArrowRight, Mail, UserRound } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { TranslationSchema } from '../data/translations';

interface HeroProps {
  t: TranslationSchema['hero'];
}

export function Hero({ t }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPortrait =
    Boolean(SITE_CONFIG.profileImageUrl.trim()) && !imgFailed;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#090D16] theme-transition"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-financial-grid opacity-70 dark:opacity-60"
      />
      {/* Top fine gold rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A6832E]/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 animate-fade-up">
            <p className="text-[13px] font-medium tracking-[0.08em] text-[#8C6D23] dark:text-[#DFC378] mb-5">
              {t.eyebrow}
            </p>

            <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#0F2547] dark:text-white">
              {SITE_CONFIG.fullName}
            </h1>

            <p className="mt-5 text-[15px] sm:text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed max-w-2xl">
              {t.title}
            </p>

            <div
              aria-hidden="true"
              className="my-6 h-px w-16 bg-[#A6832E] dark:bg-[#C9A652]"
            />

            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-[1.7] max-w-xl">
              {t.introduction}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#0F2547] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B365D] dark:bg-[#C9A652] dark:text-[#090D16] dark:hover:bg-[#DFC378] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
              >
                <span>{t.ctaWork}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1623] px-6 py-3 text-sm font-semibold text-[#0F2547] dark:text-slate-100 hover:border-[#0F2547] dark:hover:border-[#C9A652] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.ctaContact}</span>
              </a>
            </div>
          </div>

          {/* Right Dedicated Portrait Frame (Replaceable, no fake portrait) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <figure className="w-full max-w-[340px] sm:max-w-[380px]">
              <div className="relative aspect-[4/5] w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0F1623] p-3.5">
                {/* Inner fine hairline mat */}
                <div className="relative h-full w-full overflow-hidden rounded-lg border border-slate-200/80 dark:border-slate-700/60 bg-gradient-to-b from-slate-100 via-white to-slate-100 dark:from-[#121B2B] dark:via-[#0D1420] dark:to-[#0A101A]">
                  {hasPortrait ? (
                    <img
                      src={SITE_CONFIG.profileImageUrl}
                      alt={t.portraitAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                      {/* Top subtle architectural mark */}
                      <div className="flex w-full items-center justify-between text-[11px] font-mono tabular-nums text-slate-400 dark:text-slate-500">
                        <span>4:5</span>
                        <span>{SITE_CONFIG.monogram}</span>
                      </div>

                      {/* Clean portrait silhouette frame & monogram */}
                      <div className="flex flex-col items-center gap-5 my-auto">
                        <div className="relative flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-[#0F2547]/15 dark:border-[#C9A652]/30 bg-white dark:bg-[#0F172A]">
                          <UserRound
                            className="h-12 w-12 stroke-[1.25] text-[#0F2547]/45 dark:text-[#DFC378]/55"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <p className="font-serif text-lg font-medium text-[#0F2547] dark:text-slate-100">
                            {t.portraitCaptionTitle}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[210px]">
                            {t.portraitCaptionHint}
                          </p>
                        </div>
                      </div>

                      {/* Bottom fine hairline curve motif */}
                      <svg
                        viewBox="0 0 240 44"
                        fill="none"
                        aria-hidden="true"
                        className="w-full h-11 text-[#0F2547]/20 dark:text-[#C9A652]/30"
                      >
                        <line
                          x1="0"
                          y1="38"
                          x2="240"
                          y2="38"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                        <path
                          d="M0 32 L38 27 L76 29 L114 20 L152 22 L196 10 L240 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="196"
                          cy="10"
                          r="2.5"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
                <span>{SITE_CONFIG.fullName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11px]">{SITE_CONFIG.monogram}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Practice Pillar Strip Below Split */}
        <div className="mt-14 lg:mt-20 border-t border-slate-200 dark:border-slate-800/90 pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {t.pillarStrip.map((pillar, idx) => (
              <div
                key={pillar.label}
                className="flex flex-col gap-1.5"
              >
                <span className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums text-[#8C6D23] dark:text-[#DFC378] mr-2">
                    0{idx + 1}.
                  </span>
                  {pillar.label}
                </span>
                <span className="text-[14px] font-semibold text-[#0F2547] dark:text-slate-100">
                  {pillar.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
