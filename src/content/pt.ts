import type { SiteContent } from './types';
import { analyticsLinks, projectLinks } from './shared';

// Todo o texto da versão em português (/). Edite aqui; os componentes não têm texto fixo.
export const pt: SiteContent = {
  locale: 'pt',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',

  meta: {
    title: 'Arthur Loureiro · Dados & Automação',
    description:
      'Portfólio de Arthur Loureiro: pipelines de dados em Python e PostgreSQL, modelagem dimensional e infraestrutura de IA e automação.',
    ogImageAlt: 'Cartão com o nome Arthur Loureiro, o título Dados & Automação e a logo de um pato de borracha de óculos.',
  },

  person: {
    jobTitle: 'Dados & Automação',
  },

  ui: {
    skipLink: 'Pular para o conteúdo',
    homeLink: 'Voltar ao topo',
    mainNav: 'Navegação principal',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    languageNav: 'Idioma',
    languages: {
      pt: { short: 'PT', name: 'Português' },
      en: { short: 'EN', name: 'English' },
    },
    socialNav: 'Redes',
    externalLink: 'abre em nova aba',
    pdf: 'PDF',
    emailLabel: 'E-mail',
    techList: 'Tecnologias',
    codeLink: 'Código',
    demoLink: 'Demo',
    privateRepo: 'Repositório privado',
  },

  sections: {
    about: {
      id: 'sobre',
      nav: 'Sobre',
      kicker: '-- sobre',
      title: 'Sobre',
      intro: '',
    },
    stack: {
      id: 'stack',
      nav: 'Stack',
      kicker: '-- stack',
      title: 'Stack',
      intro: 'Ferramentas que uso no trabalho e nos projetos, mais o que estou estudando agora.',
    },
    projects: {
      id: 'projetos',
      nav: 'Projetos',
      kicker: '-- projetos',
      title: 'Projetos',
      intro: 'Pipelines, modelagem e infraestrutura, de projetos acadêmicos e pessoais a entregas para clientes.',
    },
    contact: {
      id: 'contato',
      nav: 'Contato',
      kicker: '-- contato',
      title: 'Contato',
      intro: '',
    },
  },

  hero: {
    bio: 'Estudante de Ciência da Computação na Universidade Veiga de Almeida e certificado Associate Data Engineer in SQL pela DataCamp. Na Aurum Labs, entrego infraestrutura de IA e atendimento automatizado para clientes, da subida do servidor Linux à integração de sistemas via API. Escrevo SQL em nível avançado, aplico Python em pipelines e construo projetos de ETL em PostgreSQL.',
    status: {
      label: 'Atualmente',
      text: 'graduando em Ciência da Computação e entregando infraestrutura de IA e automação na Aurum Labs.',
    },
    location: 'Rio de Janeiro, Brasil · Cidadão\u00a0da\u00a0UE\u00a0(Portugal)',
    emailButton: 'Enviar e-mail',
    emailSubject: 'Contato pelo portfólio',
    cvPtButton: 'Currículo (PT)',
    cvEnButton: 'CV (EN)',
  },

  stack: {
    groups: [
      {
        title: 'Dados',
        items: [
          { name: 'Python', icon: 'simple-icons:python' },
          { name: 'SQL' },
          { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
          { name: 'Pandas', icon: 'simple-icons:pandas' },
          { name: 'PyArrow', icon: 'simple-icons:apachearrow' },
          { name: 'Parquet', icon: 'simple-icons:apacheparquet' },
          { name: 'BigQuery', icon: 'simple-icons:googlebigquery' },
          { name: 'ETL/ELT' },
          { name: 'Modelagem dimensional' },
          { name: 'Arquitetura Medallion' },
          { name: 'Qualidade de dados' },
        ],
      },
      {
        title: 'Infraestrutura',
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
        title: 'Automação e IA',
        items: [
          { name: 'APIs REST' },
          { name: 'Webhooks' },
          { name: 'n8n', icon: 'simple-icons:n8n' },
          { name: 'Agentes de IA' },
          { name: 'MCP', icon: 'simple-icons:modelcontextprotocol' },
        ],
      },
      {
        title: 'Análise e BI',
        items: [{ name: 'Power BI' }, { name: 'Excel' }],
      },
      {
        title: 'Ferramentas',
        items: [
          { name: 'Git', icon: 'simple-icons:git' },
          { name: 'GitHub', icon: 'simple-icons:github' },
        ],
      },
      {
        title: 'Em estudo',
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
        title: 'Do Clima ao Impacto',
        label: 'TCC · Ciência da Computação (UVA) · em desenvolvimento',
        inProgress: true,
        description:
          'Cruza medições de chuva e vento com registros de impacto urbano no Rio de Janeiro para estimar o risco relativo por região. Fontes públicas do datario (COR, Central 1746, Alerta Rio e INMET) passam por BigQuery e Parquet até um PostgreSQL em esquema constelação. Ingestão, limpeza e banco concluídos; análise exploratória em andamento.',
        tags: ['Python', 'PostgreSQL', 'BigQuery', 'Parquet', 'Docker'],
        links: {},
        privateRepo: true,
      },
      {
        title: 'crypto-data-lake',
        label: 'Projeto pessoal',
        description:
          'Mini data lake em arquitetura Medallion: preços de criptomoedas da API CoinGecko chegam em JSON, viram Parquet e são curados para análise. Valida nulos, duplicatas e outliers, gera um catálogo de metadados em YAML e roda tudo por uma CLI unificada.',
        tags: ['Python', 'Pandas', 'PyArrow', 'Parquet'],
        links: { github: projectLinks.cryptoDataLake.github },
      },
      {
        title: 'Weather_ETL',
        label: 'Projeto pessoal',
        description:
          'Pipeline ETL que coleta dados meteorológicos de cinco capitais brasileiras a cada 30 minutos pela API OpenWeather e carrega em tabelas normalizadas no PostgreSQL, com modelagem dimensional. Usuários de banco separados para leitura e carga, e credenciais isoladas em variáveis de ambiente.',
        tags: ['Python', 'PostgreSQL', 'OpenWeather API'],
        links: { github: projectLinks.weatherEtl.github },
      },
      {
        title: 'Atendimento automatizado com IA para clínicas',
        label: 'Aurum Labs · cliente anonimizado',
        description:
          'Agentes de IA e fluxos de automação para o atendimento de clínicas, com integrações via APIs e webhooks e extração, transformação e entrega dos dados de atendimento. O trabalho já ajudou a gerar R$\u00a0250\u00a0mil em faturamento para clínicas.',
        tags: ['n8n', 'APIs REST', 'Webhooks', 'Agentes de IA'],
        links: {},
      },
      {
        title: 'Infraestrutura em VPS para clientes',
        label: 'Aurum Labs',
        description:
          'Da subida do servidor à operação diária: VPS Linux com stacks em Docker Swarm geridas pelo Portainer e Traefik como proxy reverso. Arquitetura e processos documentados, com ponto de contato técnico direto com clientes e parceiros.',
        tags: ['Linux', 'Docker Swarm', 'Portainer', 'Traefik'],
        links: {},
      },
    ],
    analytics: {
      kicker: '-- análise de dados',
      title: 'Análise de dados',
      intro: 'Painéis, relatórios e consultas SQL publicados no Maven Showcase.',
      profileLink: 'Ver perfil no Maven Showcase',
      items: [
        {
          title: 'Coffee Shop Sales',
          description: 'Dashboard interativo para explorar e analisar as vendas de uma cafeteria.',
          tool: 'Excel',
          href: analyticsLinks.coffeeShop,
        },
        {
          title: 'Maven Toy Stores',
          description: 'Relatório interativo de KPIs de lojas de brinquedos: métricas-chave, tendências gerais e análises adicionais.',
          tool: 'Power BI',
          href: analyticsLinks.toyStores,
        },
        {
          title: 'Harry Potter Movie Scripts',
          description: 'Insights sobre os 8 filmes da saga Harry Potter, com curiosidades sobre o universo mágico.',
          tool: 'Power BI',
          href: analyticsLinks.harryPotter,
        },
        {
          title: 'Restaurant Order Analysis',
          description: 'Organização dos dados e busca de insights sobre os pedidos e os itens do cardápio de um restaurante.',
          tool: 'MySQL',
          href: analyticsLinks.restaurant,
        },
      ],
    },
  },

  contact: {
    text: 'Estou aberto a estágio ou posição júnior em dados, e a conversar sobre projetos de infraestrutura e automação. O e-mail é o jeito mais rápido de falar comigo.',
    emailButton: 'Enviar e-mail',
  },

  banner: {
    study: 'Ciência da Computação · UVA',
  },
};
