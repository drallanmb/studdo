## Como construir com o Studdo

Sistema neobrutalista pastel para produto educacional infantil em **pt-BR** — escreva a
interface em português. A regra que governa tudo: **contorno de 3px em tinta mais sombra
sólida deslocada, sem blur**. Se um elemento não tem os dois, ele não pertence ao sistema.

### Setup: nenhum

Não existe provider, tema nem contexto. Importe o componente e use — cada um carrega a própria
fonte e as próprias cores, então um `<Card>` solto no meio de qualquer página já sai correto.
Só o CSS precisa estar carregado (`styles.css`, que traz tokens, webfonts e estilos juntos).

`.sd-root` é opcional e serve para a **página**, não para os componentes: pinta o fundo creme
e a cor de texto padrão. Use no wrapper mais externo.

### O idioma: classes `sd-` e tokens `--sd-*`

Estilize sua própria cola de layout com estes tokens, nunca com valores crus:

| Grupo | Nomes |
|---|---|
| Cor | `--sd-yellow` `--sd-yellow-soft` `--sd-cream` `--sd-white` `--sd-ink` `--sd-muted` `--sd-coral` `--sd-sky` `--sd-purple` `--sd-lav-50` `--sd-lav-100` `--sd-lav-200` `--sd-lav-300` |
| Elevação | `--sd-shadow-sm` `--sd-shadow-md` `--sd-shadow-lg` |
| Forma | `--sd-border` `--sd-border-thin` `--sd-radius-sm` `--sd-radius-md` `--sd-radius-lg` `--sd-radius-xl` `--sd-radius-pill` |
| Tipo | `--sd-font-display` `--sd-font-body` `--sd-tracking-caps` `--sd-tracking-kicker` |
| Toque | `--sd-target` (44px) `--sd-target-lg` (48px) |

Classes utilitárias disponíveis: `.sd-display` (título — Baloo 2, peso 900, tracking negativo),
`.sd-tactile` (o comportamento físico de controle: sobe no hover, afunda no clique),
`.sd-checker` (fundo quadriculado, um por página), e os tons de superfície `.sd-tone-white`
`.sd-tone-cream` `.sd-tone-solar` `.sd-tone-soft` `.sd-tone-sky` `.sd-tone-coral`
`.sd-tone-lavender` `.sd-tone-ink`.

### Regras que mudam o resultado

- **Amarelo é ação.** Um `Button variant="primary"` por bloco. Amarelo em área grande perde a
  função de chamar o toque.
- **Borda é sempre tinta.** Não existe borda colorida neste sistema.
- **Nunca emoji.** Use `<Glyph>` para conceito e `<Icon>` para ação.
- **Nunca gradiente, nunca sombra com blur.**
- **Alvo de toque ≥ 44px.** Os componentes já garantem; sua cola de layout também deve.
- `Progress` exige `label` — é o que o leitor de tela anuncia.

### Onde está a verdade

`styles.css` (tokens, webfonts e estilos, tudo num arquivo) e o `<Name>.prompt.md` de cada
componente, que traz as props reais. Leia-os antes de estilizar; batem melhor que qualquer
resumo.

### Exemplo idiomático

```jsx
import { Card, Glyph, Kicker, Button } from "@studdo/ui";

<section style={{ display: "flex", flexDirection: "column", gap: 24, padding: 32 }}>
  <Kicker>Aprender com sentido</Kicker>
  <h2 className="sd-display" style={{ margin: 0, fontSize: 36 }}>
    Um método que acompanha cada descoberta.
  </h2>
  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 20 }}>
    <Card tone="solar" elevation="lg">
      <Glyph glyph="?" />
      <h3 className="sd-display" style={{ margin: "20px 0 0", fontSize: 24 }}>
        Perguntas que guiam
      </h3>
      <p style={{ margin: "10px 0 0", fontWeight: 700, lineHeight: 1.6 }}>
        Cada pergunta ajuda a criança a chegar à resposta.
      </p>
    </Card>
  </div>
  <Button variant="primary">Conhecer o tutor</Button>
</section>
```

Repare no padrão: **componente da biblioteca para o controle, tokens `--sd-*` e `.sd-display`
para a sua própria cola.** Layout com `flex`/`grid` e `gap` — nunca margem entre irmãos.
