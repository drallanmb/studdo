# Design System — Studdo

Sistema neobrutalista pastel para produto educacional em pt-BR.

> **Fonte de verdade desde 27/08/2026: `packages/studdo-ui`.** Os valores vivem em
> `packages/studdo-ui/src/tokens.css`, como `--sd-*`. O `src/app/globals.css` não declara valor
> nenhum — só mapeia esses tokens para os utilitários do Tailwind. Este documento descreve o
> sistema; o pacote o implementa. Se os dois divergirem, o pacote está certo.

Regra geral: **contorno preto + sombra sólida deslocada, zero blur**. Se um elemento não tem
borda e sombra dura, ele não pertence a este sistema.

---

## 1. Princípios

1. **Tátil antes de bonito.** Todo alvo clicável parece um botão físico: borda 3px, sombra
   dura, e ele se move quando você toca. Nada de sombra difusa, nada de gradiente decorativo.
2. **Amarelo é ação, não fundo.** `#f2c46b` marca o que o usuário deve fazer ou olhar. Fundo
   é creme; amarelo aplicado em área grande perde a função.
3. **Duas gorduras de fonte.** 800 no display, 900 e 700 no corpo. Sem peso intermediário.
4. **Densidade infantil, não infantilizada.** Texto grande, alvo de 44px, mas sem excesso de
   ornamento — a hierarquia é feita por peso e contorno, não por cor extra.

---

## 2. Cores

### Tokens definidos (`:root` em `globals.css`)

| Token CSS | Valor | Utilitário Tailwind | Uso real |
|---|---|---|---|
| `--sd-yellow` | `#f2c46b` | `bg-solar` `text-solar` | CTA primário, destaque, estado selecionado |
| `--sd-yellow-soft` | `#fbe7c2` | `bg-solar-soft` | Faixas de seção, hover de item de menu |
| `--sd-cream` | `#fffcf4` | `bg-background` | Fundo do `body` e de seções neutras |
| `--sd-ink` | `#4a3220` | `border-ink` `text-ink` `bg-ink` | **Toda** borda, todo texto, toda sombra |
| `--sd-muted` | `#7a6650` | `text-muted-ink` | Texto de apoio, kickers, legendas |
| `--sd-coral` | `#ff6b4a` | `bg-coral` | Alerta, encerrar sessão, contador de progresso |
| `--sd-sky` | `#5bd6ff` | `bg-sky-pop` | Resposta do aluno, cards secundários, feedback |
| `--sd-purple` | `#6d4aff` | `bg-purple-pop` `outline-purple-pop` | **Anel de foco** + gráficos de dashboard |
| `--sd-white` | `#ffffff` | — (usa-se `bg-white`) | Superfície de card |
| `--sd-shadow-md` | `5px 5px 0 var(--sd-ink)` | — (só em `.tactile`) | Elevação padrão |

> **Paleta migrada para pastel (decisão de 26/08/2026).** Os cinco tokens acima mudaram de
> valor para acompanhar o mascote Tud: o amarelo saiu de `#ffd60a` (quase neon) para `#f2c46b`,
> o tom do corpo do leão, e a tinta saiu do quase-preto `#231f20` para `#4a3220`, o marrom do
> contorno dele. O soft, o creme e o muted acompanharam por coerência de família — sem isso o
> amarelo frio antigo brigava com o mel. Coral, azul e roxo ficaram como estavam, por decisão
> explícita. Contraste verificado (WCAG): tinta sobre creme 11,6:1 e sobre mel 7,3:1, ambos acima de AA.

### Tons lavanda — agora com token

Eram cinco valores hardcoded sem nome. O pacote declarou quatro; os componentes da landing ainda
usam o hex cru e precisam passar para o utilitário.

| Token | Valor | Utilitário | Onde |
|---|---|---|---|
| `--sd-lav-50` | `#f7f4ff` | `bg-lav-50` | Superfície do chat no hero |
| `--sd-lav-100` | `#f1edff` | `bg-lav-100` | Fundo da seção FAQ |
| `--sd-lav-200` | `#d8c9ff` | `bg-lav-200` | Terceiro card de método |
| `--sd-lav-300` | `#c9b9ff` | `bg-lav-300` | Card "Para escolas" |

