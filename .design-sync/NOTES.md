# design-sync — notas do repositório

## O que este repositório é

Um app Next.js 16, não uma biblioteca. O pacote sincronizado, `packages/studdo-ui`
(`@studdo/ui`), foi **extraído** em 27/08/2026 a partir da anatomia já especificada em
`design.md §7`. Antes disso não havia o que sincronizar: 15 dos 20 componentes do app não
aceitavam prop nenhuma — eram seções de página com copy fixa.

## Build e ambiente

- Workspace npm (`workspaces: ["packages/*"]`). `--node-modules` aponta para a **raiz** do
  repo: o React é hoisted para lá, `packages/studdo-ui/node_modules` não tem.
- Build da biblioteca: `npm run build -w @studdo/ui` (tsc + `copy-css.mjs`). Sem bundler —
  o conversor empacota a partir do `dist/`.
- Entry: `--entry ./packages/studdo-ui/dist/index.js`.
- Playwright: o cache da máquina tem chromium **1234**; a versão que casa é
  **playwright 1.62.1**. Instalada em `.ds-sync/`, não no repo.
- `git` recusa operar aqui por *dubious ownership* (o `.git` é de outro usuário). Prefixe
  todo comando com `-c safe.directory=<caminho do repo>`.
- Heredoc no shell deste ambiente quebra com conteúdo JSX/aspas. Para gerar arquivos, escreva
  um script `.py` com a ferramenta de escrita e execute-o.

## Decisões que custaram uma iteração cada

- **CSS achatado, sem `@import` relativo.** `dist/styles.css` sai com os tokens embutidos.
  A primeira tentativa deixou `@import "./tokens.css"` e o validate reprovou com
  `[CSS_IMPORT_MISSING]` — o conversor achata a árvore e o caminho relativo morre.
- **Componente carrega a própria fonte.** Depender do wrapper `.sd-root` fazia todo
  componente solto herdar a serifada do navegador. O agente de design solta componentes em
  qualquer lugar, sem wrapper. Regra no topo do `styles.css`.
- **`font: inherit` é armadilha.** Estava em `.sd-btn` e `.sd-tab` para zerar o estilo nativo
  do `<button>`, mas o shorthand **reseta o `font-family`** e vem depois na cascata. Trocado
  por `font-family: var(--sd-font-body)` + `font-style: inherit`.
- **Webfontes.** "Arial Rounded MT Bold" e "Trebuchet MS" são fontes de sistema e não existem
  no runtime do agente — tudo renderizava serifado. Substituídas por **Baloo 2** (display) e
  **Nunito** (corpo), via `@import` do Google Fonts no topo do `tokens.css`. Decisão aprovada
  pelo usuário em 27/08/2026. O `[FONT_REMOTE]` resultante é informativo.
- **`cfg.overrides.Button = {cardMode: "column"}`** — a célula `Desabilitado` transbordava a
  largura da grade.
- **`[OUT_UNSAFE]`**: não crie arquivos dentro de `ds-bundle/`. Um build interrompido apaga o
  marcador e o conversor passa a recusar o diretório; a saída é `rm -rf ds-bundle` e refazer.

## Known render warns

- `[FONT_REMOTE]` — esperado e permanente, pelas webfontes do Google Fonts.

## Riscos de re-sync

- **As webfontes são remotas.** Se o Google Fonts ficar inacessível no runtime, tudo cai para
  o fallback de sistema. Não há woff2 embarcado; embarcar é uma melhoria pendente.
- **Os previews em `.design-sync/previews/` têm copy em pt-BR escrita à mão.** Se a API de um
  componente mudar, eles compilam mas podem ficar desatualizados — confira as props contra o
  `.d.ts` novo antes de confiar.
- **`design.md §7` é a fonte da anatomia.** Se ele mudar e a biblioteca não acompanhar, os
  dois divergem em silêncio: nada no pipeline compara os dois.
- **A rota `/ui` do app é prova de renderização**, não página de produto. Se alguém a apagar,
  some a verificação visual fora do bundle.
- O elenco de personagens (`public/mascote/`) **não** entra na sincronização — é PNG 2K, não
  componente. Se um dia virar componente de ilustração, precisa entrar na biblioteca antes.

## Fundacoes (adicionadas em 27/08/2026)

Cinco componentes documentam o sistema e aparecem no painel sob o grupo **Fundamentos**:
`Cores`, `Tipografia`, `Elevacao`, `Anatomia`, `Graficos`. Sao cartoes de documentacao, nao
pecas de montagem — o agrupamento vem do frontmatter `category: Fundamentos` nos arquivos
`packages/studdo-ui/docs/<Nome>.md`.

Eles vivem no bundle como qualquer outro export (`window.StuddoUI.Cores` existe). Foi uma
escolha: o painel so monta cartao a partir de componente, entao documentar visualmente exige
que sejam componentes. Cada um usa `cardMode: single` com `primaryStory: Fundacao`.

- **`tokensGlob` e relativo ao CWD, nao ao pacote** — e `copyTokens` so age quando `tokensPkg`
  tambem esta definido; sozinho o glob e ignorado em silencio e `tokens/` sai vazio. A
  combinacao que funciona aqui: `tokensPkg: "@studdo/ui"` (o workspace o expoe em
  `node_modules`) + `tokensGlob: "dist/tokens.css"` relativo a esse pacote.
- **`guidelinesGlob`** aponta para `docs/guides/**/*.md`. O default tambem varreria `docs/*.md`,
  que aqui sao os arquivos de `category` — por isso o glob e explicito.
- Fixar `viewport` num cartao `single` deixa sobra de branco se o conteudo for menor. Omitir
  deixa auto-dimensionar, que e o certo para cartao de documentacao.
- Depois de mudar `cfg.overrides`, rodar `preview-rebuild.mjs` direto falha com
  `[CONFIG_STALE]`: e preciso um `package-build.mjs` completo antes, que re-carimba as chaves.
