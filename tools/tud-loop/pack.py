"""Snap para a paleta com histerese temporal, depois junta quadros repetidos.

So quantizar nao bastou: nas bordas entre duas cores o pixel fica no meio do
caminho entre duas entradas da paleta, e o ruido de +-3 do render alternava a
escolha quadro a quadro. Nenhum quadro repetia. Com histerese, o pixel so troca
de cor quando a mudanca e maior que o ruido — os trechos parados viram quadros
identicos e colapsam em pausas.
"""
import os, glob, sys, json
import numpy as np
from PIL import Image

os.chdir(os.path.dirname(os.path.abspath(__file__)))
HOLD_RGB = float(sys.argv[1]) if len(sys.argv) > 1 else 30.0   # segura a cor ate aqui
HOLD_A = float(sys.argv[2]) if len(sys.argv) > 2 else 26.0
ALPHA_STEPS = 8
FPS = 24

pal = np.load('pal.npy').astype(np.float32)
files = sorted(glob.glob('seq/s*.png'))
q = 255 // (ALPHA_STEPS - 1)

kept, durs = [], []
base = 1000.0 / FPS
prev_out = None
for i, f in enumerate(files):
    fr = np.asarray(Image.open(f))
    h, w = fr.shape[:2]
    rgb = fr[..., :3].astype(np.float32)
    d = ((rgb.reshape(-1, 1, 3) - pal[None, :, :]) ** 2).sum(axis=2)
    rgb_q = pal[d.argmin(axis=1)].reshape(h, w, 3).astype(np.uint8)
    a_q = (np.round(fr[..., 3].astype(np.float32) / q) * q).clip(0, 255).astype(np.uint8)

    if prev_out is not None:
        # mantem a cor anterior onde o pixel cru ainda esta perto dela
        dist_prev = np.sqrt(((rgb - prev_out[..., :3].astype(np.float32)) ** 2).sum(axis=2))
        hold = dist_prev < HOLD_RGB
        rgb_q[hold] = prev_out[..., :3][hold]
        hold_a = np.abs(fr[..., 3].astype(np.float32) - prev_out[..., 3].astype(np.float32)) < HOLD_A
        a_q[hold_a] = prev_out[..., 3][hold_a]

    out = np.dstack([rgb_q, a_q])
    out[a_q == 0] = 0
    if prev_out is not None and np.array_equal(out, prev_out):
        durs[-1] += base
    else:
        kept.append(out); durs.append(base)
    prev_out = out
    if i % 25 == 0: print('  snap', i, flush=True)

print('quadros guardados: %d de %d' % (len(kept), len(files)), flush=True)
print('duracoes ms:', [int(round(x)) for x in durs], flush=True)
os.makedirs('keep', exist_ok=True)
for old in glob.glob('keep/*.png'): os.remove(old)
for i, fr in enumerate(kept):
    Image.fromarray(fr, 'RGBA').save('keep/k%03d.png' % i)
json.dump([int(round(x)) for x in durs], open('durs.json', 'w'))
print('ok', flush=True)
