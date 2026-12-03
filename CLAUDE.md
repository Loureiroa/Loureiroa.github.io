# Portfólio pessoal — Arthur Loureiro

## Contexto

Portfólio de página única para recrutadores, empresas e clientes, no Brasil e no exterior (principalmente Irlanda).

- **Posicionamento:** Engenharia de Dados e Infraestrutura. Trabalha com IA e automação na Aurum Labs.
- **Título exibido:** "Dados & Automação" (PT) / "Data & Automation" (EN).
- **Fonte de conteúdo:** os dois currículos em `assets/` (`Curriculo_Arthur_Loureiro.pdf` e `Resume_Arthur_Loureiro_EN.pdf`). No site eles ficam em `public/cv/cv-pt.pdf` e `public/cv/cv-en.pdf`.
- **Logo:** `assets/Ducky.png` (pato de borracha de óculos, em círculo laranja). É PNG sem transparência; as versões do site são geradas a partir dele.
- **Stack técnica:** Astro (saída estática, TypeScript), Tailwind CSS, sem backend (e-mail via `mailto:`). Deploy no GitHub Pages via GitHub Actions, compatível com Vercel.
- **Idiomas:** PT em `/`, EN em `/en/`. Sem redirecionamento automático pelo idioma do navegador. O botão de idioma leva à mesma seção na outra versão.

## Decisões aprovadas (Fase 0)

- Nome exibido: **Arthur Loureiro**.
- Não usar "cofundador" até o Arthur confirmar (os currículos não dizem isso).
- TCC sem text-to-SQL e sem Streamlit até o Arthur confirmar que existem (os currículos não citam; o painel está "planejado").
- Botões de currículo: "Currículo (PT)" / "CV (EN)" no site PT; "CV (Portuguese)" / "CV (English)" no site EN. Na Irlanda se diz "CV", não "résumé".
- Status do hero: "graduando em Ciência da Computação e entregando infraestrutura de IA e automação na Aurum Labs".
- Repositório previsto: `Loureiroa.github.io` (base `/`).
- Os PDFs dos currículos entram como estão (com telefone).
- Cabeçalho sem logo: só o nome, encostado no canto esquerdo (barra de largura total). A logo aparece grande no Sobre, ao lado do nome, e pequena no rodapé e no favicon.
- Redes: só LinkedIn e GitHub. Sem Instagram.
- Cidadão da UE (Portugal), confirmado pelo Arthur: aparece no Sobre, junto com Rio de Janeiro. Os currículos ainda não dizem isso.
- Streamlit fica em "Em estudo" (confirmado pelo Arthur). Continua fora do TCC.
- Repositório do TCC é privado: o card mostra "Repositório privado" em vez de link. crypto-data-lake e Weather_ETL linkam para o GitHub.
- Projetos de análise de dados (Maven Showcase) ficam num bloco compacto abaixo dos cards de projetos, com link para cada projeto e para o perfil. Títulos e descrições saem do que está publicado no Maven.

## Regras de conteúdo

- **Não inventar nada.** Experiências, números, tecnologias e projetos saem dos currículos ou do que o Arthur disser explicitamente. Se faltar algo, usar `{{PREENCHER: ...}}` e avisar.
- **Divergência entre currículo PT e EN:** reportar e esperar decisão. Não escolher sozinho.
- **Clientes sempre anonimizados.** Escrever o segmento ("clínicas"), nunca o nome do cliente, salvo autorização explícita.
- **Fonte única dos textos:** todo texto visível fica em `src/content/pt.ts` e `src/content/en.ts`. Componentes não têm texto fixo.
- **Inglês britânico** na versão EN ("optimise", "organisation", "modelling", "analyse").
- **Links externos:** `target="_blank"` e `rel="noopener noreferrer"`.

## Paleta (somente estas cores)

| Token | Hex | Uso |
|---|---|---|
| `accent` | #fca621 | Destaques, botões, links, ícones, item ativo do menu |
| `ink` | #141414 | Fundo principal |
| `cream` | #f0eee6 | Textos e fundos alternativos |

- Tema escuro: fundo `ink`, texto `cream`.
- Botão amarelo sempre com texto `ink`. Nunca texto `cream` sobre `accent`.
- Texto amarelo só sobre fundo escuro. Nunca amarelo sobre `cream`.
- O amarelo é acento: no máximo cerca de 10% da tela.
- Derivações permitidas: opacidades das três cores e tons de cinza derivados de `ink` (cards e bordas).
- Cores só como tokens (variáveis CSS / Tailwind). Nada de hex solto em componentes.
- A logo é imagem e mantém as cores originais; a regra de tokens vale para a interface.

