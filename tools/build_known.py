"""Makes public/js/en/known.js and public/js/he/known.js: which words exist at all.

A wrong guess costs a leaf, but only if it's a real word: a slip of the finger is free. A list of every word would be long,
so this is a Bloom filter, which takes about nine bits a word. It never misses a word it was given, and takes about one
non-word in a hundred for a word. public/js/known.js reads it.

    pip install wordfreq
    python tools/build_known.py
"""

import base64
import math
import re
import sys
import unicodedata
from pathlib import Path

from wordfreq import get_frequency_dict

ROOT = Path(__file__).resolve().parent.parent
LEAST = {'en': 1.8, 'he': 2.1}  # on the Zipf scale: about once in ten million words
BITS = 9  # for each word,
HASHES = 6  # and how many of them are set
SPECIAL = str.maketrans({'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'þ': 'th', 'ð': 'd', 'ł': 'l', 'đ': 'd', 'ı': 'i', 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'})
FRONT = 'ומשהכלב'  # "and", "from", "that", "the", "as", "to" and "in" are written onto the next Hebrew word


def normalize(word):
    """Must match normalize() in game.js."""
    bare = ''.join(c for c in unicodedata.normalize('NFD', word.lower()) if not unicodedata.category(c).startswith('M'))
    return re.sub(r'[\W_]', '', bare.translate(SPECIAL))


def hashes(word, size):
    """Must match known.js."""
    a, b = 0x811C9DC5, 0x050C5D1F
    for c in word:
        a = ((a ^ ord(c)) * 0x01000193) & 0xFFFFFFFF
        b = ((b ^ ord(c)) * 0x01000193) & 0xFFFFFFFF
    b |= 1
    return [((a + i * b) & 0xFFFFFFFF) % size for i in range(HASHES)]


def words(lang):
    letters = re.compile(r'[a-z]+' if lang == 'en' else r'[א-ת]+')
    found = {}
    for word, share in get_frequency_dict(lang, wordlist='best').items():
        key = normalize(word)
        if len(key) > 1 and letters.fullmatch(key):
            found[key] = max(found.get(key, 0), math.log10(share * 1e9))
    common = {w for w, zipf in found.items() if zipf >= LEAST[lang]}
    if lang == 'he':  # a word with one of those in front is known by what's behind it
        common = {w for w in common if not (w[0] in FRONT and len(w) > 3 and found.get(w[1:], 0) >= max(LEAST[lang], found[w]))}
    return common


for lang in ('en', 'he'):
    known = words(lang)
    size = (len(known) * BITS + 7) // 8 * 8
    bits = bytearray(size // 8)
    for word in known:
        for bit in hashes(word, size):
            bits[bit >> 3] |= 1 << (bit & 7)
    (ROOT / f'public/js/{lang}/known.js').write_text(
        f'// Made by tools/build_known.py from wordfreq: {len(known)} words that exist, as a Bloom filter. known.js reads it.\n'
        f"export const KNOWN = {{ hashes: {HASHES}, bits: '{base64.b64encode(bits).decode()}' }};\n", 'utf-8', newline='\n')
    print(lang, len(known), 'words', size // 8, 'bytes', file=sys.stderr)
