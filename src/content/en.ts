import type { SiteContent } from './types';
import { analyticsLinks, projectLinks } from './shared';

// All text for the English version (/en/). British English: "optimise", "modelling", "analyse".
export const en: SiteContent = {
  locale: 'en',
  htmlLang: 'en-GB',
  ogLocale: 'en_GB',

  meta: {
    title: 'Arthur Loureiro · Data & Automation',
    description:
      'Portfolio of Arthur Loureiro: Python and PostgreSQL data pipelines, dimensional modelling, and AI and automation infrastructure.',
    ogImageAlt: 'Card with the name Arthur Loureiro, the title Data & Automation and a rubber duck logo wearing glasses.',
  },

  person: {
    jobTitle: 'Data & Automation',
  },

  ui: {
    skipLink: 'Skip to content',
    homeLink: 'Back to top',
    mainNav: 'Main navigation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageNav: 'Language',
    languages: {
      pt: { short: 'PT', name: 'Português' },
      en: { short: 'EN', name: 'English' },
    },
    socialNav: 'Profiles',
    externalLink: 'opens in a new tab',
    pdf: 'PDF',
    emailLabel: 'Email',
    techList: 'Technologies',
    codeLink: 'Code',
    demoLink: 'Live demo',
    privateRepo: 'Private repository',
  },

  sections: {
    about: {
      id: 'about',
      nav: 'About',
      kicker: '-- about',
      title: 'About',
      intro: '',
    },
    stack: {
      id: 'stack',
      nav: 'Stack',
      kicker: '-- stack',
      title: 'Stack',
      intro: 'Tools I use at work and in my projects, plus what I am learning now.',
    },
    projects: {
      id: 'projects',
      nav: 'Projects',
      kicker: '-- projects',
      title: 'Projects',
      intro: 'Pipelines, modelling and infrastructure, from academic and personal projects to client work.',
    },
    contact: {
      id: 'contact',
      nav: 'Contact',
      kicker: '-- contact',
      title: 'Contact',
      intro: '',
    },
  },

  hero: {
    bio: 'Computer Science student at Universidade Veiga de Almeida and DataCamp-certified Associate Data Engineer in SQL. At Aurum Labs, I deliver AI infrastructure and automated customer support for clients, from Linux server set-up to system integration via APIs. I write advanced SQL, apply Python to data pipelines and build ETL projects on PostgreSQL.',
    status: {
      label: 'Currently',
      text: 'studying Computer Science and delivering AI and automation infrastructure at Aurum Labs.',
    },
    location: 'Rio de Janeiro, Brazil · EU\u00a0citizen\u00a0(Portugal)',
    emailButton: 'Send an email',
    emailSubject: 'Contact via portfolio',
    cvPtButton: 'CV (Portuguese)',
    cvEnButton: 'CV (English)',
  },

  stack: {
    groups: [
      {
        title: 'Data',
        items: [
          { name: 'Python', icon: 'simple-icons:python' },
          { name: 'SQL' },
          { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
          { name: 'Pandas', icon: 'simple-icons:pandas' },
          { name: 'PyArrow', icon: 'simple-icons:apachearrow' },
          { name: 'Parquet', icon: 'simple-icons:apacheparquet' },
          { name: 'BigQuery', icon: 'simple-icons:googlebigquery' },
          { name: 'ETL/ELT' },
          { name: 'Dimensional modelling' },
          { name: 'Medallion architecture' },
          { name: 'Data quality' },
        ],
      },
      {
        title: 'Infrastructure',
        items: [
          { name: 'Linux', icon: 'simple-icons:linux' },
          { name: 'Docker', icon: 'simple-icons:docker' },
          { name: 'Docker Swarm', icon: 'simple-icons:docker' },
          { name: 'Portainer', icon: 'simple-icons:portainer' },
          { name: 'Traefik', icon: 'simple-icons:traefikproxy' },
          { name: 'VPS' },
        ],
      },
      {
        title: 'Automation & AI',
        items: [
          { name: 'REST APIs' },
          { name: 'Webhooks' },
          { name: 'n8n', icon: 'simple-icons:n8n' },
          { name: 'AI agents' },
          { name: 'MCP', icon: 'simple-icons:modelcontextprotocol' },
        ],
      },
      {
        title: 'Analytics & BI',
        items: [{ name: 'Power BI' }, { name: 'Excel' }],
      },
      {
        title: 'Tools',
        items: [
          { name: 'Git', icon: 'simple-icons:git' },
          { name: 'GitHub', icon: 'simple-icons:github' },
        ],
      },
      {
        title: 'Currently learning',
        learning: true,
        items: [
          { name: 'Apache Airflow', icon: 'simple-icons:apacheairflow' },
          { name: 'dbt', icon: 'simple-icons:dbt' },
          { name: 'DuckDB', icon: 'simple-icons:duckdb' },
          { name: 'Google Cloud', icon: 'simple-icons:googlecloud' },
          { name: 'Databricks', icon: 'simple-icons:databricks' },
          { name: 'Snowflake', icon: 'simple-icons:snowflake' },
          { name: 'Streamlit', icon: 'simple-icons:streamlit' },
        ],
      },
    ],
  },

  projects: {
    items: [
      {
        title: 'From Climate to Impact',
        label: 'Capstone project · Computer Science (UVA) · in progress',
        inProgress: true,
        description:
          'Cross-references rainfall and wind measurements with urban impact records in Rio de Janeiro to estimate relative risk by region. Public datario sources (COR, Central 1746, Alerta Rio and INMET) flow through BigQuery and Parquet into PostgreSQL with a constellation schema. Ingestion, cleaning and database done; exploratory analysis in progress.',
        tags: ['Python', 'PostgreSQL', 'BigQuery', 'Parquet', 'Docker'],
        links: {},
        privateRepo: true,
      },
      {
        title: 'crypto-data-lake',
        label: 'Personal project',
        description:
          'Mini data lake with a Medallion architecture: cryptocurrency prices from the CoinGecko API land as JSON, become Parquet and are curated for analysis. Checks nulls, duplicates and outliers, generates a YAML metadata catalogue and runs from a single CLI.',
        tags: ['Python', 'Pandas', 'PyArrow', 'Parquet'],
        links: { github: projectLinks.cryptoDataLake.github },
      },
      {
        title: 'Weather_ETL',
        label: 'Personal project',
        description:
          'ETL pipeline that collects weather data for five Brazilian state capitals every 30 minutes from the OpenWeather API and loads it into normalised PostgreSQL tables with dimensional modelling. Separate database users for reading and loading, with credentials kept in environment variables.',
        tags: ['Python', 'PostgreSQL', 'OpenWeather API'],
        links: { github: projectLinks.weatherEtl.github },
      },
      {
        title: 'AI-powered customer support for clinics',
        label: 'Aurum Labs · client anonymised',
        description:
          "AI agents and automation workflows for clinics' customer support, with integrations via APIs and webhooks and extraction, transformation and delivery of support data. This work has helped generate BRL\u00a0250,000 in revenue for clinics.",
        tags: ['n8n', 'REST APIs', 'Webhooks', 'AI agents'],
        links: {},
      },
      {
        title: 'VPS infrastructure for clients',
        label: 'Aurum Labs',
        description:
          'From server set-up to day-to-day operation: Linux VPS with Docker Swarm stacks managed in Portainer and Traefik as the reverse proxy. Architecture and processes documented, with a direct technical point of contact for clients and partners.',
        tags: ['Linux', 'Docker Swarm', 'Portainer', 'Traefik'],
        links: {},
      },
    ],
    analytics: {
      kicker: '-- data analysis',
      title: 'Data analysis',
      intro: 'Dashboards, reports and SQL analysis published on Maven Showcase.',
      profileLink: 'View profile on Maven Showcase',
      items: [
        {
          title: 'Coffee Shop Sales',
          description: "Interactive dashboard to explore and analyse a coffee shop's sales.",
          tool: 'Excel',
          href: analyticsLinks.coffeeShop,
        },
        {
          title: 'Maven Toy Stores',
          description: 'Interactive KPI report for toy stores: key metrics, high-level trends and further analysis.',
          tool: 'Power BI',
          href: analyticsLinks.toyStores,
        },
        {
          title: 'Harry Potter Movie Scripts',
          description: 'Insights into the eight Harry Potter films, with facts about the magical universe.',
          tool: 'Power BI',
          href: analyticsLinks.harryPotter,
        },
        {
          title: 'Restaurant Order Analysis',
          description: "Sorting data and finding insights on a restaurant's orders and menu items.",
          tool: 'MySQL',
          href: analyticsLinks.restaurant,
        },
      ],
    },
  },

  contact: {
    text: 'I am open to internships and junior roles in data, and happy to talk about infrastructure and automation projects. Email is the quickest way to reach me.',
    emailButton: 'Send an email',
  },

  banner: {
    study: 'Computer Science · UVA',
  },
};
