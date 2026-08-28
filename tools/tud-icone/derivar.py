"""Deriva os arquivos de icone do Tud a partir de uma unica fonte.

Fonte: docs/design-references/tud/tud-icone.png (220x220, RGBA)

O leao sangra nas bordas esquerda, direita e inferior do selo; so o topo tem
margem lavanda. Isso muda o corte conforme o destino:

  favicon.ico   precisa da silhueta -> mantem o alfa e os cantos arredondados,
                so descarta o halo de sombra (que a 16px vira sujeira cinza).

  apple-icon    o iOS aplica a propria mascara arredondada, entao a arte tem de
                ser um quadrado opaco de ponta a ponta. Os cantos transparentes
                sao preenchidos por extensao da cor vizinha.

  hero          mesma versao opaca: a moldura de 3px do sistema faz o
                arredondamento, e arredondar duas vezes marca a borda.
"""

from PIL import Image
import numpy as np
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FONTE = RAIZ / "docs/design-references/tud/tud-icone.png"
SAIDA = Path(__file__).resolve().parent

# Acima disso e selo; abaixo e o halo de sombra, que nao entra em nenhuma saida.
LIMIAR_ALFA = 200


def carregar():
    im = Image.open(FONTE).convert("RGBA")
    a = np.array(im)
    solido = a[:, :, 3] > LIMIAR_ALFA
    ys, xs = np.where(solido)
    caixa = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    return a, solido, caixa


def versao_transparente(a, caixa):
    """Selo recortado, quadrado, alfa preservado. Para o favicon."""
    x0, y0, x1, y1 = caixa
    recorte = Image.fromarray(a[y0:y1, x0:x1])
    w, h = recorte.size
    lado = max(w, h)
    # Sobra transparente nas laterais em vez de esticar: a juba encosta na
    # borda no meio da altura, e esticar 2% deformaria o focinho.
    quadro = Image.new("RGBA", (lado, lado), (0, 0, 0, 0))
    quadro.paste(recorte, ((lado - w) // 2, (lado - h) // 2))
    return quadro


def versao_opaca(a, solido, caixa):
    """Quadrado opaco de ponta a ponta. Para o apple-icon e para a hero.

    Corta a sobra pelo topo (unica borda com fundo lavanda) para fechar o
    quadrado sem esticar, e preenche o que sobrou de transparente propagando a
    cor do vizinho solido mais proximo.
    """
    x0, y0, x1, y1 = caixa
    largura = x1 - x0
    altura = y1 - y0
    if altura > largura:
        y0 += altura - largura  # some com fundo, nao com o queixo
    elif largura > altura:
        corte = (largura - altura) // 2
        x0 += corte
        x1 -= largura - altura - corte

    rgb = a[y0:y1, x0:x1, :3].astype(np.int32)
    conhecido = solido[y0:y1, x0:x1].copy()
    rgb[~conhecido] = 0

    passos = 0
    while not conhecido.all():
        soma = np.zeros_like(rgb)
        contagem = np.zeros(conhecido.shape, dtype=np.int32)
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            viz_rgb = np.roll(np.roll(rgb, dy, axis=0), dx, axis=1)
            viz_ok = np.roll(np.roll(conhecido, dy, axis=0), dx, axis=1)
            # roll e circular: zera a linha/coluna que deu a volta
            if dy == -1:
                viz_ok[-1, :] = False
            elif dy == 1:
                viz_ok[0, :] = False
            elif dx == -1:
                viz_ok[:, -1] = False
            else:
                viz_ok[:, 0] = False
            soma += viz_rgb * viz_ok[:, :, None]
            contagem += viz_ok
        preencher = (~conhecido) & (contagem > 0)
        rgb[preencher] = soma[preencher] // contagem[preencher, None]
        conhecido |= preencher
        passos += 1
        if passos > 400:
            raise RuntimeError("preenchimento nao convergiu")

    return Image.fromarray(rgb.astype(np.uint8), "RGB"), passos


def main():
    a, solido, caixa = carregar()
    print(f"caixa do selo: {caixa}  ({caixa[2]-caixa[0]}x{caixa[3]-caixa[1]})")

    transp = versao_transparente(a, caixa)
    transp.save(SAIDA / "selo-transparente.png")
    print(f"transparente: {transp.size}")

    opaca, passos = versao_opaca(a, solido, caixa)
    opaca.save(SAIDA / "selo-opaco.png")
    print(f"opaca: {opaca.size}  ({passos} passos de preenchimento)")

    # Cor media da borda: e o fundo que a moldura da hero usa por tras da
    # imagem, para que nenhuma fresta apareca no arredondamento.
    borda = np.array(opaca)
    amostras = np.concatenate([borda[0, :], borda[:, 0], borda[:, -1]])
    print("cor media da borda:", "#%02x%02x%02x" % tuple(amostras.mean(axis=0).astype(int)))

    # Contatos para conferir legibilidade nos tamanhos reais de aba.
    for lado in (16, 32, 48):
        transp.resize((lado, lado), Image.LANCZOS).resize(
            (lado * 8, lado * 8), Image.NEAREST
        ).save(SAIDA / f"prova-{lado}.png")


if __name__ == "__main__":
    main()
