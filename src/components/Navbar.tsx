import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { Language, TranslationSchema } from '../data/translations';
import { Theme } from '../hooks/usePreferences';

interface NavbarProps {
  t: TranslationSchema['nav'];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onThemeToggle: () => void;
  activeSection: string;
}

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'projects',
  'research',
  'certifications',
  'contact',
] as const;

export function Navbar({
  t,
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  activeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.about },
    { id: 'expertise', label: t.expertise },
    { id: 'projects', label: t.projects },
    { id: 'research', label: t.research },
    { id: 'certifications', label: t.certifications },
    { id: 'contact', label: t.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full theme-transition border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-[#090D16]/95 backdrop-blur-md border-slate-200 dark:border-slate-800/90'
          : 'bg-white dark:bg-[#090D16] border-slate-200/70 dark:border-slate-800/60'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-16 lg:h-[72px] items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#home"
            className="font-serif text-lg sm:text-[19px] font-semibold tracking-tight text-[#0F2547] dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6832E]"
          >
            {SITE_CONFIG.shortBrand}
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A6832E] ${
                    isActive
                      ? 'text-[#0F2547] dark:text-[#DFC378]'
                      : 'text-slate-600 hover:text-[#0F2547] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A6832E] dark:bg-[#C9A652] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Utility Controls: Language + Theme + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.languageLabel}
              className="flex items-center border border-slate-200 dark:border-slate-700/90 rounded-md p-0.5 bg-slate-50 dark:bg-slate-900/70"
            >
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E] ${
                  language === 'en'
                    ? 'bg-[#0F2547] text-white dark:bg-[#C9A652] dark:text-[#090D16]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('fr')}
                aria-pressed={language === 'fr'}
                className={`px-2.5 py-1 text-[12px] font-medium rounded-[4px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E] ${
                  language === 'fr'
                    ? 'bg-[#0F2547] text-white dark:bg-[#C9A652] dark:text-[#090D16]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                FR
              </button>
            </div>

            <button
              type="button"
              onClick={onThemeToggle}
              aria-label={
                theme === 'dark' ? t.switchThemeToLight : t.switchThemeToDark
              }
              title={
                theme === 'dark' ? t.switchThemeToLight : t.switchThemeToDark
              }
              className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900/70 text-[#0F2547] dark:text-[#DFC378] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t.menuClose : t.menuOpen}
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-slate-200 dark:border-slate-700/90 text-[#0F2547] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6832E]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090D16] px-5 sm:px-8 py-4"
        >
          <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-[44px] items-center justify-between text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#0F2547] dark:text-[#DFC378]'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-[1.5px] w-6 bg-[#A6832E] dark:bg-[#C9A652]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
