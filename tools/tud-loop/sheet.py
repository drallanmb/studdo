"""Escolhe quadros-chave com duracao variavel e monta a folha de sprite.

Nao da para animar por steps() uniforme: o loop tem trechos longos parados
(telefone vazio) e trechos rapidos (subida, rugido). A selecao guarda um quadro
so quando ele muda o suficiente e soma o tempo dos que ficaram de fora, entao
o @keyframes recebe uma parada por quadro na porcentagem certa.
"""
import os, glob, json, sys
import numpy as np
from PIL import Image

os.chdir(os.path.dirname(os.path.abspath(__file__)))
THRESH = float(sys.argv[1]) if len(sys.argv) > 1 else 0.006   # fracao de pixels que mudou
FPS = 24
COLS = 6

files = sorted(glob.glob('keep/k*.png'))
frames = [np.asarray(Image.open(f)) for f in files]
base = 1000.0 / FPS

kept_idx, durs = [0], [base]
last = frames[0].astype(np.int16)
for i in range(1, len(frames)):
    cur = frames[i].astype(np.int16)
    moved = (np.abs(cur - last).max(axis=2) > 16).mean()
    if moved > THRESH:
        kept_idx.append(i); durs.append(base); last = cur
    else:
        durs[-1] += base
print('quadros:', len(kept_idx), 'de', len(frames))
print('indices:', kept_idx)
print('duracoes ms:', [int(round(d)) for d in durs])
total = sum(durs)
print('total ms:', int(round(total)))

h, w = frames[0].shape[:2]
rows = (len(kept_idx) + COLS - 1) // COLS
sheet = Image.new('RGBA', (w * COLS, h * rows), (0, 0, 0, 0))
for n, idx in enumerate(kept_idx):
    sheet.paste(Image.fromarray(frames[idx], 'RGBA'), ((n % COLS) * w, (n // COLS) * h))
sheet.save('sheet.png')
sheet.save('sheet_lossless.webp', lossless=True, quality=100, method=6)
sheet.save('sheet_q90.webp', lossless=False, quality=90, method=6)
json.dump({'frames': len(kept_idx), 'cols': COLS, 'rows': rows, 'w': w, 'h': h,
           'durations': [int(round(d)) for d in durs], 'total': int(round(total))},
          open('sheet.json', 'w'), indent=1)
for f in ['sheet.png', 'sheet_lossless.webp', 'sheet_q90.webp']:
    print(f, round(os.path.getsize(f)/1024), 'KB')
