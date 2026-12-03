# Guia de manutenção

Como rodar, editar e publicar o portfólio. Site de uma página, em português (`/`) e inglês (`/en/`), feito com [Astro](https://astro.build) e Tailwind CSS, sem backend: o contato é por e-mail (`mailto:`).

## Requisitos

- Node.js 22.23 ou mais novo. O projeto usa o 26 (veja `.nvmrc`).
- npm (vem com o Node).

## Rodar no computador

```bash
npm install
```

```bash
npm run dev
```

O site abre em `http://localhost:4321` e recarrega sozinho quando você salva um arquivo.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site final em `dist/` |
| `npm run preview` | Serve o `dist/` para conferir o build |
| `npm run check` | Checagem de tipos (pega erro de digitação nos textos) |
| `node scripts/build-logo.mjs` | Regera a logo e os ícones a partir de `assets/Ducky.png` |

## Editar os textos

Todo texto que aparece no site fica em dois arquivos, um por idioma. Os componentes não têm texto fixo.

- `src/content/pt.ts` — versão em português.
- `src/content/en.ts` — versão em inglês (use inglês britânico: "optimise", "modelling").
- `src/content/shared.ts` — o que é igual nos dois idiomas: e-mail, LinkedIn e GitHub, links dos projetos, links do Maven Showcase e caminho dos PDFs.

Os dois arquivos de idioma têm a mesma estrutura. Ao mudar um, mude o outro. Se faltar um campo, o `npm run check` avisa.

**Placeholders:** um valor como `'{{PREENCHER: link do projeto}}'` aparece destacado em amarelo no `npm run dev`, some do site publicado e gera um aviso no `npm run build`. Use quando ainda não tiver a informação.

### Projetos

Ficam em `projects.items`. O primeiro da lista é o destaque (ocupa a largura toda). Para adicionar um, copie um bloco existente nos dois arquivos de idioma e ajuste:

- `label`: linha pequena acima do título (contexto e status).
- `inProgress: true`: bolinha amarela de "em andamento".
- `tags`: tecnologias.
- `links: { github: '...', demo: '...' }`: os dois são opcionais. Guarde as URLs em `projectLinks` no `shared.ts`.
- `privateRepo: true`: mostra "Repositório privado" no lugar do link (como no TCC).
- `image` (opcional): coloque a imagem em `src/assets/projects/`, importe no topo do arquivo de conteúdo e preencha `image: { src: minhaImagem, alt: 'descrição da imagem' }`.

### Análise de dados (Maven Showcase)

O bloco abaixo dos projetos lista os trabalhos publicados no Maven Showcase. Os textos ficam em `projects.analytics` (nos dois idiomas) e os links em `analyticsLinks` no `shared.ts`. Para incluir um novo, copie o link da página do projeto no Maven e acrescente um item com título, descrição de uma linha e ferramenta principal.

### Stack

Fica em `stack.groups`. O ícone é opcional e vem do [Simple Icons](https://icon-sets.iconify.design/simple-icons/): `icon: 'simple-icons:postgresql'`. Sem ícone, a ferramenta aparece só com o nome. O grupo com `learning: true` ("Em estudo") tem borda tracejada.

### Redes

Em `profiles`, no `shared.ts`. Os ícones são do [Tabler](https://icon-sets.iconify.design/tabler/) (`tabler:brand-linkedin`). Uma rede nova aparece no Sobre e no Contato.

## Trocar os currículos

Substitua os arquivos mantendo os nomes:

- `public/cv/cv-pt.pdf`
- `public/cv/cv-en.pdf`

Os PDFs ficam públicos no site (inclusive o telefone). Guarde também a versão nova em `assets/`, que é a fonte usada para escrever os textos.

## Trocar a logo

Substitua `assets/Ducky.png` (quadrada, com pelo menos 1024 px) e rode:

```bash
node scripts/build-logo.mjs
```

O script gera a logo do site (`src/assets/brand/logo.png`) e os ícones em `public/` (favicon, ícone da tela inicial do celular). As imagens de compartilhamento (`/og/pt.png` e `/og/en.png`) são refeitas sozinhas a cada build.

## Cores

As cores são tokens em `src/styles/global.css`: `accent` (#fca621), `ink` (#141414) e `cream` (#f0eee6), mais opacidades e tons de cinza derivados do `ink`. Nos componentes, use sempre os tokens (`text-accent`, `bg-ink`, `text-cream/70`), nunca o hex. Onde o CSS não chega (cor da barra do navegador e imagens de compartilhamento), as cores vêm de `src/lib/tokens.ts`.

Regras: botão amarelo sempre com texto escuro; texto amarelo só sobre fundo escuro; amarelo só como destaque.

## Publicar no GitHub Pages

O arquivo `.github/workflows/deploy.yml` publica o site a cada push na branch `main`. Ele instala as dependências, roda a checagem de tipos, gera o build e publica. Se a checagem falhar, nada é publicado e o site no ar continua como estava.

### Primeira vez

1. No GitHub, crie um repositório **público** chamado `Loureiroa.github.io`, vazio (sem README, sem `.gitignore`).
2. No terminal, dentro da pasta do projeto, envie o código. Os comandos estão logo abaixo destes passos.
3. No repositório, abra **Settings → Pages → Build and deployment** e escolha **Source: GitHub Actions**.
4. Abra a aba **Actions**. Se a primeira execução falhou porque o Pages ainda não estava ativo, abra a execução e clique em **Re-run all jobs**.
5. Quando ficar verde, o site está em `https://loureiroa.github.io`.

Comandos do passo 2:

```bash
git add .
```

```bash
git commit -m "Add portfolio site"
```

```bash
git remote add origin https://github.com/Loureiroa/Loureiroa.github.io.git
```

```bash
git push -u origin main
```

### No dia a dia

Edite, confira com `npm run dev`, faça o commit e o push. Em um ou dois minutos o site atualiza. Para publicar de novo sem mudar nada, use **Actions → Deploy to GitHub Pages → Run workflow**.

### Outro nome de repositório

Se o repositório tiver outro nome (por exemplo `portfolio`), o site fica em `https://loureiroa.github.io/portfolio/`. O workflow detecta esse caminho sozinho; não precisa mudar nada no código.

## Domínio próprio (para depois)

O site funciona com um domínio seu (por exemplo `seudominio.com`) sem mudar código.

1. **Verifique o domínio no GitHub** (recomendado, evita que alguém use o seu domínio em outro repositório): na sua conta, **Settings → Pages → Add a domain**. O GitHub pede um registro TXT no DNS.
2. **Configure o DNS** no site onde comprou o domínio:
   - Domínio raiz (`seudominio.com`): quatro registros `A` apontando para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`. Opcional, para IPv6: registros `AAAA` para `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153` e `2606:50c0:8003::153`.
   - Subdomínio `www`: um registro `CNAME` apontando para `loureiroa.github.io`.
3. **No repositório**, em **Settings → Pages → Custom domain**, digite `seudominio.com` e salve. Quando a checagem de DNS passar, marque **Enforce HTTPS**. A propagação do DNS pode levar algumas horas.
4. **Publique de novo** (**Actions → Deploy to GitHub Pages → Run workflow**). O workflow pega o domínio novo sozinho e atualiza o endereço canônico, o sitemap e as imagens de compartilhamento.

Com o deploy por GitHub Actions, não é preciso criar arquivo `CNAME`. Depois, atualize o link do site no LinkedIn e nos currículos.

## Vercel (alternativa)

O projeto também roda na Vercel sem mudanças:

1. Em [vercel.com](https://vercel.com), importe o repositório. A Vercel reconhece o Astro (build `npm run build`, saída `dist`).
2. Em **Settings → Environment Variables**, crie `SITE_URL` com o endereço final do site (por exemplo `https://seudominio.com`). Deixe `BASE_PATH` sem definir.
3. Faça o deploy. O domínio próprio é configurado em **Settings → Domains**.

Mantenha só um endereço como oficial. Se o site ficar no ar no GitHub Pages e na Vercel ao mesmo tempo, cada um vai se declarar o endereço canônico.

## Variáveis de build

| Variável | Padrão | Para que serve |
|---|---|---|
| `SITE_URL` | `https://loureiroa.github.io` | Endereço público do site. Usado no canônico, no sitemap, no `hreflang` e nas imagens de compartilhamento. |
| `BASE_PATH` | `/` | Subpasta do site, quando ele não fica na raiz do domínio (ex.: `/portfolio`). |

No GitHub Pages as duas são preenchidas pelo workflow. Para testar localmente: `SITE_URL=https://seudominio.com npm run build`.

## Antes de publicar

- `npm run check` — sem erros de tipo.
- `npm run build` — sem avisos de placeholder.
- `npm run preview` — confira o site em `http://localhost:4321`, nos dois idiomas.

## Estrutura

```
.github/workflows/deploy.yml   publicação no GitHub Pages
assets/                        originais: currículos e logo
public/cv/                     currículos publicados
public/                        favicon, ícones e manifest
scripts/build-logo.mjs         gera logo e ícones a partir de assets/Ducky.png
src/content/                   todos os textos (pt.ts, en.ts) e dados comuns (shared.ts)
src/components/                seções e peças da página
src/layouts/BaseLayout.astro   estrutura da página, fontes e animação de entrada
src/lib/                       idiomas e rotas, links, placeholders, imagens de compartilhamento
src/pages/                     páginas (/ e /en/), imagens OG e robots.txt
src/styles/global.css          tokens de cor e estilos base
```