> ~~**Sobrou um sem token: `#faf8ef`**, o creme quente do log do tutor.~~ **Resolvido.**
> Nenhuma das duas saídas previstas serviu: o balão do tutor é branco, e branco sobre creme
> só aparece pela borda. O log passou a `--sd-lav-50`, que já era o fundo de conversa do hero
> da home — então as duas telas de chat do produto usam agora a mesma superfície, que era o
> ponto. O hex morreu.

### Regras de aplicação

- Borda: **sempre** `border-ink`. Não existe borda colorida no sistema.
- Texto sobre amarelo / azul / lavanda: sempre `ink`. Texto sobre `ink` ou `purple-pop`: branco.
- Opacidade só como exceção pontual (`text-ink/75`, `text-white/70`) — prefira `text-muted-ink`.
- Nunca gradiente, com uma exceção deliberada: o fundo do hero
  `linear-gradient(135deg,#fffcf4 0%,#fdeec2 48%,#f1edff 100%)`. Não replicar em outras seções.

---

## 3. Tipografia

```css
--sd-font-display: "Baloo 2", "Arial Rounded MT Bold", "Trebuchet MS", sans-serif;
--sd-font-body: Nunito, "Trebuchet MS", Arial, sans-serif;
```

⚠️ **Armadilha:** `font-sans` no Tailwind aponta para a fonte de **display**, não para o corpo.
O `body` usa `--font-body`. Para texto normal não escreva classe de fonte; para título use
`.font-display`.

```css
.font-display { font-family: var(--sd-font-display); font-weight: 800; letter-spacing: -0.045em; }
```

### Escala observada

| Papel | Tamanho | Line-height | Classe |
|---|---|---|---|
| Hero H1 | 2.5rem → 3.5rem (sm) → 4rem (lg) | `0.98` | `font-display` |
| H2 de seção | `text-4xl` → `text-5xl` (sm); ou 32px → 42px (md) | `1.02` / `none` | `font-display` |
| H3 de card | `text-2xl` / `text-lg` | `tight` | `font-display` |
| Lead | `text-lg` peso 700 | `leading-7` / `leading-8` | `text-muted-ink` |
| Corpo | `text-base` / `text-sm` | `relaxed` | — |
| Kicker | `text-xs` peso 900, caixa alta, `tracking-[0.16em]` | — | `.section-kicker` ou `text-muted-ink` |
| Micro (mockups) | 8–11px | `tight` | **só dentro de telas simuladas** |

Tracking: negativo em display (`-0.045em`, logo `-0.08em`), positivo em caixa alta
(`0.06em`–`0.24em`). Não use tracking em texto corrido.

Regra: **nada abaixo de `text-sm` em conteúdo real.** Os tamanhos 8–11px existem apenas
dentro de mockups de interface desenhados à mão (o "print" do produto), onde não são lidos.

---

## 4. Elevação e contorno — o sistema `.tactile`

```css
.tactile { border: 3px solid var(--sd-ink); box-shadow: 5px 5px 0 var(--sd-ink);
           transition: transform 150ms ease, box-shadow 150ms ease, background 150ms ease; }
.tactile:hover  { transform: translate(-2px,-2px); box-shadow: 7px 7px 0 var(--sd-ink); }
.tactile:active { transform: translate( 3px, 3px); box-shadow: 2px 2px 0 var(--sd-ink); }
```

O deslocamento da sombra é **sempre igual nos dois eixos, blur 0, cor `ink`**.

### Escala de elevação (8 valores existiam; o sistema reconhece 3)

Desde 27/08/2026 há utilitário: `shadow-sd-sm`, `shadow-sd-md` e `shadow-sd-lg`, mapeados no
`@theme inline` do `globals.css` para `--sd-shadow-*`. Antes deles, a única forma de pôr sombra
fora do `.tactile` era escrever o hex cru — que é a origem das 78 ocorrências do item §12.2.