## Qualidade

- Mobile-first. Testar em 360, 768, 1280 e 1920 px.
- Acessibilidade: HTML semântico, contraste AA, foco visível, navegação por teclado, `aria-label` nos ícones de redes, `lang` correto, link "Pular para o conteúdo", um único `h1`.
- SEO: título e descrição por idioma, Open Graph (1200 × 630), `hreflang` PT↔EN, sitemap, robots, JSON-LD `Person`.
- Lighthouse ≥ 95 em todas as categorias. Fontes sem bloquear renderização. Respeitar `prefers-reduced-motion`.

## Como trabalhar

- Falar com o Arthur em português. Código e commits em inglês.
- Trabalhar por fases. Ao fim de cada fase: rodar o build, tirar screenshots nas larguras de teste, mostrar e esperar "ok".

## Estrutura

- `src/content/pt.ts`, `src/content/en.ts`: todo o texto visível, por idioma.
- `src/content/shared.ts`: dados iguais nos dois idiomas (e-mail, perfis, links de projetos, links do Maven Showcase, PDFs).
- `src/content/types.ts`: formato do conteúdo.
- Placeholders `{{PREENCHER: ...}}` aparecem destacados no `dev`, somem do build de produção e geram aviso no `build` (`src/lib/placeholder.ts`).
- `src/lib/i18n.ts`: rotas, `withBase()` e mapeamento de âncoras PT↔EN (o botão de idioma mantém a seção).
- `src/lib/tokens.ts`: cores para onde o CSS não chega (meta theme-color, imagens geradas).
- `src/styles/global.css`: tokens do Tailwind v4 (`@theme`). A paleta padrão do Tailwind está desligada.
- `scripts/build-logo.mjs`: gera `src/assets/brand/logo.png` (círculo transparente) e os ícones em `public/` (`favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) a partir de `assets/Ducky.png`.
- `src/components/Seo.astro`: título, descrição, canonical, `hreflang`, Open Graph, Twitter e JSON-LD `Person`.
- `src/pages/og/[locale].png.ts` + `src/lib/og.ts`: imagens de compartilhamento (1200 × 630) geradas no build a partir do conteúdo. O texto vira vetor com as fontes do site (opentype.js 1.3.4; a 2.0 gera coordenadas inválidas em glifos da Plex Mono).
- `src/pages/robots.txt.ts` e `@astrojs/sitemap`: robots e sitemap com alternâncias PT↔EN, usando `SITE_URL`/`BASE_PATH`.
- Animação de entrada: atributo `data-reveal` + script em `BaseLayout.astro`. Só age com JS ativo e sem `prefers-reduced-motion`; o Sobre (hero) não anima, para não atrasar o LCP.
- Fontes: IBM Plex Sans (400/600) e IBM Plex Mono (400/500), subset latin, via API de fontes do Astro (`astro.config.mjs`).
- Ícones: `astro-icon` com Simple Icons (tecnologias) e Tabler (interface e redes).
- `src/pages/banner/[locale].png.ts` + `src/lib/banner.ts`: capa do README do perfil do GitHub (`/banner/pt.png` e `/banner/en.png`, 1760 × 480, exibida pela metade). Gerada no build a partir do nome, do `jobTitle`, da empresa e de `banner.study`; o README do perfil (repositório `Loureiroa/Loureiroa`) aponta para essas URLs.
- `src/components/AnalyticsBlock.astro`: bloco "Análise de dados" (Maven Showcase) dentro de Projetos.
- Deploy: `.github/workflows/deploy.yml` (push em `main` → `npm ci`, `check`, `build`, GitHub Pages). `SITE_URL` e `BASE_PATH` vêm do `actions/configure-pages`, então domínio próprio e repositório com outro nome funcionam sem mudar código. Valores vazios contam como não definidos (`astro.config.mjs`). Node em `.nvmrc` (26); mínimo 22.23.
- `README.md`: apresentação pública do repositório (EN, com resumo em PT). `docs/MANUTENCAO.md` (em português): como rodar, editar textos, trocar currículos e logo, publicar, domínio próprio e Vercel.

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala as dependências |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site estático em `dist/` |
| `npm run preview` | Serve o `dist/` em `http://localhost:4321` |
| `npm run check` | Checagem de tipos do Astro |
| `node scripts/build-logo.mjs` | Regera a logo a partir de `assets/Ducky.png` |

Variáveis de build: `SITE_URL` (padrão `https://loureiroa.github.io`) e `BASE_PATH` (padrão `/`).
