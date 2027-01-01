import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { TRANSLATIONS } from './data/translations';
import { useLanguage, useTheme } from './hooks/usePreferences';

const SECTION_IDS = [
  'home',
  'about',
  'expertise',
  'projects',
  'research',
  'certifications',
  'contact',
];

export default function App() {
  const [language, setLanguage] = useLanguage();
  const [theme, toggleTheme] = useTheme();
  const [activeSection, setActiveSection] = useState<string>('home');

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-[#090D16] dark:text-slate-100 theme-transition">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-md focus:bg-[#0F2547] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {language === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>

      <Navbar
        t={t.nav}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={toggleTheme}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero t={t.hero} />
        <About t={t.about} />
        <Expertise t={t.expertise} />
        <Projects t={t.projects} language={language} />
        <Research t={t.research} />
        <Certifications t={t.certifications} />
        <Contact t={t.contact} />
      </main>

      <Footer nav={t.nav} footer={t.footer} />
    </div>
  );
}
