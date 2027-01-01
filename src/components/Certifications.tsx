import { Award, ExternalLink, FileBadge2, Plus } from 'lucide-react';
import {
  SITE_CONFIG,
  isValidExternalUrl,
} from '../config/siteConfig';
import { TranslationSchema } from '../data/translations';

interface CertificationsProps {
  t: TranslationSchema['certifications'];
}

export function Certifications({ t }: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0C121E] py-20 lg:py-28 theme-transition"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-10">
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

        <p className="mb-10 rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0F1623] px-5 py-3.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
          {t.noteNoCfa}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Configured Certification Card(s) */}
          {SITE_CONFIG.certifications.map((cert) => {
            const hasCredentialUrl = isValidExternalUrl(cert.credentialUrl);
            const hasCertImage = Boolean(cert.credentialImageUrl.trim());
            return (
              <article
                key={cert.id}
                className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1623] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#090D16] text-[#0F2547] dark:text-[#DFC378]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2547] dark:text-white leading-snug">
                        {cert.name}
                      </h3>
                    </div>
                  </div>

                  {/* Structured Editable Metadata */}
                  <dl className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-slate-200 dark:border-slate-800 pt-6">
                    <div>
                      <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {t.institutionLabel}
                      </dt>
                      <dd className="mt-1 text-[14px] font-mono text-slate-800 dark:text-slate-200 break-words">
                        {cert.issuingInstitution}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {t.dateLabel}
                      </dt>
                      <dd className="mt-1 text-[14px] font-mono tabular-nums text-slate-800 dark:text-slate-200">
                        {cert.dateObtained}
                      </dd>
                    </div>

                    <div className="sm:col-span-2">
                      <dt className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
                        {t.credentialLabel}
                      </dt>
                      <dd className="mt-1.5">
                        {hasCredentialUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0F2547] hover:text-[#8C6D23] dark:text-[#DFC378] dark:hover:text-white transition-colors"
                          >
                            <span>{t.viewCredential}</span>
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-[13px] font-mono text-slate-500 dark:text-slate-400">
                            {cert.credentialUrl}
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Certificate Image / PDF Preview Slot */}
                <div className="mt-7">
                  {hasCertImage ? (
                    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                      <img
                        src={cert.credentialImageUrl}
                        alt={cert.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-4 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#090D16]/60 px-5 py-4">
                      <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                        <FileBadge2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="text-[13px]">
                          {t.imagePlaceholderLabel}
                        </span>
                      </div>
                      <span className="hidden sm:inline font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        PDF / IMG
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {/* Extensible Future Credential Slot */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-dashed border-slate-300 dark:border-slate-700/90 bg-white/50 dark:bg-[#090D16]/40 p-6 sm:p-8">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500 mb-6">
                <Plus className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#0F2547] dark:text-slate-100">
                {t.placeholderSlotTitle}
              </h3>
              <p className="mt-3 text-[14px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {t.placeholderSlotDescription}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 text-[12px] font-mono text-slate-500 dark:text-slate-500">
              {t.placeholderPending}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
