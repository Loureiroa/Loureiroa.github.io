<p align="center">
  <a href="https://loureiroa.github.io/en/">
    <img src="https://loureiroa.github.io/og/en.png" alt="Arthur Loureiro, Data &amp; Automation" width="720">
  </a>
</p>

# Arthur Loureiro · Data & Automation

**[loureiroa.github.io](https://loureiroa.github.io)** · [Português](https://loureiroa.github.io) · [English](https://loureiroa.github.io/en/)

English · [Português](#português)

Source code of my personal portfolio. I work with Python and PostgreSQL data pipelines, dimensional modelling, and AI and automation infrastructure at Aurum Labs.

## On the site

- **About:** background, what I am doing now, and my CV in Portuguese and English.
- **Stack:** the tools I use at work and in my projects, plus what I am learning.
- **Projects:** my Computer Science capstone, personal data engineering projects ([crypto-data-lake](https://github.com/Loureiroa/crypto-data-lake), [Weather_ETL](https://github.com/Loureiroa/Weather_ETL)), anonymised client work at Aurum Labs and data analysis projects on [Maven Showcase](https://mavenshowcase.com/profile/484193f0-0011-703b-17a2-e87d924549a9).
- **Contact:** email, [LinkedIn](https://www.linkedin.com/in/loureiro09/) and GitHub.

## How it is built

- **Static and light:** [Astro](https://astro.build) with TypeScript and Tailwind CSS. No backend and no tracking.
- **Bilingual:** Portuguese at `/` and English at `/en/`. The language switch keeps you in the same section, and every visible text lives in two content files.
- **Accessible and fast:** semantic HTML, full keyboard navigation and support for reduced motion. Lighthouse scores 100 in every category, on mobile and desktop.
- **Search and sharing:** `hreflang`, sitemap, JSON-LD `Person` and Open Graph images generated at build time from the site content.
- **Deployment:** GitHub Actions type-checks, builds and publishes to GitHub Pages on every push to `main`.

## Running it locally

Requires Node.js 22.23 or newer.

```bash
npm install
npm run dev
```

The maintenance guide (in Portuguese) explains how to edit the texts, swap the CVs, publish and add a custom domain: [docs/MANUTENCAO.md](docs/MANUTENCAO.md).

## Credits

Fonts: IBM Plex Sans and IBM Plex Mono (SIL Open Font License). Icons: [Simple Icons](https://simpleicons.org) (CC0) and [Tabler Icons](https://tabler.io/icons) (MIT).

---

## Português

Código-fonte do meu portfólio pessoal. Trabalho com pipelines de dados em Python e PostgreSQL, modelagem dimensional e infraestrutura de IA e automação na Aurum Labs.

**Site:** [loureiroa.github.io](https://loureiroa.github.io) (em inglês: [/en/](https://loureiroa.github.io/en/))

- **No site:** Sobre (com os currículos em PT e EN), Stack, Projetos (TCC, projetos pessoais de engenharia de dados, trabalhos para clientes da Aurum Labs anonimizados e análises de dados no Maven Showcase) e Contato.
- **Como é feito:** Astro, TypeScript e Tailwind CSS, sem backend e sem rastreamento. Bilíngue, acessível (HTML semântico, navegação por teclado, respeito a movimento reduzido) e com Lighthouse 100 em todas as categorias. Publicado no GitHub Pages pelo GitHub Actions a cada push na `main`.
- **Rodar no computador:** `npm install` e `npm run dev` (Node.js 22.23 ou mais novo).
- **Manutenção:** o [guia de manutenção](docs/MANUTENCAO.md) explica como editar os textos, trocar os currículos, publicar e configurar um domínio próprio.
