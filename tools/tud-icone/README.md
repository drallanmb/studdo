# tud-icone

Deriva todos os arquivos de ícone do Tud a partir de **um** original. Nada aqui é exportado
à mão: se o ícone mudar, troque a fonte e rode os dois scripts na ordem.

Fonte: `docs/design-references/tud/tud-icone.png` (220×220 RGBA)

```bash
python tools/tud-icone/derivar.py    # corta e prepara as duas versões
python tools/tud-icone/exportar.py   # escreve os arquivos finais
node   tools/tud-icone/provar.mjs    # screenshots da hero para conferir
```

## O que sai

| Arquivo | O que é |
|---|---|
| `src/app/favicon.ico` | silhueta com alfa, quadros de 16/32/48 |
| `src/app/apple-icon.png` | quadrado opaco 180×180 |
| `public/mascote/tud-icone.webp` | quadrado opaco sem perda, fonte do `next/image` |

`derivar.py` também deixa `selo-transparente.png` e `selo-opaco.png` como intermediários, e
`provar.mjs` deixa os `painel-*.png`. Nenhum dos dois grupos entra no git — são regeneráveis.

## Decisões que não são óbvias no código

**O leão sangra em três bordas.** Esquerda, direita e inferior; só o topo tem margem lavanda.
Por isso a sobra para fechar o quadrado sai pelo topo — cortar embaixo comeria o queixo.

**Cada destino quer um tratamento.** A aba quer a silhueta recortada; o iOS quer um quadrado
opaco de ponta a ponta, porque aplica a própria máscara arredondada e arte com canto
transparente sai com borda dupla.

**O webp da hero é sem perda de propósito**, embora pese 4× mais em disco. Ele nunca chega ao
navegador: o `next/image` reencoda em q75 e serve ~8 KB de qualquer jeito. Partir de um webp
já comprimido somaria uma segunda geração de perda, justamente no contorno preto, que é o
primeiro detalhe que o webp com perda estraga. Medido: o erro contra a arte original cai de
3,84 para 3,47 (máximo de 55 para 47) trocando a fonte por sem perda.

**O `.ico` para em 48px.** Com 64 e 128 o arquivo ia a 59 KB; sem eles, 11 KB. Navegador não
escolhe quadro de 128 de dentro de um `.ico`, e quem precisa de ícone grande (tela de início
do iOS) lê o `apple-icon.png`.

**A imagem base do `.ico` tem de ser a maior.** O Pillow descarta de `sizes` tudo que for
maior que a imagem de onde você salva — salvar a partir do quadro de 16 produzia um `.ico`
com um único quadro de 16, e 999 bytes que pareciam sucesso.
