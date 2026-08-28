# Loop do Tud (rodapé)

Converte o render em MP4 do Tud rugindo no celular para a folha de sprite que a
landing usa em `.tud-loop`. Saída: `public/mascote/tud-rugido.webp`, mais o bloco
`@keyframes tud-loop` no fim de `src/app/globals.css`.

## Por que sprite e não vídeo

O loop tem quadros de 542 ms (celular parado) e de 42 ms (rugido) na mesma volta.
Nenhum formato de imagem animada deixa marcar essas paradas com precisão, e todo
formato de vídeo com alfa depende de suporte a codec que varia por navegador
(WebM/VP9 não carrega alfa no Safari; AVIF animado não é universal). Uma folha de
sprite tocada por `background-position` só depende de animação CSS.

Custo medido, 99 quadros com alfa: WebP animado 1,4–3,0 MB · VP9+alfa 280 KB ·
AVIF animado 115 KB · **folha de sprite 179 KB** com 34 quadros-chave.

## Ordem

```bash
# 1. um ciclo do loop em PNG (o vídeo tem 193 quadros ≈ 2 voltas de 99)
ffmpeg -i entrada.mp4 -vf "select='lt(n\,99)'" -fps_mode passthrough full/f%03d.png

python matte.py      # 2. recorta o fundo -> rgba/
                     #    (depois deste passo, recorte e redimensione para seq/)
python palette.py 55 # 3. paleta com separação mínima -> pal.npy
python pack.py 30 26 # 4. snap + histerese temporal -> keep/
python sheet.py 0.03 # 5. quadros-chave + folha -> sheet_lossless.webp + sheet.json
```

O passo entre 2 e 3 (recortar pela bbox da união e redimensionar para 288 px de
largura) está inline no histórico da sessão; `matte.py` imprime a bbox.

O `@keyframes` é gerado a partir de `sheet.json`: uma parada por quadro, na
porcentagem correspondente ao tempo acumulado, com `step-end`.

## Armadilhas que custaram tempo

- **O fundo e a tela do celular têm a mesma cor** (~`#f1f1ec`). Limiar global abre
  buraco na tela; por isso o corte vem de flood fill a partir da borda, que o
  contorno escuro barra.
- **Descontaminar cor em alfa baixo destrói a estabilidade.** Dividir por um alfa
  de 0,09 amplifica o ruído do render, e a borda passa a mudar de cor a cada
  quadro. `matte.py` só descontamina acima de alfa 0,35.
- **O render tem 61 mil cores para uma arte chapada de ~16.** Esse ruído invisível
  é o que inflava o arquivo. Median cut não resolve: ele gasta várias entradas
  dentro do branco da tela, que domina o quadro, e o ruído fica pulando entre
  elas. Daí a paleta por separação mínima em `palette.py`.
- **O quadro inteiro oscila.** Não dá para separar o celular (estático) do leão
  (animado) em duas camadas: 58% dos pixels mudam ao longo do loop.

## Pose de reduced-motion

`globals.css` deixa a `background-position` base no quadro 22 (pico do rugido).
Com `prefers-reduced-motion`, a regra global do arquivo zera a animação, o
elemento volta ao estilo base e sobra essa pose — não um celular vazio.
