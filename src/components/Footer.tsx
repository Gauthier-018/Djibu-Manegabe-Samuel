import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoUrl,
  getWhatsAppUrl,
  isValidExternalUrl,
} from '../config/siteConfig';
import { TranslationSchema } from '../data/translations';

interface FooterProps {
  nav: TranslationSchema['nav'];
  footer: TranslationSchema['footer'];
}

export function Footer({ nav, footer }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const linkedinValid = isValidExternalUrl(SITE_CONFIG.contact.linkedinUrl);
  const instagramValid = isValidExternalUrl(SITE_CONFIG.contact.instagramUrl);
  const mailtoHref = getMailtoUrl();
  const whatsappHref = getWhatsAppUrl();

  const quickLinks = [
    { href: '#home', label: nav.home },
    { href: '#about', label: nav.about },
    { href: '#expertise', label: nav.expertise },
    { href: '#projects', label: nav.projects },
    { href: '#research', label: nav.research },
    { href: '#certifications', label: nav.certifications },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#060910] theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-200 dark:border-slate-800/90">
          {/* Identity */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-serif text-xl font-semibold text-[#0F2547] dark:text-white"
            >
              {SITE_CONFIG.fullName}
            </a>
            <p className="mt-2 text-[14px] font-medium text-slate-600 dark:text-slate-400">
              {footer.role}
            </p>
            <a
              href={mailtoHref}
              className="mt-4 inline-flex items-center gap-2 text-[13.5px] text-slate-700 hover:text-[#0F2547] dark:text-slate-300 dark:hover:text-[#DFC378] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="break-all">{SITE_CONFIG.contact.email}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 mb-4">
              {footer.quickLinks}
            </h2>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-[13.5px]">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-700 hover:text-[#0F2547] dark:text-slate-300 dark:hover:text-[#DFC378] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h2 className="text-[12px] font-semibold tracking-[0.06em] uppercase text-slate-500 dark:text-slate-400 mb-4">
              {footer.connect}
            </h2>
            <div className="flex items-center gap-3">
              <a
                href={linkedinValid ? SITE_CONFIG.contact.linkedinUrl : '#contact'}
                target={linkedinValid ? '_blank' : undefined}
                rel={linkedinValid ? 'noopener noreferrer' : undefined}
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1623] text-[#0F2547] dark:text-slate-200 hover:border-[#0F2547] dark:hover:border-[#C9A652] dark:hover:text-[#DFC378] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={instagramValid ? SITE_CONFIG.contact.instagramUrl : '#contact'}
                target={instagramValid ? '_blank' : undefined}
                rel={instagramValid ? 'noopener noreferrer' : undefined}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1623] text-[#0F2547] dark:text-slate-200 hover:border-[#0F2547] dark:hover:border-[#C9A652] dark:hover:text-[#DFC378] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={mailtoHref}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1623] text-[#0F2547] dark:text-slate-200 hover:border-[#0F2547] dark:hover:border-[#C9A652] dark:hover:text-[#DFC378] transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0F1623] text-[#0F2547] dark:text-slate-200 hover:border-[#0F2547] dark:hover:border-[#C9A652] dark:hover:text-[#DFC378] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-slate-500 dark:text-slate-400">
          <p className="tabular-nums">
            © {currentYear} {SITE_CONFIG.fullName}. {footer.copyright}
          </p>
          <p>{footer.role}</p>
        </div>
      </div>
    </footer>
  );
}
