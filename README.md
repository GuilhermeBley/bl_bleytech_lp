# BleyTech — landing page

Site institucional da **BleyTech** (Guilherme Camargo Bley LTDA): desenvolvimento de software sob medida, integrações, cloud e suporte em TI.

## Stack

- TypeScript 7 · React 19 · Vite 8
- shadcn/ui (Radix) · Tailwind CSS 4
- Yarn 4 (via Corepack)
- Deploy: Azure Static Web Apps (GitHub Actions)

## Rodando localmente

```bash
corepack enable
yarn install
yarn dev        # http://localhost:5173
yarn build      # typecheck + build em dist/
yarn preview    # serve o build
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Todos os textos, contatos, serviços, FAQ | `src/content/site.ts` |
| Cores e fontes (tokens da marca) | `src/index.css` |
| Logo em componente | `src/components/brand/logo.tsx` |
| Seções da página | `src/components/sections/*` |
| SEO (title, description, Open Graph, JSON-LD) | `index.html` |

## Marca

Arquivos prontos para uso fora do site (redes sociais, assinatura de e-mail, propostas):

- `public/brand/bleytech-mark.svg`: símbolo (também usado como favicon)
- `public/brand/bleytech-logo-light.svg`: logo horizontal para fundo claro
- `public/brand/bleytech-logo-dark.svg`: logo horizontal para fundo escuro
- `public/og-image.png`: imagem de compartilhamento (1200×630)

Cores: azul `#2F5BF5`, ciano `#22C3E6`, navy `#0B1122`. Fontes: Space Grotesk (títulos), Inter (texto), JetBrains Mono (detalhes).

## Deploy (Azure Static Web Apps)

1. Crie um recurso **Static Web App** no Azure (plano Free atende).
2. Em *Manage deployment token*, copie o token e salve como secret `AZURE_STATIC_WEB_APPS_API_TOKEN` no repositório do GitHub.
3. Cada push na `main` builda e publica `dist/`. PRs geram ambientes de preview.

Cabeçalhos de segurança, cache e fallback de SPA ficam em `public/staticwebapp.config.json`.