| Nível | Sombra | Quando |
|---|---|---|
| `sm` | `3px 3px 0` | Chip, badge, ícone, item de trilha |
| `md` | `5px 5px 0` | Card, botão, painel de menu (= `.tactile`) |
| `lg` | `8px 8px 0` | Moldura de produto, painel de demo, CTA final |

Exceção única e intencional: `shadow-[4px_4px_0_#6d4aff]` na aba de idade ativa em `AgePaths`
— sombra roxa marca seleção sobre fundo `ink`.

### Espessura de borda

- `3px` — padrão absoluto (93 ocorrências). Card, botão, seção, moldura.
- `2px` — apenas em elementos ≤ 32px: bolinha de status, chip pequeno, trilha de progresso.

---

## 5. Raios

| Raio | Valor | Uso |
|---|---|---|
| `rounded-full` | — | Pílula, avatar, bolinha, barra de progresso |
| `rounded-lg` | 8px | Chip, ícone quadrado, item de menu |
| `rounded-xl` | 12px | **Botão** |
| `rounded-2xl` | 16px | **Card** |
| `rounded-3xl` | 24px | Painel grande |
| `rounded-[1.75rem]` | 28px | Moldura de dispositivo / janela de produto |
| `rounded-[2rem]` | 32px | Bloco de CTA final |

Balões de chat quebram um canto de propósito: `rounded-2xl rounded-tl-none` (tutor) e
`rounded-tr-none` (aluno). Isso é o que identifica quem fala.

---

## 6. Espaçamento, grid e containers

- **Ritmo de seção:** `py-20` (80px) padrão, `py-24` (96px) para seções de abertura/fecho.
- **Padding lateral:** `px-5 sm:px-8`. (Duas seções usam `px-6` — divergência, ver §12.)
- **Gaps:** `gap-2` / `gap-3` dentro de componente; `gap-5` / `gap-7` entre cards;
  `gap-10` / `gap-12` / `gap-16` entre colunas de layout.
- **Containers:** `max-w-[1180px]` (hero, demo), `max-w-[1080px]` (método, recursos),
  `max-w-6xl` (idades, famílias), `max-w-4xl` (FAQ), `max-w-[1040px]` (tutor).
  → Padronizar em **1180 / 1080 / 896** e nada mais.
- **Grid:** sempre `flex`/`grid` com `gap`. Nenhum espaçamento por margem entre irmãos.

### Alvos de toque

Piso de **44px** (`size-11`, `min-h-11`) honrado em toda a UI interativa; CTAs usam
`min-h-12` (48px). Manter — é requisito, não estilo.

### Breakpoints

Além de `sm/md/lg` do Tailwind, use apenas estes quatro: `min-[520px]`, `min-[760px]`,
`min-[900px]`, `min-[1120px]`. O header do tutor carregava 14 arbitrários
(`min-[361px]` … `min-[1280px]`) para revelar rótulos de botão progressivamente; migrou para
os quatro em 27/08/2026, sem perder nenhum estágio de revelação.

Escreva o corte **mobile-first** — `hidden min-[520px]:inline-flex`, não
`max-[519px]:hidden`. Na borda exata o `max-width` falha quando a largura do viewport resolve
fracionária, e o elemento reaparece um pixel antes da hora. Com `min-` isso não acontece, e o
par barra/menu nunca mostra a mesma ação duas vezes.

---

## 7. Componentes (anatomia exata)

### Botão primário
```
tactile inline-flex min-h-12 items-center justify-center rounded-xl bg-solar
px-6 py-3 text-sm font-black uppercase tracking-[0.06em]
```
Secundário: idem com `bg-white`. Inverso: `bg-ink text-white` (CTA final).

### Card
```
rounded-2xl border-[3px] border-ink bg-white p-6 shadow-[5px_5px_0_#4a3220]
```
Hover de card não-clicável: `transition-transform duration-200 hover:-translate-y-1`
(sem mudar a sombra — isso é o `.tactile`, reservado a controles).

