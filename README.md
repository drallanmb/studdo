# Studdo

Produto educacional em pt-BR: um tutor que ensina a criança a pensar em vez de entregar a
resposta. Estética neobrutalista pastel — contorno de 3px em tinta, sombra sólida sem blur.

## Estrutura

Monorepo com workspaces npm.

| Onde | O que é |
|---|---|
| `src/` | O app Next.js — landing (`/`), tutor (`/tutor`) e vitrine do design system (`/ui`) |
| `packages/studdo-ui` | `@studdo/ui` — **a fonte de verdade do design system**: tokens, componentes e docs |
| `design.md` | A referência escrita do sistema |
| `docs/brand/` | Material de marca (identidade verbal) |
| `public/mascote/` | O elenco: Tud, a turminha e os objetos |

Os valores de design vivem em `packages/studdo-ui/src/tokens.css`, como `--sd-*`. O
`src/app/globals.css` **não declara valor nenhum** — só mapeia esses tokens para os utilitários
do Tailwind. Se um hex aparecer no app, ele já divergiu do pacote.

## Stack

- Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4
- Componentes server-side por padrão; estado local só onde há interação
- Tipografia: Baloo 2 (display) e Nunito (corpo), via Google Fonts

## Rodar localmente

```bash
npm install
npm run dev
```

O pacote precisa estar construído para o app resolver `@studdo/ui`:

```bash
npm run build --workspace @studdo/ui
```

## Verificação

```bash
npx tsc --noEmit
```

## Marca

O mascote é o **Tud**, um leão — ele pergunta, não entrega. O elenco aprovado está em
`public/mascote/elenco/` e listado em `public/mascote/elenco.html`. A arte é raster, sem versão
vetorial. Mascotes anteriores (Sunny, o sol; Lumi, a coruja) são legado a substituir.
