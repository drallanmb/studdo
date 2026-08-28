"""Recorta o fundo cinza-claro do render e devolve RGBA com alfa suave.

O fundo e a tela do celular sao ambos quase brancos, entao um limiar global
abriria buraco na tela. O corte vem de um flood fill a partir da borda: a tela
fica protegida pelo contorno escuro, que o fill nao atravessa.
"""
import os, sys, glob
import numpy as np
from PIL import Image
from collections import deque

os.chdir(os.path.dirname(os.path.abspath(__file__)))

TOL = 48.0          # distancia de cor ate onde o fill considera "fundo"
# O fundo tem textura leve: sem zona morta, esse ruido virava alfa ~28 e o
# recorte carregava um retangulo cinza inteiro em vez de so o desenho.
FEATHER_LO = 14.0
FEATHER_HI = 48.0

def flood_outside(dist):
    """Mascara dos pixels de fundo alcancaveis a partir da borda da imagem."""
    h, w = dist.shape
    cand = dist < TOL
    out = np.zeros((h, w), dtype=bool)
    dq = deque()
    for x in range(w):
        for y in (0, h - 1):
            if cand[y, x] and not out[y, x]:
                out[y, x] = True; dq.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if cand[y, x] and not out[y, x]:
                out[y, x] = True; dq.append((y, x))
    # varredura em linha: bem mais rapido que empilhar pixel a pixel
    while dq:
        y, x = dq.popleft()
        xl = x
        while xl > 0 and cand[y, xl - 1] and not out[y, xl - 1]:
            xl -= 1; out[y, xl] = True
        xr = x
        while xr < w - 1 and cand[y, xr + 1] and not out[y, xr + 1]:
            xr += 1; out[y, xr] = True
        for ny in (y - 1, y + 1):
            if 0 <= ny < h:
                row_c, row_o = cand[ny], out[ny]
                for nx in range(xl, xr + 1):
                    if row_c[nx] and not row_o[nx]:
                        row_o[nx] = True; dq.append((ny, nx))
    return out

def process(path):
    rgb = np.asarray(Image.open(path).convert('RGB'), dtype=np.float32)
    h, w, _ = rgb.shape
    border = np.concatenate([rgb[:4].reshape(-1, 3), rgb[-4:].reshape(-1, 3),
                             rgb[:, :4].reshape(-1, 3), rgb[:, -4:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))
    outside = flood_outside(dist)

    alpha = np.ones((h, w), dtype=np.float32)
    ramp = np.clip((dist - FEATHER_LO) / (FEATHER_HI - FEATHER_LO), 0.0, 1.0)
    alpha[outside] = ramp[outside]

    # Descontaminacao: tira a cor do fundo que sobrou no pixel semitransparente,
    # senao a borda fica com halo claro quando o loop assenta sobre a tinta.
    # So vale onde o alfa e alto: dividir por um alfa de 0,09 amplifica o ruido
    # do render e a cor da borda passa a pular de quadro em quadro, o que
    # impede qualquer quadro de repetir mais adiante.
    a3 = alpha[..., None]
    safe = np.maximum(a3, 0.35)
    clean = np.clip((rgb - (1.0 - a3) * bg) / safe, 0, 255)
    mix = np.clip((alpha - 0.35) / 0.25, 0.0, 1.0)[..., None]
    rgb_out = rgb * (1.0 - mix) + clean * mix

    out = np.dstack([rgb_out, alpha * 255.0]).astype(np.uint8)
    return out

if __name__ == '__main__':
    os.makedirs('rgba', exist_ok=True)
    files = sorted(glob.glob('full/f*.png'))
    bbox = None
    for i, f in enumerate(files):
        arr = process(f)
        Image.fromarray(arr, 'RGBA').save('rgba/' + os.path.basename(f))
        ys, xs = np.nonzero(arr[..., 3] > 8)
        if len(xs):
            b = (xs.min(), ys.min(), xs.max(), ys.max())
            bbox = b if bbox is None else (min(bbox[0], b[0]), min(bbox[1], b[1]),
                                           max(bbox[2], b[2]), max(bbox[3], b[3]))
        if i % 20 == 0:
            print('  frame', i, flush=True)
    print('BBOX', bbox)
    open('bbox.txt', 'w').write(repr(bbox))