### Kicker de seção
```css
.section-kicker /* pílula amarela, borda 2px, sombra 3px, 900, 0.78rem, tracking 0.02em */
/* Caixa baixa desde 27/08/2026. Caixa alta sobrou só no botão, onde marca ação. */
```

### Chip / tag
```
rounded-full border-2 border-ink bg-solar px-4 py-2 font-bold
```

### Barra de progresso
```
h-4 overflow-hidden rounded-full border-[3px] border-ink bg-white
  └ div h-full w-{fração} bg-solar
```

### Aba selecionada (padrão do sistema)
Selecionada levanta e ganha sombra; não-selecionada é branca com hover suave:
```
selecionada:  -translate-x-1 -translate-y-1 bg-solar shadow-[6px_6px_0_#4a3220]
inativa:      bg-white hover:bg-solar-soft
```

### Accordion (FAQ)
`<details>` com `summary` de `min-h-16`; o `+` gira 45° via `group-open:rotate-45`.

### Fundo xadrez
`.checker` — quadriculado amarelo de 20px. Uso reservado: fundo da seção de CTA final.

---

## 8. Estados e foco

| Estado | Tratamento |
|---|---|
| Hover (controle) | `.tactile:hover` — sobe 2px, sombra 7px |
| Hover (link de nav) | `hover:-translate-y-0.5` |
| Hover (item de lista) | `hover:bg-solar-soft` |
| Active | `.tactile:active` — afunda 3px, sombra 2px |
| Selecionado | `bg-solar` (ou `bg-sky-pop` / `bg-purple-pop` conforme o passo) |
| Foco | `outline: 3px solid var(--sd-purple); outline-offset: 4px` |

⚠️ O offset do foco varia entre 4px (global), 3px e 2px (inline no tutor). **Padronizar em 4px.**

---

## 9. Movimento

- Transições de controle: `150ms ease`. Hover de card: `200ms`.
- `@keyframes sd-float` — ±10px + rotação ±1°. Vale para o **mascote** e para os **props
  flutuantes** da seção final (5s, com atraso diferente por objeto, para não pulsarem juntos).
  Fora esses dois, nada flutua.
- `@keyframes sd-blink` — piscar dos olhos do mascote.
- Toda animação sob `motion-safe:`; `prefers-reduced-motion` já corta tudo globalmente
  em `globals.css`. Manter esse bloco em qualquer refatoração.

---

## 10. Sistema gráfico

Tudo que não é texto nem componente cai em **um de três níveis**, e a regra que mais importa
é nunca colocar dois níveis no mesmo lugar — um ícone ao lado de um glifo na mesma lista faz
a interface parecer montada por duas pessoas.

| Nível | Trabalho | Especificação |
|---|---|---|
| **Ícone** | Ação — vive em botão e barra, é o que se aperta | SVG `viewBox 24`, `stroke 2.5`, sem fill, renderizado a 18px |
| **Glifo** | Marcar conceito — encabeça card de feature, nunca clicável | Caractere tipográfico em quadrado 44px, borda 3px, radius 8 |
| **Ilustração** | Narrativa — personagens e objetos, ocupa espaço próprio | Contorno grosso proporcional, fill chapado (ver §11) |

**Hierarquia de peso**, que é o que faz os três conviverem: borda de componente (3px
absolutos, não escala) é mais pesada que traço de ícone (2.5 em viewBox 24, ~1,9px na tela);
contorno de ilustração (proporcional, escala com o desenho) é mais pesado que a borda.
Inverter qualquer par faz o gráfico brigar com o container.

**Conjunto de ícones em uso:** menu, timer, focar, pausar, reiniciar, fechar, feedback,
anexar, voz e enviar — os dez vivem em `packages/studdo-ui/src/Icon.tsx`, que é onde ícone se
desenha. Traço aberto para estado e contorno; preenchido só em play e pause, onde a silhueta
cheia lê mais rápido. O `fechar` usa traço **2.75** e não 2.5 — duas diagonais soltas parecem
mais finas que formas fechadas do mesmo peso. Ícone novo só de diagonais: 2.75, e é por isso
que o `enviar` também é 2.75.

