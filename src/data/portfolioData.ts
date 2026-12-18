export interface HeroMetric {
  value: string;
  label: string;
  context: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  honors: string;
  coursework: string[];
  summary: string;
}

export type SkillCategory = 'All' | 'HTML5 & CSS3' | 'Layout & UI' | 'Workflow & Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  proficiencyLabel: string;
  levelPercent: number;
  summary: string;
  techniques: string[];
}

export type ProjectCategory = 'All' | 'CSS Grid' | 'Flexbox' | 'Responsive UI';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  stack: string[];
  summary: string;
  layoutHighlight: string;
  metrics: string;
  image?: string;
  imageAlt?: string;
  blueprintVariant?: 'nav-shell' | 'monograph-cv';
  featured?: boolean;
  repoUrl: string;
  liveUrl: string;
  cssSnippet: string;
}

export const PROFILE = {
  name: 'Prabha Venkat',
  shortName: 'Prabha Venkat',
  role: 'Front-End Developer & UI Layout Architect',
  location: 'Bengaluru, India',
  availability: 'Open to Front-End Engineering Roles & Collaborations',
  email: 'cvprabha17@gmail.com',
  githubUrl: 'https://github.com/prabhavenkat/responsive-portfolio-html5-css3',
  linkedinUrl: 'https://www.linkedin.com/in/prabhavenkat',
  heroImage: '/src/assets/images/hero_studio_desk_1797575769827.jpg',
  aboutPortrait: '/src/assets/images/about_engineer_portrait_1797575769385.jpg',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '14',
    label: 'Responsive Web Builds',
    context: 'Mobile-first to 1440px desktop',
  },
  {
    value: '99/100',
    label: 'Chrome Lighthouse Avg',
    context: 'Accessibility & best practices',
  },
  {
    value: '100%',
    label: 'Semantic HTML5 Markup',
    context: 'Landmark & keyboard accessible',
  },
  {
    value: '2026',
    label: 'Portfolio Edition',
    context: 'Built with VS Code & Chrome',
  },
];

export const ABOUT_PRINCIPLES = [
  {
    index: '01.',
    title: 'Semantic HTML5 First',
    description:
      'Every interface starts with meaningful document structure—using landmarks, headings, lists, figures, and native form controls so screen readers and search engines parse content effortlessly.',
  },
  {
    index: '02.',
    title: 'CSS Flexbox & Grid Harmony',
    description:
      'One-dimensional navigation rows and action bars rely on Flexbox alignment, while two-dimensional page sections, galleries, and multi-column forms adapt fluidly using CSS Grid.',
  },
  {
    index: '03.',
    title: 'Cross-Viewport Verification',
    description:
      'Authored cleanly in VS Code and audited directly in Google Chrome DevTools across 375px mobile, 768px tablet, and 1440px widescreen breakpoints for zero horizontal overflow.',
  },
];

