"""Paleta com separacao minima: uma entrada por cor real da arte.

Median cut falhou aqui porque ele distribui entradas por frequencia, e o branco
da tela domina o quadro: sobravam varias entradas quase iguais dentro da mesma
mancha, e o ruido de +-3 do render ficava pulando entre elas. Escolhendo picos
com distancia minima, o vizinho mais proximo de um pixel ruidoso e sempre o
mesmo — e ai os trechos parados viram quadros identicos.
"""
import os, glob, collections, json, sys
import numpy as np
from PIL import Image

os.chdir(os.path.dirname(os.path.abspath(__file__)))
MIN_SEP = float(sys.argv[1]) if len(sys.argv) > 1 else 42.0

fs = sorted(glob.glob('seq/s*.png'))
cnt = collections.Counter()
for f in fs[::3]:
    a = np.asarray(Image.open(f))
    op = a[a[..., 3] > 200][:, :3]
    cnt.update(map(tuple, op[::4]))

picked = []
for col, n in cnt.most_common():
    c = np.array(col, dtype=np.float64)
    if all(np.linalg.norm(c - p) >= MIN_SEP for p in picked):
        picked.append(c)
    if len(picked) >= 64:
        break
pal = np.array(picked)
print('entradas:', len(pal))
for p in pal:
    print('   ', tuple(int(v) for v in p))
np.save('pal.npy', pal)