**Glifos em uso:** `? ↻ ≋ ✓ + ★ → ◎ ⌁` — um por conceito do método.

⚠️ **A frase que estava aqui — "vêm da fonte, então herdam peso e cor de graça" — é falsa,
e a medição é fácil de repetir.** A Baloo 2 cobre latino e pouco além. Dos nove glifos acima,
só `?` e `+` estão na fonte; os outros sete caem numa face de sistema e entram na tela com
outro peso de traço. Ninguém notou porque na landing eles aparecem espalhados, um por card.
Numa fileira de sete, lado a lado, dá pra ver.

Como medir, no console da página:

```js
const c = document.createElement('canvas').getContext('2d');
const naBaloo = (g) => {
  c.font = '900 22px "Baloo 2"';            const a = c.measureText(g).width;
  c.font = '900 22px "NaoExisteEssaFonte"'; const b = c.measureText(g).width;
  return Math.abs(a - b) >= 0.01;           // largura igual = a fonte não tem o caractere
};
```

**Regra para tela nova: glifo só de caractere que passe nesse teste.** A rota `/tutor` já
segue — `÷ ¶ « µ ° æ … ¼ ½ ¾ ! » 1 2 3 4`, todos dentro da Baloo. A landing ainda não, e por
isso as duas telas desenham glifo de jeito diferente hoje. Fechar isso é decisão sua: ou a
landing migra para caracteres da fonte, ou o sistema ganha uma fonte de ícones própria.

**Padrões e formas decorativas:** xadrez de 20px (`.checker`, reservado ao fundo do CTA final,
um por página); bloco de canto redondo girado 12° atrás do conteúdo; blob de raio 40–45% para
retrato; e rotação viva de ±1° a ±3° em chips e selos — fora dessa faixa lê como erro de
alinhamento, não como intenção.

- **Mascote:** **Tud**, o leão (§11). A arte aprovada é **raster**, em
  `public/mascote/elenco/tud.png` — não existe versão vetorial, e por isso não há
  especificação de `viewBox` nem de `stroke-width` para ele.
  ~~⚠️ `shared/TutorMascot.tsx` ainda desenha a Lumi.~~ **Resolvido em 27/08/2026.** O hero
  era o último lugar com a coruja. `TutorMascot.tsx` ficou órfão e pode sair.
  São **dois** componentes, por papel e não por arte: `shared/TudMascot.tsx` é o corpo inteiro
  ilustrando (tutor), `shared/TudAvatar.tsx` é o selo identificando quem fala (hero) — §11.
  Cuidado ao trocar SVG por `next/image` em flex: o `next/image` traz `max-width: 100%`, então
  `shrink-0` precisa estar no elemento que **carrega a largura** — se ele for uma imagem dentro
  de um wrapper sem largura, o wrapper espremido clampa a imagem. Com a Lumi em SVG inline isso
  não aparecia, e o mascote encolheu de 96px para 75px até a classe subir para o wrapper.
  O `TudAvatar` não corre esse risco: a largura e o `shrink-0` estão no mesmo elemento.
- **Ícones de interface:** SVG inline, `viewBox 0 0 24 24`, renderizado a 18px,
  `stroke-width 2.5`, `stroke-linecap round`, sem preenchimento.
- **Glifos tipográficos** (`? ↻ ≋ ✓ + ★ → ◎ ⌁`) dentro de quadrado
  `size-11 rounded-lg border-[3px] bg-white` — é assim que a landing marca features.
- ~~O wizard do tutor usa **emoji**.~~ **Resolvido em 27/08/2026.** Saíram todos. Cada passo
  do wizard usa uma família de glifo diferente, e é isso que deixa ler de relance em que etapa
  se está: matéria é a marca do campo (`÷ ¶ « µ ° æ …`), idade é o número da faixa
  (`4 7 10 13 16`), profundidade é uma fração do caminho (`¼ ½ ¾`). Continua valendo: **não
  usar emoji em tela nova.**

---

## 11. Marca, mascote e turminha

### A marca é o logotipo escrito