export const WORKFLOW_TOOLS = [
  {
    name: 'HTML5',
    detail: 'Semantic landmarks, accessible forms & media',
  },
  {
    name: 'CSS3',
    detail: 'Flexbox, Grid, custom properties & fluid clamp()',
  },
  {
    name: 'VS Code',
    detail: 'Structured workspace, Emmet & clean formatting',
  },
  {
    name: 'Google Chrome',
    detail: 'DevTools Grid/Flex inspector & Lighthouse audits',
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-btech',
    period: '2022 — 2026',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Visvesvaraya Institute of Technology',
    location: 'Bengaluru',
    honors: 'CGPA 8.9 / 10.0 · First Class with Distinction',
    coursework: [
      'Web Technologies & Standards',
      'Human-Computer Interaction',
      'Data Structures & Algorithms',
      'Software Engineering',
    ],
    summary:
      'Focused on front-end architecture, responsive layout systems, and accessible web engineering while leading campus web design workshops.',
  },
  {
    id: 'edu-cert',
    period: '2025',
    degree: 'Responsive Web Design & Modern CSS Architecture',
    institution: 'Frontend Standards Fellowship',
    location: 'Online Cohort',
    honors: 'Capstone Distinction · 6 Audited Projects',
    coursework: [
      'CSS Grid Subgrid & Auto-Fit',
      'Flexbox Alignment Patterns',
      'WCAG AA Contrast & Focus',
      'Chrome DevTools Performance',
    ],
    summary:
      'Completed an intensive layout specialization constructing production-grade editorial grids, multi-breakpoint portfolios, and semantic component libraries.',
  },
  {
    id: 'edu-hsc',
    period: '2020 — 2022',
    degree: 'Senior Secondary (Class XII) — Science & Computer Science',
    institution: 'National Public Senior Secondary School',
    location: 'Chennai',
    honors: '94.6% Aggregate · Top 5% in Computer Science',
    coursework: ['Computer Science', 'Mathematics', 'Physics', 'Digital Logic'],
    summary:
      'Built foundational programming habits and authored my earliest static HTML and CSS pages with structured typography and clean navigation.',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'skill-html5',
    name: 'Semantic HTML5 Architecture',
    category: 'HTML5 & CSS3',
    proficiencyLabel: 'Advanced',
    levelPercent: 95,
    summary:
      'Structuring accessible, SEO-ready web documents with native landmarks, clean heading hierarchy, and WAI-ARIA best practices.',
    techniques: ['header / nav / main / footer', 'Accessible Forms & Labels', 'Figure & Picture Media'],
  },
  {
    id: 'skill-grid',
    name: 'CSS3 Grid Systems',
    category: 'Layout & UI',
    proficiencyLabel: 'Advanced',
    levelPercent: 92,
    summary:
      'Designing asymmetric editorial grids, auto-fit responsive card matrices, and multi-column layouts without fragile float hacks.',
    techniques: ['grid-template-columns', 'minmax() & repeat()', 'Named Grid Areas'],
  },
  {
    id: 'skill-flexbox',
    name: 'CSS3 Flexbox Alignment',
    category: 'Layout & UI',
    proficiencyLabel: 'Advanced',
    levelPercent: 94,
    summary:
      'Crafting single-row navigation headers, wrapped button clusters, sticky footers, and evenly balanced card content.',
    techniques: ['flex-wrap & gap', 'justify-content / align-items', 'Responsive Flex Direction'],
  },
  {
    id: 'skill-rwd',
    name: 'Responsive Breakpoints & Fluid Type',
    category: 'HTML5 & CSS3',
    proficiencyLabel: 'Proficient',
    levelPercent: 90,
    summary:
      'Scaling interfaces smoothly from 360px mobile viewports to 1440px desktop monitors using mobile-first media queries and CSS clamp().',
    techniques: ['Mobile-First Media Queries', 'Fluid clamp() Scales', 'Zero Horizontal Scroll'],
  },
  {
    id: 'skill-vscode',
    name: 'VS Code Authoring Workflow',
    category: 'Workflow & Tools',
    proficiencyLabel: 'Proficient',
    levelPercent: 90,
    summary:
      'Maintained modular stylesheets, Emmet shorthand expansion, live preview iteration, and clean version-controlled repository structure.',
    techniques: ['Emmet Abbreviations', 'CSS Custom Properties', 'Git & GitHub Commits'],
  },
  {
    id: 'skill-chrome',
    name: 'Google Chrome DevTools & Audits',
    category: 'Workflow & Tools',
    proficiencyLabel: 'Proficient',
    levelPercent: 88,
    summary:
      'Inspecting live Grid/Flexbox track overlays, simulating device viewports, and validating contrast and Lighthouse performance scores.',
    techniques: ['Grid & Flex Track Overlay', 'Device Emulation', 'Lighthouse Accessibility Audit'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-gridline',
    title: 'Gridline Editorial System',
    category: 'CSS Grid',
    year: '2026',
    stack: ['HTML5', 'CSS3 Grid', 'Fluid Typography'],
    summary:
      'A Swiss-inspired digital publication template built purely with semantic HTML5 articles and a 12-column CSS Grid system that collapses gracefully into a single-column mobile reader.',
    layoutHighlight:
      'Uses CSS Grid minmax() tracks, named template areas for headline-to-media pairing, and hairline border rhythm across three breakpoints.',
    metrics: '100/100 Lighthouse Accessibility · 3 Breakpoints · Zero JS Layout Shifts',
    image: '/src/assets/images/project_grid_architecture_1797575770895.jpg',
    imageAlt: 'Studio monitor displaying the Gridline Editorial System CSS Grid layout',
    featured: true,
    repoUrl: 'https://github.com/prabhavenkat/gridline-editorial-system',
    liveUrl: '#projects',
    cssSnippet: `.editorial-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .editorial-grid {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
}`,
  },
  {
    id: 'proj-dwellings',
    title: 'Modern Dwellings Catalog',
    category: 'Responsive UI',
    year: '2026',
    stack: ['HTML5', 'CSS3 Grid', 'Flexbox', 'Mobile-First'],
    summary:
      'Responsive minimalist furniture storefront demonstrating auto-fitting product grids on desktop and compact single-column cards on smartphones with aligned Flexbox action rows.',
    layoutHighlight:
      'Combines repeat(auto-fit, minmax(260px, 1fr)) for automatic column reflow with Flexbox card footers so prices and action buttons always align.',
    metrics: '375px to 1440px Verified · Tabular Pricing · 44px Mobile Touch Targets',
    image: '/src/assets/images/project_responsive_commerce_1797575803898.jpg',
    imageAlt: 'Laptop and smartphone displaying the Modern Dwellings responsive catalog',
    featured: true,
    repoUrl: 'https://github.com/prabhavenkat/modern-dwellings-catalog',
    liveUrl: '#projects',
    cssSnippet: `.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}`,
  },
  {
    id: 'proj-journal',
    title: 'The Architectural Line Journal',
    category: 'Flexbox',
    year: '2025',
    stack: ['HTML5', 'CSS3 Flexbox', 'Print Stylesheet'],
    summary:
      'Long-form architectural reading experience featuring balanced two-column prose on desktop, sticky chapter navigation, and effortless Flex-based header alignment.',
    layoutHighlight:
      'Applies Flexbox flex-basis and sticky sidebars for table-of-contents navigation while keeping reading line lengths strictly between 60ch and 72ch.',
    metrics: '65ch Optimal Measure · 99/100 Performance · Print-Ready CSS',
    image: '/src/assets/images/project_journal_flexbox_1797575800222.jpg',
    imageAlt: 'Desktop monitor showing The Architectural Line two-column journal layout',
    featured: false,
    repoUrl: 'https://github.com/prabhavenkat/architectural-line-journal',
    liveUrl: '#projects',
    cssSnippet: `.article-shell {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

@media (min-width: 1024px) {
  .article-shell {
    flex-direction: row;
    align-items: flex-start;
  }
}`,
  },
  {
    id: 'proj-structura',
    title: 'Structura Masonry Archive',
    category: 'CSS Grid',
    year: '2025',
    stack: ['HTML5 Figure', 'CSS3 Grid', 'Aspect-Ratio'],
    summary:
      'Monochrome architectural photography showcase built using CSS Grid spanning rules and explicit aspect-ratio framing to eliminate layout jumps during image loading.',
    layoutHighlight:
      'Alternates 2-column feature tiles with 1-column portrait frames using grid-column: span 2 on tablet and desktop viewports.',
    metrics: '0.00 CLS Score · Semantic Figure Captions · Responsive 3-to-1 Columns',
    image: '/src/assets/images/project_masonry_archive_1797575804978.jpg',
    imageAlt: 'Tablet on aluminum stand showing Structura responsive photography archive',
    featured: false,
    repoUrl: 'https://github.com/prabhavenkat/structura-masonry-archive',
    liveUrl: '#projects',
    cssSnippet: `.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: 1.25rem;
}

.gallery-tile--wide {
  grid-column: span 2;
}`,
  },
  {
    id: 'proj-flexnav',
    title: 'FlexNav Responsive Shell',
    category: 'Flexbox',
    year: '2025',
    stack: ['HTML5 Nav', 'CSS3 Flexbox', 'Keyboard Focus'],
    summary:
      'Lightweight, zero-dependency navigation and footer shell engineered with CSS Flexbox for consistent 3-zone alignment across wide monitors and collapsible mobile drawers.',
    layoutHighlight:
      'Uses justify-content: space-between, shrink-0 action zones, and accessible focus-visible outlines verified via Chrome keyboard navigation testing.',
    metrics: '1.8 KB Minified CSS · WCAG AA Contrast · Mobile 44px Hit Targets',
    blueprintVariant: 'nav-shell',
    featured: false,
    repoUrl: 'https://github.com/prabhavenkat/flexnav-responsive-shell',
    liveUrl: '#projects',
    cssSnippet: `.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}`,
  },
  {
    id: 'proj-monograph',
    title: 'Semantic Resume Monograph',
    category: 'Responsive UI',
    year: '2025',
    stack: ['HTML5 Time & Address', 'CSS3 Grid', 'Media Print'],
    summary:
      'Dual-purpose web and printable curriculum vitae pairing a 2-column CSS Grid timeline with @media print page-break rules for crisp PDF export directly from Google Chrome.',
    layoutHighlight:
      'Separates date markers and institution details cleanly across responsive tracks on screen, collapsing into a compact A4 sheet in print view.',
    metrics: 'Clean A4 Print Export · Semantic Time Elements · Tabular Numerals',
    blueprintVariant: 'monograph-cv',
    featured: false,
    repoUrl: 'https://github.com/prabhavenkat/semantic-resume-monograph',
    liveUrl: '#projects',
    cssSnippet: `.timeline-row {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 2rem;
}

@media (max-width: 640px) {
  .timeline-row {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}`,
  },
];
