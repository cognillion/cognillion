"""Packs the two typefaces for the web: every letter of them but Cyrillic, which no word of the game uses.

    pip install fonttools brotli
    python -I build.py <folder with Karantina-Bold.ttf and Rubik.ttf>

Both come from https://github.com/google/fonts, under the SIL Open Font License (the two texts beside this file). drafts/strangers/fonts has them in full.
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
for source, target in (('Karantina-Bold.ttf', 'karantina-bold.woff2'), ('Rubik.ttf', 'rubik.woff2')):
    font = TTFont(Path(sys.argv[1]) / source)
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'liga', 'rlig', 'init', 'medi', 'fina', 'rvrn', 'lnum', 'pnum', 'tnum']
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=[c for c in font.getBestCmap() if not 0x400 <= c < 0x530])
    cutter.subset(font)
    font.flavor = 'woff2'
    font.save(HERE / target)
    print(target, round((HERE / target).stat().st_size / 1024), 'KB')
