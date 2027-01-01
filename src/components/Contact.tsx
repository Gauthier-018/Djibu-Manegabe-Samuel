import { useState } from 'react';
import {
  ArrowUpRight,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  isPlaceholderValue,
  isValidExternalUrl,
} from '../config/siteConfig';
import { TranslationSchema } from '../data/translations';

interface ContactProps {
  t: TranslationSchema['contact'];
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function Contact({ t }: ContactProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showIntegrationNotice, setShowIntegrationNotice] = useState(false);

  const linkedinValid = isValidExternalUrl(SITE_CONFIG.contact.linkedinUrl);
  const instagramValid = isValidExternalUrl(SITE_CONFIG.contact.instagramUrl);
  const emailConfigured = !isPlaceholderValue(SITE_CONFIG.contact.email);
  const whatsappConfigured = !isPlaceholderValue(
    SITE_CONFIG.contact.whatsappNumber
  );

  const mailtoHref = getMailtoUrl();
  const whatsappHref = getWhatsAppUrl();

  const anyPlaceholder =
    !linkedinValid ||
    !instagramValid ||
    !emailConfigured ||
    !whatsappConfigured;

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = t.validation.nameRequired;
    if (!form.email.trim()) {
      next.email = t.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t.validation.emailInvalid;
    }
    if (!form.subject.trim()) next.subject = t.validation.subjectRequired;
    if (!form.message.trim()) {
      next.message = t.validation.messageRequired;
    } else if (form.message.trim().length < 10) {
      next.message = t.validation.messageMinLength;
    }
    return next;
  };

  const handleChange =
    (field: keyof FormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const val = event.target.value;
      setValues((prev) => ({ ...prev, [field]: val }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
      if (showIntegrationNotice) {
        setShowIntegrationNotice(false);
      }
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setShowIntegrationNotice(false);
      return;
    }
    // Never simulate a successful submission when no backend is configured.
    setShowIntegrationNotice(true);
  };

  const draftMailtoUrl = getMailtoUrl(
    values.subject.trim(),
    `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
  );

  const channels = [
    {
      id: 'linkedin',
      label: t.linkedinLabel,
      value: SITE_CONFIG.contact.linkedinUrl,
      href: linkedinValid ? SITE_CONFIG.contact.linkedinUrl : '#contact',
      external: linkedinValid,
      configured: linkedinValid,
      Icon: Linkedin,
    },
    {
      id: 'instagram',
      label: t.instagramLabel,
      value: SITE_CONFIG.contact.instagramUrl,
      href: instagramValid ? SITE_CONFIG.contact.instagramUrl : '#contact',
      external: instagramValid,
      configured: instagramValid,
      Icon: Instagram,
    },
    {
      id: 'email',
      label: t.emailLabel,
      value: SITE_CONFIG.contact.email,
      href: mailtoHref,
      external: false,
      configured: emailConfigured,
      Icon: Mail,
    },
    {
      id: 'whatsapp',
      label: t.whatsappLabel,
      value: SITE_CONFIG.contact.whatsappNumber,
      href: whatsappHref,
      external: true,
      configured: whatsappConfigured,
      Icon: MessageCircle,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-white dark:bg-[#090D16] py-20 lg:py-28 theme-transition"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5">
            <h3 className="text-[13px] font-semibold tracking-[0.04em] text-[#0F2547] dark:text-[#DFC378] pb-4 border-b border-slate-300/80 dark:border-slate-700/80">
              {t.directHeading}
            </h3>

            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {channels.map(({ id, label, value, href, external, configured, Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-[68px] items-center justify-between gap-4 py-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-[#0F1623]/70 -mx-3 px-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F1623] text-[#0F2547] dark:text-[#DFC378] group-hover:border-[#0F2547] dark:group-hover:border-[#C9A652] transition-colors">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#0F2547] dark:text-slate-100">
                          {label}
                        </p>
                        <p
                          className={`text-[12.5px] truncate ${
                            configured
                              ? 'text-slate-600 dark:text-slate-300'
                              : 'font-mono text-slate-400 dark:text-slate-500'
                          }`}
                          title={value}
                        >
                          {value}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#0F2547] dark:text-[#DFC378] shrink-0">
                      {!configured && (
                        <span className="hidden sm:inline text-slate-400 dark:text-slate-500 mr-1">
                          {t.placeholderTag}
                        </span>
                      )}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {anyPlaceholder && (
              <p className="mt-6 flex items-start gap-2.5 text-[12.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <Info
                  className="h-4 w-4 shrink-0 mt-0.5 text-[#8C6D23] dark:text-[#DFC378]"
                  aria-hidden="true"
                />
                <span>{t.placeholderInlineNotice}</span>
              </p>
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0F1623] p-6 sm:p-8">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F2547] dark:text-white">
                {t.formHeading}
              </h3>
              <p className="mt-2 text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.formDescription}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange('name')}
                      placeholder={t.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className="w-full min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3.5 py-2.5 text-[14px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F2547] dark:focus:border-[#C9A652] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15 dark:focus:ring-[#C9A652]/20 transition-colors"
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {t.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      placeholder={t.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="w-full min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3.5 py-2.5 text-[14px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F2547] dark:focus:border-[#C9A652] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15 dark:focus:ring-[#C9A652]/20 transition-colors"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-medium text-red-700 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange('subject')}
                    placeholder={t.subjectPlaceholder}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className="w-full min-h-[44px] rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3.5 py-2.5 text-[14px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F2547] dark:focus:border-[#C9A652] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15 dark:focus:ring-[#C9A652]/20 transition-colors"
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-red-700 dark:text-red-400"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange('message')}
                    placeholder={t.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#090D16] px-3.5 py-2.5 text-[14px] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#0F2547] dark:focus:border-[#C9A652] focus:outline-none focus:ring-2 focus:ring-[#0F2547]/15 dark:focus:ring-[#C9A652]/20 transition-colors resize-y"
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-red-700 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3.5">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#0F2547] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1B365D] dark:bg-[#C9A652] dark:text-[#090D16] dark:hover:bg-[#DFC378] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.sendButton}</span>
                  </button>
                </div>

                {showIntegrationNotice && (
                  <div
                    role="status"
                    className="mt-4 rounded-lg border border-amber-300/80 dark:border-[#C9A652]/40 bg-amber-50/70 dark:bg-[#C9A652]/10 p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="h-4 w-4 shrink-0 mt-0.5 text-[#8C6D23] dark:text-[#DFC378]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-slate-900 dark:text-white">
                          {t.integrationNoticeTitle}
                        </p>
                        <p className="mt-1 text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                          {t.integrationNoticeBody}
                        </p>
                      </div>
                    </div>
                    <a
                      href={draftMailtoUrl}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#0F2547]/25 dark:border-[#DFC378]/40 bg-white dark:bg-[#090D16] px-4 py-2 text-[13px] font-semibold text-[#0F2547] dark:text-[#DFC378] hover:border-[#0F2547] dark:hover:border-[#DFC378] transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.openMailClientButton}</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
