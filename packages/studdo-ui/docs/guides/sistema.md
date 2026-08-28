# Sistema Studdo — as regras que mudam o resultado

Neobrutalismo pastel para produto educacional infantil em pt-BR. A referencia escrita
completa vive em `design.md`, na raiz do repositorio deste design system.

## A regra que governa tudo

**Contorno de 3px em tinta mais sombra solida deslocada, sem blur.** Se um elemento nao tem
os dois, ele nao pertence a este sistema.

## Cor

- Amarelo e **acao**, nao fundo. Um CTA amarelo por bloco; em area grande ele perde a funcao
  de chamar o toque.
- Borda e **sempre** tinta. Nao existe borda colorida.
- Texto sobre amarelo, azul ou lavanda e tinta; sobre tinta ou roxo, e branco.
- Nenhum gradiente.
- O roxo existe principalmente para o **anel de foco**.

## Tipografia

Duas familias, duas gorduras: Baloo 2 no display (peso 800, tracking negativo) e Nunito no
corpo (700 e 900). Piso de 14px em conteudo real. Tracking positivo so em caixa alta.

**Titulo e kicker em caixa baixa** (decisao de 27/08/2026). Caixa alta sobrou so no botao,
onde marca acao. O display para em 800 porque a Baloo 2 nao tem 900 — pedir 900 trava no
mesmo 800.

## Elevacao

Tres niveis de sombra: 3px para chip e icone, 5px para card e botao, 8px para moldura e CTA
final. O deslocamento e sempre igual nos dois eixos, blur zero, cor tinta.

Controle usa `.sd-tactile`: sobe 2px no hover, afunda 3px no clique. Card nao-clicavel pode
subir, mas nao mexe na sombra — isso e vocabulario de controle.

## Acessibilidade — requisito, nao estetica

- Alvo de toque nunca abaixo de **44px**; CTA vai a 48px.
- Foco: contorno roxo de 3px, offset 4px.
- `Progress` exige `label`: sem ele a barra e invisivel para leitor de tela.
- Contraste verificado (WCAG): tinta sobre creme 11,6:1, tinta sobre amarelo 7,3:1.

## Grafico

Tres niveis, e nunca dois no mesmo lugar: **icone** para acao (dentro de botao), **glifo**
para conceito (card de feature, nunca clicavel), **ilustracao** para narrativa.

Nunca emoji — traz cor propria e quebra o contorno.

## Layout

Sempre `flex` ou `grid` com `gap`. Nunca margem entre irmaos: espacamento por gap sobrevive a
reordenacao e a exclusao de itens; margem nao.
