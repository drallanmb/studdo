"""Escreve os arquivos finais a partir das duas versoes derivadas.

Roda depois de derivar.py. Um so arquivo-fonte, tres destinos:

  src/app/favicon.ico          silhueta com alfa, 16/32/48
  src/app/apple-icon.png       quadrado opaco 180x180 (o iOS arredonda sozinho)
  public/mascote/tud-icone.webp  quadrado opaco para a hero
"""

from PIL import Image
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
AQUI = Path(__file__).resolve().parent

TAMANHOS_ICO = (16, 32, 48)


def main():
    transp = Image.open(AQUI / "selo-transparente.png").convert("RGBA")
    opaca = Image.open(AQUI / "selo-opaco.png").convert("RGB")

    # LANCZOS explicito em cada quadro: o ICO do Pillow reamostra sozinho, e a
    # juba tem detalhe fino demais para o padrao dele.
    #
    # A imagem base tem de ser a MAIOR: o Pillow descarta de `sizes` tudo que
    # for maior que ela, e salvar a partir do quadro de 16 produzia um .ico com
    # um unico quadro de 16 -- 999 bytes que pareciam sucesso.
    quadros = [transp.resize((n, n), Image.LANCZOS) for n in TAMANHOS_ICO]
    ico = RAIZ / "src/app/favicon.ico"
    quadros[-1].save(
        ico,
        format="ICO",
        sizes=[(n, n) for n in TAMANHOS_ICO],
        append_images=quadros[:-1],
    )
    print(f"favicon.ico  {ico.stat().st_size:>7} bytes  {TAMANHOS_ICO}")

    apple = RAIZ / "src/app/apple-icon.png"
    opaca.resize((180, 180), Image.LANCZOS).save(apple, optimize=True)
    print(f"apple-icon   {apple.stat().st_size:>7} bytes  180x180")

    # Sem perda de proposito, embora pese 4x mais em disco: este arquivo nunca
    # chega ao navegador. O next/image reencoda em q75 e serve ~8 KB de
    # qualquer jeito -- partindo de um webp ja comprimido, a arte pegaria duas
    # geracoes de perda, e a linha preta do contorno e justamente o que o webp
    # com perda estraga primeiro.
    destino = RAIZ / "public/mascote/tud-icone.webp"
    opaca.save(destino, lossless=True, method=6)
    print(f"tud-icone    {destino.stat().st_size:>7} bytes  {opaca.size}  sem perda")

    # Prova do que o navegador vai ler de volta do .ico, nao do que entrou.
    lido = Image.open(ico)
    lido.size = (32, 32)
    lido.convert("RGBA").resize((256, 256), Image.NEAREST).save(AQUI / "prova-ico-32.png")


if __name__ == "__main__":
    main()
