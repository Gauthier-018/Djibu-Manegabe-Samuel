export type Language = 'en' | 'fr';

export interface SkillTranslation {
  id: string;
  title: string;
  description: string;
}

export type ProjectCategoryGroup = 'all' | 'valuation' | 'risk';

export interface ProjectTranslation {
  id: 'share-valuation' | 'investment-risk' | 'portfolio-performance' | 'financial-modelling';
  group: Exclude<ProjectCategoryGroup, 'all'>;
  index: string;
  title: string;
  frameworkLabel: string;
  shortDescription: string;
  diagramCaption: string;
  tools: string[];
  modal: {
    objectiveHeading: string;
    objectiveText: string;
    scopeHeading: string;
    scopeItems: string[];
    methodologiesHeading: string;
    methodologies: string[];
    statusNote: string;
    closeLabel: string;
  };
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    expertise: string;
    projects: string;
    research: string;
    certifications: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    introduction: string;
    ctaWork: string;
    ctaContact: string;
    portraitCaptionTitle: string;
    portraitCaptionHint: string;
    portraitAlt: string;
    pillarStrip: {
      label: string;
      value: string;
    }[];
  };
  about: {
    index: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    focusHeading: string;
    focusItems: {
      title: string;
      detail: string;
    }[];
  };
  expertise: {
    index: string;
    heading: string;
    subtitle: string;
    skills: SkillTranslation[];
  };
  projects: {
    index: string;
    heading: string;
    subtitle: string;
    disclaimer: string;
    filterAll: string;
    filterValuation: string;
    filterRisk: string;
    viewDetails: string;
    toolsLabel: string;
    items: ProjectTranslation[];
  };
  research: {
    index: string;
    heading: string;
    subtitle: string;
    coverKicker: string;
    coverFooter: string;
    paperTitle: string;
    metaAuthorLabel: string;
    metaInstitutionLabel: string;
    metaPlatformLabel: string;
    metaStatusLabel: string;
    metaStatusValue: string;
    abstractHeading: string;
    abstractText: string;
    readButton: string;
    placeholderNotice: string;
  };
  certifications: {
    index: string;
    heading: string;
    subtitle: string;
    noteNoCfa: string;
    institutionLabel: string;
    dateLabel: string;
    credentialLabel: string;
    viewCredential: string;
    placeholderPending: string;
    placeholderSlotTitle: string;
    placeholderSlotDescription: string;
    imagePlaceholderLabel: string;
  };
  contact: {
    index: string;
    heading: string;
    subtitle: string;
    directHeading: string;
    linkedinLabel: string;
    instagramLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    openAction: string;
    placeholderTag: string;
    placeholderInlineNotice: string;
    formHeading: string;
    formDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    integrationNoticeTitle: string;
    integrationNoticeBody: string;
    openMailClientButton: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageRequired: string;
      messageMinLength: string;
    };
  };
  footer: {
    role: string;
    quickLinks: string;
    connect: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    meta: {
      title: 'Djibu Manegabe Samuel — Financial Analyst Portfolio',
      description:
        'Personal portfolio of Djibu Manegabe Samuel, Financial Analyst specializing in Financial Modelling, Investment Analysis, Risk Assessment, Portfolio Performance, and SME Financial Research.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      expertise: 'Expertise',
      projects: 'Projects',
      research: 'Research',
      certifications: 'Certifications',
      contact: 'Contact',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      switchThemeToLight: 'Switch to light theme',
      switchThemeToDark: 'Switch to dark theme',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'Financial Analysis & Quantitative Research',
      title: 'Financial Analyst | Financial Modelling | Investment & Risk Analysis',
      introduction:
        'Combining disciplined financial modelling, quantitative risk assessment, and empirical corporate research to evaluate investments and support informed decision-making.',
      ctaWork: 'View My Work',
      ctaContact: 'Contact Me',
      portraitCaptionTitle: 'Portrait Placeholder',
      portraitCaptionHint: 'Replace profileImageUrl in src/config/siteConfig.ts',
      portraitAlt: 'Professional portrait of Djibu Manegabe Samuel',
      pillarStrip: [
        { label: 'Core Discipline', value: 'Financial Modelling & Valuation' },
        { label: 'Risk & Portfolio', value: 'Variance, Correlation & Exposure' },
        { label: 'Equity Research', value: 'Comparative Share Evaluation' },
        { label: 'Academic Focus', value: 'SME Credit & Financial Performance' },
      ],
    },
    about: {
      index: '01. Profile',
      heading: 'Analytical Rigor Grounded in Financial Fundamentals',
      lead: 'Djibu Manegabe Samuel is a finance professional with a strong interest in financial modelling, investment analysis, and corporate financial performance.',
      paragraphs: [
        'He specializes in evaluating and comparing equity investments across companies, assessing investment risks, and analysing financial indicators such as variance, correlation, and portfolio performance.',
        'His analytical approach combines financial data interpretation, quantitative analysis, and risk assessment to support informed investment decisions.',
        'He also has an academic research background, with published work examining the relationship between access to credit and the financial performance of Small and Medium-sized Enterprises (SMEs) in Uganda.',
      ],
      focusHeading: 'Analytical Approach',
      focusItems: [
        {
          title: 'Structured Modelling',
          detail: 'Translating financial statements and assumptions into clear, auditable valuation and scenario frameworks.',
        },
        {
          title: 'Risk-Aware Evaluation',
          detail: 'Examining return dispersion, variance, and downside exposure alongside prospective return drivers.',
        },
        {
          title: 'Comparative Equity Lens',
          detail: 'Benchmarking financial performance and share metrics systematically across peer companies.',
        },
        {
          title: 'Empirical Research',
          detail: 'Connecting academic inquiry with practical questions around credit access and SME financial resilience.',
        },
      ],
    },
    expertise: {
      index: '02. Core Competencies',
      heading: 'Skills & Expertise',
      subtitle:
        'A focused set of analytical, statistical, and research capabilities applied to equity evaluation, portfolio assessment, and business performance.',
      skills: [
        {
          id: 'financial-modelling',
          title: 'Financial Modelling',
          description:
            'Building structured analytical models to organize financial data, evaluate assumptions, and test sensitivity across scenarios.',
        },
        {
          id: 'equity-analysis',
          title: 'Equity Analysis',
          description:
            'Reviewing company fundamentals, earnings quality, and comparative share metrics to assess relative investment merit.',
        },
        {
          id: 'investment-analysis',
          title: 'Investment Analysis',
          description:
            'Interpreting financial indicators and capital allocation drivers to support objective investment evaluation.',
        },
        {
          id: 'risk-assessment',
          title: 'Investment Risk Assessment',
          description:
            'Identifying financial exposure, volatility drivers, and key downside factors across prospective investments.',
        },
        {
          id: 'portfolio-analysis',
          title: 'Portfolio Analysis',
          description:
            'Examining diversification effects, risk-return trade-offs, and asset behavior within combined holdings.',
        },
        {
          id: 'statistical-quant',
          title: 'Statistical & Quantitative Analysis',
          description:
            'Applying quantitative measures and statistical reasoning to interpret numerical patterns and financial datasets.',
        },
        {
          id: 'correlation-analysis',
          title: 'Correlation Analysis',
          description:
            'Measuring co-movement between securities and variables to evaluate diversification potential and systemic links.',
        },
        {
          id: 'variance-analysis',
          title: 'Variance Analysis',
          description:
            'Assessing dispersion in returns and comparing actual outcomes against baseline expectations and benchmarks.',
        },
        {
          id: 'performance-analysis',
          title: 'Financial Performance Analysis',
          description:
            'Evaluating profitability, liquidity, operational efficiency, and financial sustainability indicators over time.',
        },
        {
          id: 'sme-research',
          title: 'SME Financial Research',
          description:
            'Investigating how credit availability and financing conditions relate to the performance of small and medium-sized enterprises.',
        },
      ],
    },
    projects: {
      index: '03. Analytical Practice',
      heading: 'Financial Analysis & Projects',
      subtitle:
        'Core analytical frameworks representing areas of expertise and structured templates prepared for live case studies.',
      disclaimer:
        'Note: The entries below represent analytical categories and illustrative framework diagrams—not confirmed client engagements or fabricated company datasets. Specific project evidence will be published as completed studies are added.',
      filterAll: 'All Areas',
      filterValuation: 'Valuation & Modelling',
      filterRisk: 'Risk & Portfolio',
      viewDetails: 'View Details',
      toolsLabel: 'Methods & Tools',
      items: [
        {
          id: 'share-valuation',
          group: 'valuation',
          index: '01',
          title: 'Comparative Share Valuation',
          frameworkLabel: 'Framework Category · Illustrative Diagram',
          shortDescription:
            'Comparing share values and financial performance across different companies using structured peer benchmarking and valuation ratios.',
          diagramCaption: 'Conceptual peer valuation range (illustrative indices only, no real company data).',
          tools: ['Relative Valuation', 'Ratio Analysis', 'Financial Statements', 'Spreadsheet Modelling'],
          modal: {
            objectiveHeading: 'Analytical Objective',
            objectiveText:
              'Establish a consistent, transparent comparison of equity valuation and underlying operating performance across peer companies before forming an investment view.',
            scopeHeading: 'Planned Deliverables & Scope',
            scopeItems: [
              'Standardized financial statement comparison across peer entities.',
              'Side-by-side profitability, leverage, and valuation multiple matrices.',
              'Identification of key drivers explaining relative valuation premiums or discounts.',
              'Clear documentation of assumptions, periods, and data limitations.',
            ],
            methodologiesHeading: 'Typical Methodologies & Tools',
            methodologies: [
              'Peer Multiples Comparison',
              'Financial Ratio Benchmarking',
              'Earnings & Margin Consistency Checks',
              'Structured Excel Valuation Templates',
            ],
            statusNote:
              'Portfolio framework entry. No real company names, share prices, or historical returns are represented here.',
            closeLabel: 'Close details',
          },
        },
        {
          id: 'investment-risk',
          group: 'risk',
          index: '02',
          title: 'Investment Risk Analysis',
          frameworkLabel: 'Framework Category · Illustrative Diagram',
          shortDescription:
            'Evaluating investment risks and identifying potential financial exposure through dispersion, volatility, and downside assessment.',
          diagramCaption: 'Conceptual return distribution highlighting downside tail exposure (illustrative only).',
          tools: ['Variance & Volatility', 'Downside Exposure', 'Scenario Testing', 'Quantitative Review'],
          modal: {
            objectiveHeading: 'Analytical Objective',
            objectiveText:
              'Examine the uncertainty surrounding expected investment outcomes and quantify key sources of potential financial exposure.',
            scopeHeading: 'Planned Deliverables & Scope',
            scopeItems: [
              'Evaluation of return variability and historical or assumed dispersion.',
              'Structured risk factor mapping across market, credit, and operational dimensions.',
              'Adverse scenario stress testing to examine sensitivity to key variables.',
              'Risk-adjusted interpretation supporting disciplined capital allocation.',
            ],
            methodologiesHeading: 'Typical Methodologies & Tools',
            methodologies: [
              'Standard Deviation & Variance Analysis',
              'Downside Distribution Framing',
              'Qualitative & Quantitative Risk Scoring',
              'Sensitivity Tables & Stress Tests',
            ],
            statusNote:
              'Portfolio framework entry. Actual risk metrics and datasets will be attached when case evidence is provided.',
            closeLabel: 'Close details',
          },
        },
        {
          id: 'portfolio-performance',
          group: 'risk',
          index: '03',
          title: 'Portfolio Performance Analysis',
          frameworkLabel: 'Framework Category · Illustrative Diagram',
          shortDescription:
            'Analysing variance, correlation, diversification, and risk-return relationships across combined holdings.',
          diagramCaption: 'Conceptual efficient frontier curve and pairwise correlation structure (illustrative only).',
          tools: ['Correlation Matrix', 'Variance Analysis', 'Diversification', 'Risk-Return Framing'],
          modal: {
            objectiveHeading: 'Analytical Objective',
            objectiveText:
              'Evaluate how individual holdings interact inside a portfolio to understand diversification benefits, variance contribution, and overall risk-return balance.',
            scopeHeading: 'Planned Deliverables & Scope',
            scopeItems: [
              'Pairwise correlation analysis to examine co-movement across assets.',
              'Portfolio variance decomposition distinguishing standalone vs. combined risk.',
              'Visual mapping of hypothetical risk-return trade-offs across allocations.',
              'Performance review template benchmarked against defined objectives.',
            ],
            methodologiesHeading: 'Typical Methodologies & Tools',
            methodologies: [
              'Covariance & Correlation Matrices',
              'Portfolio Variance Calculations',
              'Modern Portfolio Risk-Return Concepts',
              'Quantitative Spreadsheet Analysis',
            ],
            statusNote:
              'Portfolio framework entry. Curve points represent conceptual geometry rather than live portfolio returns.',
            closeLabel: 'Close details',
          },
        },
        {
          id: 'financial-modelling',
          group: 'valuation',
          index: '04',
          title: 'Financial Modelling',
          frameworkLabel: 'Framework Category · Illustrative Diagram',
          shortDescription:
            'Developing structured financial models to interpret data, evaluate scenarios, and support informed investment decisions.',
          diagramCaption: 'Conceptual multi-scenario projection band across periods T0–T5 (illustrative only).',
          tools: ['Scenario Modelling', 'Cash-Flow Structure', 'Sensitivity Analysis', 'Dynamic Formulas'],
          modal: {
            objectiveHeading: 'Analytical Objective',
            objectiveText:
              'Organize financial inputs, operational drivers, and analytical assumptions into clean, flexible models that clarify decision trade-offs.',
            scopeHeading: 'Planned Deliverables & Scope',
            scopeItems: [
              'Separated input, calculation, and output layers for auditability.',
              'Base, upside, and downside scenario switches driven by key assumptions.',
              'Dynamic sensitivity summaries highlighting the most influential variables.',
              'Decision-ready visual summaries suitable for financial review.',
            ],
            methodologiesHeading: 'Typical Methodologies & Tools',
            methodologies: [
              'Structured Spreadsheet Architecture',
              'Scenario & Sensitivity Testing',
              'Cash-Flow & Performance Schedules',
              'Formula Audit & Error-Check Controls',
            ],
            statusNote:
              'Portfolio framework entry. Illustrative curves show structural methodology rather than projected figures for any real entity.',
            closeLabel: 'Close details',
          },
        },
      ],
    },
    research: {
      index: '04. Academic Publication',
      heading: 'Research & Publications',
      subtitle:
        'Published academic work examining financial access and enterprise performance within emerging market contexts.',
      coverKicker: 'Academic Research Paper',
      coverFooter: 'Published on Scribd',
      paperTitle:
        'Access to Credit and Financial Performance of Small and Medium-sized Enterprises in Uganda',
      metaAuthorLabel: 'Author',
      metaInstitutionLabel: 'Institution',
      metaPlatformLabel: 'Publication Platform',
      metaStatusLabel: 'Paper Link',
      metaStatusValue: 'Placeholder URL — ready to configure',
      abstractHeading: 'Research Overview',
      abstractText:
        'An academic research paper investigating the relationship between access to credit and the financial performance of Small and Medium-sized Enterprises (SMEs) in Uganda. The research explores how access to financial resources influences business growth, operational capacity, profitability, and overall financial sustainability.',
      readButton: 'Read Research Paper',
      placeholderNotice:
        'The Scribd URL placeholder is currently set in src/config/siteConfig.ts. Replace [INSERT SCRIBD PAPER URL] with the live publication link to open the paper directly in a new tab.',
    },
    certifications: {
      index: '05. Credentials',
      heading: 'Certifications',
      subtitle:
        'Professional qualifications and structured fields prepared for verified issuing details and credential documentation.',
      noteNoCfa:
        'Details such as issuing institution, date obtained, and verification documents are maintained as editable placeholders until confirmed documentation is uploaded. No CFA Institute affiliation is claimed.',
      institutionLabel: 'Issuing Institution',
      dateLabel: 'Date Obtained',
      credentialLabel: 'Certificate / Verification',
      viewCredential: 'View Certificate',
      placeholderPending: 'Pending URL or PDF attachment in siteConfig.ts',
      placeholderSlotTitle: 'Additional Certification Slot',
      placeholderSlotDescription:
        'Reserved for future credentials, specialized finance diplomas, or quantitative modelling certificates. Add entries inside the certifications array in src/config/siteConfig.ts.',
      imagePlaceholderLabel: 'Certificate image or PDF slot',
    },
    contact: {
      index: '06. Correspondence',
      heading: 'Contact & Social Media',
      subtitle:
        'Available for inquiries regarding financial analysis opportunities, investment research collaboration, and advisory discussions.',
      directHeading: 'Direct Channels',
      linkedinLabel: 'LinkedIn',
      instagramLabel: 'Instagram',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      openAction: 'Open',
      placeholderTag: 'Editable placeholder',
      placeholderInlineNotice:
        'Replace the bracketed placeholder values in src/config/siteConfig.ts to activate live profile URLs, email, and WhatsApp links.',
      formHeading: 'Send a Message',
      formDescription:
        'Complete the fields below to prepare an inquiry. Please note that server-side email delivery is not yet connected.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      emailFieldLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Reason for reaching out',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      sendButton: 'Send Message',
      integrationNoticeTitle: 'Email service integration required',
      integrationNoticeBody:
        'Your input passed validation, but this form is not yet connected to a backend email service (so no message has been transmitted). To send inquiries directly, configure an email provider endpoint or open a pre-filled draft in your email client below.',
      openMailClientButton: 'Open in Email Client',
      validation: {
        nameRequired: 'Please enter your full name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subjectRequired: 'Please enter a subject.',
        messageRequired: 'Please enter a message.',
        messageMinLength: 'Please write at least 10 characters.',
      },
    },
    footer: {
      role: 'Financial Analyst',
      quickLinks: 'Navigation',
      connect: 'Connect',
      copyright: 'All rights reserved.',
    },
  },

  fr: {
    meta: {
      title: 'Djibu Manegabe Samuel — Portfolio Analyste Financier',
      description:
        'Portfolio personnel de Djibu Manegabe Samuel, Analyste Financier spécialisé en modélisation financière, analyse des investissements, évaluation des risques, performance de portefeuille et recherche financière sur les PME.',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      expertise: 'Expertise',
      projects: 'Projets',
      research: 'Recherche',
      certifications: 'Certifications',
      contact: 'Contact',
      menuOpen: 'Ouvrir le menu de navigation',
      menuClose: 'Fermer le menu de navigation',
      switchThemeToLight: 'Passer au thème clair',
      switchThemeToDark: 'Passer au thème sombre',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      eyebrow: 'Analyse Financière & Recherche Quantitative',
      title: 'Analyste Financier | Modélisation Financière | Analyse des Investissements & des Risques',
      introduction:
        'Allier rigueur de modélisation financière, évaluation quantitative des risques et recherche académique empirique pour analyser les investissements et éclairer la prise de décision.',
      ctaWork: 'Voir Mes Travaux',
      ctaContact: 'Me Contacter',
      portraitCaptionTitle: 'Emplacement du portrait',
      portraitCaptionHint: 'Remplacez profileImageUrl dans src/config/siteConfig.ts',
      portraitAlt: 'Portrait professionnel de Djibu Manegabe Samuel',
      pillarStrip: [
        { label: 'Discipline clé', value: 'Modélisation & Valorisation' },
        { label: 'Risque & Portefeuille', value: 'Variance, Corrélation & Exposition' },
        { label: 'Analyse Actions', value: 'Comparaison boursière structurée' },
        { label: 'Recherche académique', value: 'Crédit & performance des PME' },
      ],
    },
    about: {
      index: '01. Profil',
      heading: 'Une Rigueur Analytique Fondée sur les Fondamentaux Financiers',
      lead: 'Djibu Manegabe Samuel est un professionnel de la finance portant un vif intérêt à la modélisation financière, à l’analyse des investissements et à la performance financière des entreprises.',
      paragraphs: [
        'Il se spécialise dans l’évaluation et la comparaison d’investissements en actions entre différentes entreprises, l’analyse des risques d’investissement et l’étude d’indicateurs financiers tels que la variance, la corrélation et la performance de portefeuille.',
        'Son approche analytique associe l’interprétation des données financières, l’analyse quantitative et l’évaluation des risques afin d’appuyer des décisions d’investissement éclairées.',
        'Il dispose également d’un parcours en recherche académique, avec un travail publié portant sur la relation entre l’accès au crédit et la performance financière des Petites et Moyennes Entreprises (PME) en Ouganda.',
      ],
      focusHeading: 'Approche Analytique',
      focusItems: [
        {
          title: 'Modélisation structurée',
          detail: 'Transformer les états financiers et hypothèses en cadres de valorisation et de scénarios clairs et vérifiables.',
        },
        {
          title: 'Évaluation orientée risque',
          detail: 'Examiner la dispersion des rendements, la variance et l’exposition à la baisse parallèlement au potentiel de rendement.',
        },
        {
          title: 'Lecture comparative des actions',
          detail: 'Comparer de façon systématique la performance financière et les indicateurs boursiers entre sociétés comparables.',
        },
        {
          title: 'Recherche empirique',
          detail: 'Relier la rigueur académique aux enjeux concrets d’accès au financement et de résilience financière des PME.',
        },
      ],
    },
    expertise: {
      index: '02. Compétences Clés',
      heading: 'Compétences & Expertise',
      subtitle:
        'Un ensemble ciblé de compétences analytiques, statistiques et de recherche appliquées à l’évaluation des actions, à l’analyse de portefeuille et à la performance financière.',
      skills: [
        {
          id: 'financial-modelling',
          title: 'Modélisation Financière',
          description:
            'Conception de modèles structurés pour organiser les données financières, tester les hypothèses et analyser la sensibilité selon différents scénarios.',
        },
        {
          id: 'equity-analysis',
          title: 'Analyse des Actions',
          description:
            'Étude des fondamentaux des entreprises, de la qualité des résultats et des indicateurs boursiers comparatifs pour apprécier l’attrait relatif d’un titre.',
        },
        {
          id: 'investment-analysis',
          title: 'Analyse des Investissements',
          description:
            'Interprétation des indicateurs financiers et des leviers d’allocation de capital pour soutenir une évaluation objective des placements.',
        },
        {
          id: 'risk-assessment',
          title: 'Évaluation des Risques d’Investissement',
          description:
            'Identification de l’exposition financière, des sources de volatilité et des principaux facteurs de baisse potentielle.',
        },
        {
          id: 'portfolio-analysis',
          title: 'Analyse de Portefeuille',
          description:
            'Étude des effets de diversification, du couple rendement-risque et du comportement conjoint des actifs au sein d’un portefeuille.',
        },
        {
          id: 'statistical-quant',
          title: 'Analyse Statistique & Quantitative',
          description:
            'Application de mesures quantitatives et de raisonnements statistiques pour interpréter les tendances chiffrées et jeux de données financiers.',
        },
        {
          id: 'correlation-analysis',
          title: 'Analyse de Corrélation',
          description:
            'Mesure de la co-évolution entre titres et variables afin d’évaluer le potentiel de diversification et les liens systémiques.',
        },
        {
          id: 'variance-analysis',
          title: 'Analyse de Variance',
          description:
            'Évaluation de la dispersion des résultats et comparaison des écarts entre réalisations, hypothèses de référence et repères sectoriels.',
        },
        {
          id: 'performance-analysis',
          title: 'Analyse de Performance Financière',
          description:
            'Examen de la rentabilité, de la liquidité, de l’efficacité opérationnelle et de la viabilité financière dans le temps.',
        },
        {
          id: 'sme-research',
          title: 'Recherche Financière sur les PME',
          description:
            'Étude des liens entre disponibilité du crédit, conditions de financement et performance des petites et moyennes entreprises.',
        },
      ],
    },
    projects: {
      index: '03. Pratique Analytique',
      heading: 'Analyse Financière & Projets',
      subtitle:
        'Catégories analytiques illustrant les domaines d’expertise et des cadres méthodologiques prêts à accueillir de futures études de cas documentées.',
      disclaimer:
        'Remarque : Les éléments ci-dessous présentent des catégories analytiques et des schémas conceptuels illustratifs — il ne s’agit ni de mandats clients confirmés ni de jeux de données d’entreprises réelles. Les études complètes seront ajoutées dès qu’elles seront disponibles.',
      filterAll: 'Tous les domaines',
      filterValuation: 'Valorisation & Modélisation',
      filterRisk: 'Risque & Portefeuille',
      viewDetails: 'Voir les détails',
      toolsLabel: 'Méthodes & Outils',
      items: [
        {
          id: 'share-valuation',
          group: 'valuation',
          index: '01',
          title: 'Valorisation Comparative d’Actions',
          frameworkLabel: 'Catégorie méthodologique · Schéma illustratif',
          shortDescription:
            'Comparaison de la valeur des actions et de la performance financière entre différentes entreprises à l’aide de ratios et d’une analyse par pairs.',
          diagramCaption: 'Plage conceptuelle de valorisation relative (indices illustratifs uniquement, aucune donnée réelle).',
          tools: ['Valorisation relative', 'Analyse par ratios', 'États financiers', 'Modélisation tableur'],
          modal: {
            objectiveHeading: 'Objectif analytique',
            objectiveText:
              'Établir une comparaison cohérente et transparente de la valorisation boursière et de la performance opérationnelle entre entreprises comparables.',
            scopeHeading: 'Livrables & périmètre prévus',
            scopeItems: [
              'Comparaison normalisée des états financiers entre sociétés comparables.',
              'Tableaux synthétiques de rentabilité, d’endettement et de multiples de valorisation.',
              'Identification des facteurs expliquant les primes ou décotes relatives.',
              'Documentation claire des hypothèses, périodes retenues et limites des données.',
            ],
            methodologiesHeading: 'Méthodologies & outils types',
            methodologies: [
              'Comparaison de multiples sectoriels',
              'Étalonnage des ratios financiers',
              'Analyse de régularité des résultats et marges',
              'Modèles structurés de valorisation sous Excel',
            ],
            statusNote:
              'Cadre de portfolio. Aucun nom d’entreprise, cours de bourse ou rendement historique réel n’est présenté ici.',
            closeLabel: 'Fermer les détails',
          },
        },
        {
          id: 'investment-risk',
          group: 'risk',
          index: '02',
          title: 'Analyse des Risques d’Investissement',
          frameworkLabel: 'Catégorie méthodologique · Schéma illustratif',
          shortDescription:
            'Évaluation des risques d’investissement et identification des expositions financières potentielles par la dispersion, la volatilité et les scénarios défavorables.',
          diagramCaption: 'Distribution conceptuelle des rendements mettant en évidence le risque extrême (schéma illustratif).',
          tools: ['Variance & volatilité', 'Exposition à la baisse', 'Tests de scénarios', 'Revue quantitative'],
          modal: {
            objectiveHeading: 'Objectif analytique',
            objectiveText:
              'Examiner l’incertitude entourant les résultats attendus d’un placement et qualifier les principales sources d’exposition financière potentielle.',
            scopeHeading: 'Livrables & périmètre prévus',
            scopeItems: [
              'Évaluation de la variabilité des rendements et de leur dispersion.',
              'Cartographie structurée des facteurs de risque (marché, crédit, exploitation).',
              'Tests de résistance sur scénarios défavorables pour mesurer la sensibilité.',
              'Lecture ajustée du risque pour appuyer une allocation disciplinée du capital.',
            ],
            methodologiesHeading: 'Méthodologies & outils types',
            methodologies: [
              'Analyse de variance et d’écart-type',
              'Lecture de la queue de distribution',
              'Grilles d’appréciation qualitative et quantitative',
              'Tableaux de sensibilité et scénarios de stress',
            ],
            statusNote:
              'Cadre de portfolio. Les mesures de risque réelles et jeux de données seront joints lorsque les preuves de projet seront disponibles.',
            closeLabel: 'Fermer les détails',
          },
        },
        {
          id: 'portfolio-performance',
          group: 'risk',
          index: '03',
          title: 'Analyse de Performance de Portefeuille',
          frameworkLabel: 'Catégorie méthodologique · Schéma illustratif',
          shortDescription:
            'Analyse de la variance, de la corrélation, de la diversification et des relations rendement-risque entre plusieurs actifs combinés.',
          diagramCaption: 'Courbe conceptuelle de frontière efficiente et structure de corrélation (schéma illustratif).',
          tools: ['Matrice de corrélation', 'Analyse de variance', 'Diversification', 'Couple rendement-risque'],
          modal: {
            objectiveHeading: 'Objectif analytique',
            objectiveText:
              'Comprendre comment les actifs interagissent au sein d’un portefeuille afin d’évaluer l’effet de diversification, la contribution à la variance et l’équilibre global rendement-risque.',
            scopeHeading: 'Livrables & périmètre prévus',
            scopeItems: [
              'Analyse des corrélations croisées pour observer les mouvements conjoints.',
              'Décomposition de la variance distinguant risque individuel et risque combiné.',
              'Représentation visuelle de compromis hypothétiques rendement-risque.',
              'Grille de suivi de performance par rapport aux objectifs fixés.',
            ],
            methodologiesHeading: 'Méthodologies & outils types',
            methodologies: [
              'Matrices de covariance et de corrélation',
              'Calculs de variance de portefeuille',
              'Principes d’équilibre rendement-risque',
              'Analyses quantitatives sur tableur',
            ],
            statusNote:
              'Cadre de portfolio. Les courbes présentées sont géométriques et conceptuelles, sans représenter de performances réelles.',
            closeLabel: 'Fermer les détails',
          },
        },
        {
          id: 'financial-modelling',
          group: 'valuation',
          index: '04',
          title: 'Modélisation Financière',
          frameworkLabel: 'Catégorie méthodologique · Schéma illustratif',
          shortDescription:
            'Élaboration de modèles financiers structurés permettant d’interpréter les données, simuler des scénarios et appuyer les décisions d’investissement.',
          diagramCaption: 'Bande conceptuelle de projection multi-scénarios sur les périodes T0–T5 (schéma illustratif).',
          tools: ['Modélisation de scénarios', 'Flux de trésorerie', 'Analyse de sensibilité', 'Formules dynamiques'],
          modal: {
            objectiveHeading: 'Objectif analytique',
            objectiveText:
              'Organiser les données financières, paramètres opérationnels et hypothèses clés au sein de modèles clairs et adaptables facilitant la comparaison des options.',
            scopeHeading: 'Livrables & périmètre prévus',
            scopeItems: [
              'Séparation claire des entrées, calculs et résultats pour faciliter l’audit.',
              'Bascules de scénarios (central, favorable, défavorable) pilotées par les hypothèses.',
              'Synthèses dynamiques de sensibilité identifiant les variables déterminantes.',
              'Restitutions graphiques lisibles pour la revue financière.',
            ],
            methodologiesHeading: 'Méthodologies & outils types',
            methodologies: [
              'Architecture rigoureuse de tableur',
              'Tests de scénarios et de sensibilité',
              'Tableaux de flux et d’indicateurs clés',
              'Contrôles de cohérence et vérification des formules',
            ],
            statusNote:
              'Cadre de portfolio. Les courbes illustrent une démarche méthodologique et non les prévisions d’une entité réelle.',
            closeLabel: 'Fermer les détails',
          },
        },
      ],
    },
    research: {
      index: '04. Publication Académique',
      heading: 'Recherche & Publications',
      subtitle:
        'Travaux académiques publiés examinant l’accès au financement et la performance des entreprises dans un contexte de marché en développement.',
      coverKicker: 'Article de Recherche Académique',
      coverFooter: 'Publié sur Scribd',
      paperTitle:
        'Access to Credit and Financial Performance of Small and Medium-sized Enterprises in Uganda',
      metaAuthorLabel: 'Auteur',
      metaInstitutionLabel: 'Institution',
      metaPlatformLabel: 'Plateforme de publication',
      metaStatusLabel: 'Lien de l’article',
      metaStatusValue: 'URL fictive — prête à être configurée',
      abstractHeading: 'Présentation de la recherche',
      abstractText:
        'Un article de recherche académique étudiant la relation entre l’accès au crédit et la performance financière des Petites et Moyennes Entreprises (PME) en Ouganda. La recherche explore la manière dont l’accès aux ressources financières influence la croissance des activités, la capacité opérationnelle, la rentabilité et la pérennité financière globale.',
      readButton: 'Lire l’article de recherche',
      placeholderNotice:
        'L’URL Scribd est actuellement définie comme espace réservé dans src/config/siteConfig.ts. Remplacez [INSERT SCRIBD PAPER URL] par le lien réel pour ouvrir le document dans un nouvel onglet.',
    },
    certifications: {
      index: '05. Qualifications',
      heading: 'Certifications',
      subtitle:
        'Qualifications professionnelles et champs structurés prêts à accueillir les informations d’émission et justificatifs officiels.',
      noteNoCfa:
        'Les précisions telles que l’organisme émetteur, la date d’obtention et les justificatifs demeurent des champs modifiables tant que les documents officiels ne sont pas ajoutés. Aucune accréditation du CFA Institute n’est revendiquée.',
      institutionLabel: 'Organisme émetteur',
      dateLabel: 'Date d’obtention',
      credentialLabel: 'Certificat / Vérification',
      viewCredential: 'Voir le certificat',
      placeholderPending: 'En attente du lien ou PDF dans siteConfig.ts',
      placeholderSlotTitle: 'Emplacement pour certification additionnelle',
      placeholderSlotDescription:
        'Réservé aux futures qualifications, diplômes spécialisés en finance ou certificats de modélisation quantitative. Ajoutez des entrées dans le tableau certifications de src/config/siteConfig.ts.',
      imagePlaceholderLabel: 'Emplacement image ou PDF du certificat',
    },
    contact: {
      index: '06. Correspondance',
      heading: 'Contact & Réseaux Sociaux',
      subtitle:
        'Disponible pour échanger au sujet d’opportunités en analyse financière, de collaborations de recherche en investissement ou de discussions professionnelles.',
      directHeading: 'Canaux directs',
      linkedinLabel: 'LinkedIn',
      instagramLabel: 'Instagram',
      emailLabel: 'E-mail',
      whatsappLabel: 'WhatsApp',
      openAction: 'Ouvrir',
      placeholderTag: 'Espace réservé modifiable',
      placeholderInlineNotice:
        'Remplacez les valeurs entre crochets dans src/config/siteConfig.ts pour activer les liens réels vers vos profils, votre adresse e-mail et votre numéro WhatsApp.',
      formHeading: 'Envoyer un message',
      formDescription:
        'Renseignez les champs ci-dessous pour préparer votre demande. Veuillez noter qu’aucun service d’envoi d’e-mail côté serveur n’est encore connecté.',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Votre nom complet',
      emailFieldLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      subjectLabel: 'Objet',
      subjectPlaceholder: 'Motif de votre message',
      messageLabel: 'Message',
      messagePlaceholder: 'Rédigez votre message ici...',
      sendButton: 'Envoyer le message',
      integrationNoticeTitle: 'Intégration d’un service e-mail requise',
      integrationNoticeBody:
        'Vos informations sont valides, mais ce formulaire n’est pas encore relié à un service d’envoi d’e-mails côté serveur (aucun message n’a été transmis). Pour activer l’envoi direct, connectez un fournisseur d’e-mails ou ouvrez ci-dessous un brouillon pré-rempli dans votre messagerie.',
      openMailClientButton: 'Ouvrir dans la messagerie',
      validation: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        emailRequired: 'Veuillez saisir votre adresse e-mail.',
        emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
        subjectRequired: 'Veuillez indiquer un objet.',
        messageRequired: 'Veuillez saisir un message.',
        messageMinLength: 'Veuillez écrire au moins 10 caractères.',
      },
    },
    footer: {
      role: 'Analyste Financier',
      quickLinks: 'Navigation',
      connect: 'Réseaux',
      copyright: 'Tous droits réservés.',
    },
  },
};
