#!/usr/bin/env python3
"""tile_stills.py <dir> <prefix> [cols=4] [rows=3] : tiles s_*.jpg (from stills.mjs) into labelled sheets <dir>/<prefix>_NN.jpg"""
import sys, glob, os
from PIL import Image, ImageDraw
d, pre = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4; rows = int(sys.argv[4]) if len(sys.argv) > 4 else 3
fs = sorted(glob.glob(os.path.join(d, 's_*.jpg'))); per = cols * rows
for n, i in enumerate(range(0, len(fs), per)):
    ims = [Image.open(f) for f in fs[i:i + per]]; w, h = ims[0].size; sh = Image.new('RGB', (cols * w, rows * h)); dr = ImageDraw.Draw(sh)
    for k, (im, f) in enumerate(zip(ims, fs[i:i + per])):
        x, y = (k % cols) * w, (k // cols) * h; sh.paste(im, (x, y)); dr.rectangle((x + 4, y + 4, x + 80, y + 22), fill=(0, 0, 0)); dr.text((x + 8, y + 8), os.path.basename(f)[2:-4] + 's', fill=(255, 235, 59))
    sh.save(os.path.join(d, f'{pre}_{n:02d}.jpg'), quality=85)
print('sheets', (len(fs) + per - 1) // per)
