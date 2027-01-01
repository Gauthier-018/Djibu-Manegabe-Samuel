/**
 * Centralized Portfolio Configuration
 * -----------------------------------------------------------------------------
 * Edit this file to update personal information, portrait image, social links,
 * research paper URL, and certification details without modifying components.
 */

export interface CertificationEntry {
  id: string;
  name: string;
  issuingInstitution: string;
  dateObtained: string;
  credentialUrl: string;
  credentialImageUrl: string;
  notesEn?: string;
  notesFr?: string;
}

export const SITE_CONFIG = {
  fullName: 'Djibu Manegabe Samuel',
  shortBrand: 'Djibu M. Samuel',
  monogram: 'DMS',

  /**
   * Portrait Photograph
   * Replace '' with a valid URL or local asset path (e.g. '/images/portrait.jpg')
   * to display your professional headshot inside the Hero portrait frame.
   */
  profileImageUrl: '',

  /**
   * Academic Research Publication
   * Replace the placeholder string below with your actual Scribd paper URL
   * (for example: 'https://www.scribd.com/document/...')
   */
  research: {
    title:
      'Access to Credit and Financial Performance of Small and Medium-sized Enterprises in Uganda',
    author: 'Djibu Manegabe Samuel',
    institution: 'Bugema University – Main Campus',
    platform: 'Scribd',
    url: '[INSERT SCRIBD PAPER URL]',
  },

  /**
   * Contact & Social Media Links
   * Replace each bracketed placeholder with your real profile or contact detail.
   */
  contact: {
    linkedinUrl: '[INSERT LINKEDIN URL]',
    instagramUrl: '[INSERT INSTAGRAM URL]',
    email: '[INSERT EMAIL ADDRESS]',
    whatsappNumber: '[INSERT WHATSAPP NUMBER WITH COUNTRY CODE]',
  },

  /**
   * Professional Certifications
   * Do not claim CFA Institute accreditation unless officially confirmed.
   * Update the placeholder fields below when issuing details and files are ready.
   */
  certifications: [
    {
      id: 'certified-financial-analyst',
      name: 'Certified Financial Analyst',
      issuingInstitution: '[INSERT ISSUING INSTITUTION]',
      dateObtained: '[INSERT DATE OBTAINED]',
      credentialUrl: '[INSERT CERTIFICATE PDF OR VERIFICATION URL]',
      credentialImageUrl: '',
    },
  ] as CertificationEntry[],
} as const;

/**
 * Returns true when a configuration field still contains a placeholder token.
 */
export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed.startsWith('[INSERT') ||
    trimmed.startsWith('[') && trimmed.endsWith(']')
  );
}

/**
 * Validates whether a string is a usable http(s) URL (and not a placeholder).
 */
export function isValidExternalUrl(value: string): boolean {
  if (isPlaceholderValue(value)) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Builds a functional mailto: link.
 * Works immediately when a real email is configured, and still emits a valid
 * mailto: href even when displaying the placeholder.
 */
export function getMailtoUrl(subject?: string, body?: string): string {
  const rawEmail = SITE_CONFIG.contact.email.trim();
  const address = isPlaceholderValue(rawEmail) ? '' : rawEmail;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${encodeURIComponent(address).replace(/%40/g, '@')}${query ? `?${query}` : ''}`;
}

/**
 * Builds a functional wa.me WhatsApp link by stripping non-digits from the
 * configured phone number.
 */
export function getWhatsAppUrl(prefilledMessage?: string): string {
  const rawNumber = SITE_CONFIG.contact.whatsappNumber.trim();
  const digits = isPlaceholderValue(rawNumber)
    ? ''
    : rawNumber.replace(/[^\d]/g, '');
  const base = digits ? `https://wa.me/${digits}` : 'https://wa.me/';
  if (prefilledMessage) {
    return `${base}?text=${encodeURIComponent(prefilledMessage)}`;
  }
  return base;
}
