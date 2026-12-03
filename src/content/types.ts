import type { ImageMetadata } from 'astro';

export type Locale = 'pt' | 'en';

export type SectionKey = 'about' | 'stack' | 'projects' | 'contact';

export interface Section {
  /** Anchor id used in the URL (#id). */
  id: string;
  /** Label in the header navigation. */
  nav: string;
  /** Small monospaced label shown above the section title. */
  kicker: string;
  /** Section heading (h2). The "about" section uses the person's name as h1 instead. */
  title: string;
  /** Short line below the heading. */
  intro: string;
}

export interface StackItem {
  name: string;
  /** Iconify id, e.g. "simple-icons:python". Omit when there is no free icon. */
  icon?: string;
}

export interface StackGroup {
  title: string;
  items: StackItem[];
  /** Marks "currently learning" groups, which are styled differently. */
  learning?: boolean;
}

export interface Project {
  title: string;
  /** Monospaced label above the title (context and status). */
  label: string;
  /** True while the project is still being built. */
  inProgress?: boolean;
  /** 2–3 lines: problem → solution → result. */
  description: string;
  tags: string[];
  links: {
    github?: string;
    demo?: string;
  };
  /** Shows a "private repository" note instead of a code link. */
  privateRepo?: boolean;
  /**
   * Optional cover image. Put the file in src/assets/projects/, import it in the
   * content file and describe it in `alt`. Cards work fine without it.
   */
  image?: {
    src: ImageMetadata;
    alt: string;
  };
}

/** A data analysis project published on Maven Showcase (listed compactly). */
export interface AnalyticsProject {
  title: string;
  /** One line. */
  description: string;
  /** Main tool, shown as a tag. */
  tool: string;
  href: string;
}

export interface SiteContent {
  locale: Locale;
  /** Value for <html lang>. */
  htmlLang: string;
  /** Value for og:locale. */
  ogLocale: string;

  meta: {
    title: string;
    description: string;
    /** Describes the share image (/og/<locale>.png) for screen readers and crawlers. */
    ogImageAlt: string;
  };

  person: {
    jobTitle: string;
  };

  ui: {
    skipLink: string;
    homeLink: string;
    mainNav: string;
    menuOpen: string;
    menuClose: string;
    languageNav: string;
    languages: Record<Locale, { short: string; name: string }>;
    socialNav: string;
    externalLink: string;
    pdf: string;
    emailLabel: string;
    techList: string;
    codeLink: string;
    demoLink: string;
    privateRepo: string;
  };

  sections: Record<SectionKey, Section>;

  hero: {
    bio: string;
    status: {
      label: string;
      text: string;
    };
    /** City and citizenship, shown under the status line. */
    location: string;
    emailButton: string;
    emailSubject: string;
    cvPtButton: string;
    cvEnButton: string;
  };

  stack: {
    groups: StackGroup[];
  };

  projects: {
    items: Project[];
    /** Compact block below the project cards, linking to Maven Showcase. */
    analytics: {
      kicker: string;
      title: string;
      intro: string;
      profileLink: string;
      items: AnalyticsProject[];
    };
  };

  contact: {
    text: string;
    emailButton: string;
  };

  /** Cover image for the GitHub profile README (/banner/<locale>.png). */
  banner: {
    /** Dimmer part of the monospaced line, after the job title and company. */
    study: string;
  };
}