`studdo` em display, com o **ponto final em amarelo**. Sem símbolo, sem monograma, sem
mascote no lugar do logo — o Tud é personagem, não marca.

A regra de cor tem uma parte fixa e uma variável: **a palavra assume o neutro da
superfície, o ponto é sempre amarelo.** Em fundo claro a palavra é tinta; em fundo escuro,
branca. O ponto nunca muda — é o único elemento de cor da marca, e é o que a identifica
quando ela aparece pequena.

Vive em `shared/Wordmark.tsx`, com `tone="ink"` (padrão) e `tone="light"`. Não recriar o
markup à mão: era assim que o header e o rodapé tinham divergido antes.

### O selo — a marca onde a palavra não cabe

Existe **um** símbolo, e ele não contradiz a regra acima: o selo do Tud (rosto em quadrado
arredondado, fundo lavanda) é **ícone de aplicativo**, não logotipo. A distinção é de uso, e
é simples de aplicar:

> O selo só aparece onde o logotipo escrito **não seria legível** — aba de navegador a 16px,
> atalho na tela de início, avatar de quem fala numa conversa. Em qualquer lugar onde caiba
> a palavra `studdo.`, é a palavra que vai. Os dois nunca aparecem lado a lado.

Fonte única: `docs/design-references/tud/tud-icone.png` (220×220). Os arquivos entregues são
**derivados por script** (`tools/tud-icone/`), nunca exportados à mão — três destinos com
tratamentos diferentes, pelo motivo de cada um:

| Destino | Tratamento | Por quê |
|---|---|---|
| `src/app/favicon.ico` | alfa preservado, 16/32/48 | a aba precisa da silhueta recortada; o halo de sombra da arte vira sujeira cinza a 16px e é descartado |
| `src/app/apple-icon.png` | quadrado opaco 180×180 | o iOS aplica a própria máscara arredondada — arte com canto transparente sai com borda dupla |
| `public/mascote/tud-icone.webp` | quadrado opaco, sem perda | é fonte para o `next/image`, não entrega final: comprimir aqui somaria uma segunda geração de perda no contorno preto |

O leão **sangra** nas bordas esquerda, direita e inferior do selo; só o topo tem margem
lavanda. É o que decide todo corte: para fechar o quadrado sem esticar a arte, a sobra sai
pelo topo, e os cantos transparentes são preenchidos estendendo a cor do vizinho.

**Não arredondar duas vezes.** Na hero o selo entra em moldura do sistema (borda de 3px,
`rounded-2xl`, sombra sólida) e a arte que vai dentro é o quadrado opaco, sem os cantos
arredondados do ícone original. Os dois raios nunca coincidem, e a diferença aparece como
degrau serrilhado na borda.

**Como avatar, o selo não flutua.** `shared/TudAvatar.tsx` é o selo identificando quem fala,
ancorado ao balão ao lado — diferente do `TudMascot`, que é o corpo inteiro ilustrando. A
animação `sd-float` pertence ao mascote solto; num avatar ela descola da mensagem e lê como
erro de alinhamento, não como vida.

### O elenco

### Tud — o tutor

Leão. Não é colega da turma: é quem **pergunta**. Encarna o princípio central do produto
(“explica sem entregar”), e por isso nunca aparece dando resposta — aparece devolvendo a
pergunta. É o único personagem com juba; essa silhueta é a assinatura da marca.

| Papel | Valor | Onde |
|---|---|---|
| Corpo, rosto | `#f2c46b` | é o mesmo `--sd-yellow` do sistema |
| Juba | `#e9a64c` | só do Tud — não vira token de interface |
| Focinho, orelha, barriga | `#f9e3bc` | |
| Contorno, olhos | `#4a3220` | é a mesma `--sd-ink` das bordas |
| Língua | `#f79bb7` | único uso de rosa no produto |

O mascote e a interface compartilham dois valores de propósito — o amarelo e a tinta. É isso
que faz o Tud parecer parte do produto e não um adesivo colado nele.

### A turminha — quatro crianças

