"""Makes the typefaces of the page: only the letters that the game uses, and only the weights.

    pip install fonttools brotli
    python -I tools/build_fonts.py <folder with the full typefaces>

The folder has these files, from https://github.com/google/fonts (all under the SIL Open Font License):
literata.ttf, sourcesans.ttf, notoserif.ttf, frank.ttf, heebo.ttf. Run it again when new words bring new letters: a test says so.
"""
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FULL = Path(sys.argv[1])


def used():
    """Every letter in the words and texts of the game, and the ordinary ones besides."""
    letters = {chr(c) for c in [*range(0x20, 0x7F), *range(0xA0, 0x180), *range(0x2010, 0x2028), 0x2030, 0x2190, 0x2192, 0x2713, 0x2717, 0x25C6, 0x2726, 0xD7, 0xB7]}
    for code in ('en', 'he'):
        for name in ('words', 'questions', 'text', 'rules', 'dates', 'firsts'):
            file = ROOT / 'public/js' / code / f'{name}.js'
            if file.exists():
                letters |= set(file.read_text('utf-8'))
    return letters


def make(source, target, axes, letters, name=None):
    font = TTFont(FULL / source)
    letters = {c for c in letters if ord(c) in font.getBestCmap()}
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'liga', 'lnum', 'tnum', 'pnum']
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
    cutter = subset.Subsetter(options)
    cutter.populate(unicodes=[ord(c) for c in letters])
    cutter.subset(font)
    font = instancer.instantiateVariableFont(font, axes)
    if name:  # "Source" is a reserved name: a changed typeface can't carry it
        for record in font['name'].names:
            if record.nameID in (1, 3, 4, 6):
                record.string = name.replace(' ', '') if record.nameID == 6 else name
    font.flavor = 'woff2'
    font.save(ROOT / 'public/fonts' / target)
    print(target, (ROOT / 'public/fonts' / target).stat().st_size // 1024, 'KB', len(letters), 'letters')
    return letters


letters = used()
hebrew = {c for c in letters if 0x590 <= ord(c) <= 0x5FF}
latin = {c for c in letters if ord(c) < 0x590 or ord(c) >= 0x1D00}
serif = make('literata.ttf', 'literata.woff2', {'opsz': 14, 'wght': (400, 700)}, latin)
make('notoserif.ttf', 'cognillion-rest.woff2', {'wdth': 100, 'wght': (400, 700)}, latin - serif, 'Cognillion Rest')
make('sourcesans.ttf', 'cognillion-sans.woff2', {'wght': (400, 700)}, latin, 'Cognillion Sans')
basic = {chr(c) for c in range(0x20, 0x7F)} | set('“”‘’–—…·−×←→׳״')
make('frank.ttf', 'frank-ruhl-libre-2.woff2', {'wght': (400, 700)}, hebrew | set(' .,:;!?()-–—…“”‘’\'"/0123456789%+*'))
make('heebo.ttf', 'heebo.woff2', {'wght': (400, 700)}, hebrew | basic)