Não são mascotes de matéria, nem “o esperto / o engraçado”. Cada uma carrega uma **postura
real de quem está aprendendo**, e o Tud responde a cada uma de um jeito diferente. É isso que
faz a criança se reconhecer na tela.

| Quem | Idade | A postura | O que o Tud faz |
|---|---|---|---|
| **Bia** | 9 | Pergunta “por quê” o tempo todo | Devolve a pergunta — ela chega sozinha |
| **Léo** | 11 | Responde antes de terminar de ler | Segura o passo, pede pra reler |
| **Nara** | 8 | Sabe, mas duvida de si | Confirma o raciocínio, não a resposta |
| **Caco** | 12 | Só entende quando explica pro outro | Vira aluno e deixa ele ensinar |

Bia e Léo **já existem no código** como as crianças do painel da família
(`FamilySchool.tsx`). Torná-las canon não custa nada e amarra a turminha ao produto que já
está de pé.

### Elenco produzido

Os sete personagens finais vivem em `public/mascote/elenco/` (PNG 2K). Foram gerados com
`nano_banana_pro` usando as três artes do Tud como `image_references` — o estilo vem da
referência, não de descrição.

O próprio Tud foi regerado assim: passando as artes dele como referência e pedindo *o mesmo
personagem em nova pose*, não um leão novo. Quatro tentativas anteriores descrevendo-o de
memória falharam — o rosto deformava, o creme invertia com o dourado, a juba virava
festonado uniforme. **Personagem existente se reproduz por referência, nunca por descrição.**

| Arquivo | Quem |
|---|---|
| `tud.png` | Tud, o tutor — de pé, acenando, na mesma pose do elenco |
| `bia.png` | Bia, 9 |
| `leo.png` | Léo, 11 |
| `nara.png` | Nara, 8 |
| `caco.png` | Caco, 12 |
| `preguica.png` | A preguiça — o ritmo próprio |
| `adulta.png` | Adulta: professora ou responsável |

### Objetos

Props ficam em `public/mascote/objetos/`: livro, lápis, mochila, estrela, lupa e balão de
pergunta. **Objeto não tem rosto.** Prop com olhos compete com personagem e polui a tela —
a expressividade fica com quem fala. Mesmo contorno, mesmo preenchimento chapado, mesma
paleta quente.

### Regra de paleta em personagem

A paleta quente do sistema vale para **roupa e fundo**. Pele e cabelo mantêm cor própria e
nunca são recoloridos para combinar com o amarelo. Sem essa delimitação explícita o modelo
pinta o cabelo com a paleta — numa primeira rodada a Bia saiu loira, o que descaracteriza
o personagem. É a regra mais fácil de esquecer e a de consequência mais séria.

### Regra de silhueta

Em 24px, o que diferencia uma criança é o **cabelo**, não o rosto. Cada uma tem uma forma que
não se repete: Bia é círculo (crespo volumoso), Léo é retângulo (liso com franja), Nara são
duas hastes (tranças), Caco é triângulo (cachos curtos no topo). Se duas silhuetas colidirem,
muda-se o cabelo — nunca o tom de pele.

Turma brasileira: a variação de tom de pele está distribuída como fato, não como cota, e
nenhum personagem existe *para* representar algo. As quatro posturas são todas jeitos
legítimos de aprender — não há a criança certa e a errada da turma.

### Regras de desenho (valem para todos)

- Contorno uniforme em tinta quente, mesma espessura em toda forma, sem variação de peso.
- Preenchimento chapado: sem gradiente, sem sombra, sem textura, sem 3D.
- Olhos redondos grandes, um único brilho branco em cada.
- Proporção chibi: cabeça em torno de metade da altura total.
- Membros curtos, mãos simples.
- Nunca emoji ao lado de um personagem — as duas linguagens se anulam.

---

## 12. Avaliação: o que não deu para tokenizar

Seis itens ainda exigem decisão sua antes de virarem regra. Em ordem de impacto.

> ~~**`bg-solar-cream` não existe.**~~ **Corrigido.** A classe era usada 16 vezes sem que
> `--color-solar-cream` estivesse no `@theme inline`, então não era gerada e os elementos
> ficavam sem fundo — o painel de demo em `StuddoDemo` renderizava amarelo e a trilha de XP
> do tutor também. `--color-solar-cream: var(--sd-cream);` foi adicionado ao `@theme
> inline` e a classe consta da saída compilada.

> ~~**Deriva de marca: "Solar" vs "Studdo".**~~ **Resolvido em 27/08/2026.** A marca chama-se
> **Studdo**. Os tokens passaram a `--sd-*` no pacote, as animações a `sd-float` / `sd-blink`,
> e a copy visível foi trocada (`"por dentro do Studdo"`, `"tutor Studdo"`, `"studdo.app"`).
> A palavra *solar* sobreviveu num único papel, deliberado: **o nome do tom amarelo**
> (`tone="solar"`, `bg-solar`) — nome de cor, não de marca. O que ainda diz "Solar" está todo
> na pasta órfã do item 6, que nenhuma rota importa.

2. **Sombras hardcoded.** Eram 78 ocorrências do hex cru `#4a3220` em 8 tamanhos de sombra.
   A decisão de escala foi tomada: **três níveis**, com utilitário (§4). A rota `/tutor`
   migrou inteira e hoje tem zero. **Restam 33**, todas fora dela: 12 na landing, 13 na pasta
   órfã do item 6, e 1 num comentário do `globals.css`. A migração é mecânica agora — a parte
   que exigia decisão já foi feita.

3. ~~**Cinco lavandas sem nome**~~ (§2). **Quase resolvido:** o pacote declarou quatro como
   `--sd-lav-50` a `--sd-lav-300`. Falta o `#faf8ef` do log do tutor, e falta os componentes da
   landing trocarem o hex cru pelo utilitário.

4. ~~**Emoji vs glifo**~~ (§10). **Decidido em 27/08/2026: glifo.** O emoji saiu do wizard.
   No lugar dele apareceu um problema mais fundo, e esse continua aberto: a Baloo 2 não tem
   sete dos nove glifos que §10 dá como canônicos, então a landing desenha glifo numa face de
   sistema e o tutor desenha na fonte. Ver o aviso em §10.

5. **`--sd-white` órfão.** Declarado, nunca referenciado (o código usa `bg-white`).
   Remover ou expor no `@theme`.

6. **Pasta órfã.** `src/components/sites/duolingo-com-d2b79b45/` — 10 arquivos, ~470 linhas,
   **nenhuma rota importa**. Carrega um subsistema divergente (superfícies escuras `#15111f`,
   `#241a36`) e um `TactileLink` com API de `tone` que o resto do projeto não usa. Ou promove
   `TactileLink` a componente compartilhado, ou apaga a pasta — hoje ela contradiz este
   documento sem estar viva.

### O que está sólido e não precisa mexer

Piso de 44px em alvos de toque, `prefers-reduced-motion`, hierarquia de heading correta,
`aria-*` em abas / accordion / progressbar, skip-link no topo da página, `lang="pt-BR"`,
e o par borda-3px + sombra-dura aplicado com disciplina real em todo o produto.

---

## 13. Checklist para tela nova

- [ ] Fundo `bg-background`; superfície `bg-white`; borda `border-ink` 3px
- [ ] Um único CTA amarelo por bloco
- [ ] Todo controle usa `.tactile`
- [ ] Título com `.font-display`; corpo sem classe de fonte
- [ ] Alvos ≥ 44px; foco roxo 3px offset 4px
- [ ] Layout em `flex` / `grid` com `gap` — nunca margem entre irmãos
- [ ] Ícone = SVG 24 viewBox / stroke 2.5, ou glifo em quadrado — nunca emoji
- [ ] Glifo escolhido só entre caracteres que a Baloo 2 realmente tem (teste em §10)
- [ ] Sombra por `shadow-sd-sm/md/lg` — hex cru em sombra é deriva, não escolha
- [ ] Breakpoint só entre `sm/md/lg` e 520 / 760 / 900 / 1120, escrito mobile-first
- [ ] Sem gradiente, sem sombra com blur, sem borda colorida
