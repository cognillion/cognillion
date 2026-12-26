"""Builds public/js/he/lexicon.js: how common every Hebrew answer is.
Also builds public/js/he/plain.js: common Hebrew words that are not answers, though they look like one.

Unlike the English tool it adds no answers of its own. Word families of Hebrew as data are too thin to trust,
so every Hebrew answer was looked up and written into he/words.js by hand.

Source
  wordfreq  (how often words are used, from subtitles, books, news, Wikipedia and the web)
            https://github.com/rspeer/wordfreq  Apache 2.0, data CC BY-SA 4.0

Run it after changing he/words.js. The README has the commands.
  python tools/build_lexicon_he.py [--report review.txt]    a few minutes
  python tools/build_lexicon_he.py --quick                  seconds: lexicon.js only, while you're still writing
The report lists every common word that the rules let in as a form of an answer. Read it: any that is really another
word belongs on a "- word, word" line in he/words.js. It also lists the common words kept out although they differ
from an answer only in vowel letters. Any that is just another spelling belongs among that answer's aliases.
"""
import json, math, os, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from wordfreq import get_frequency_dict

ROOT = pathlib.Path(__file__).resolve().parent.parent
COUNTS = get_frequency_dict('he', wordlist='best')

# Small words that Hebrew writes onto the next one. A word is as common as it is with and without them together.
PREFIXES = ['', 'ה', 'ו', 'ב', 'ל', 'מ', 'ש', 'כ', 'וה', 'שה', 'מה', 'כש', 'ול', 'וב', 'ומ', 'וש']

PARSE = """
import { WORDS, RESERVE } from './public/js/he/words.js';
import { RULES } from './public/js/he/rules.js';
import * as g from './public/js/game.js';
import { meant } from './public/js/spelling.js';
let text = '';
for await (const part of process.stdin) text += part;
const trees = g.parse(WORDS + RESERVE, { ...RULES, plain: new Set() });
const strict = g.parse(WORDS + RESERVE, { ...RULES, plain: new Set(), loose: null });
const words = JSON.parse(text), seen = {};
const [part, parts] = process.env.PART.split('/').map(Number); // several of these run side by side, each with its own trees
trees.forEach((t, i) => {
  if (i % parts !== part) return;
  const lists = seen[t.word] = { hit: [], kept: [], near: [] };
  const answers = new Set(words.filter((w) => g.check(t, new Set(), w).type !== 'miss'));
  for (const w of words) {
    const r = g.check(t, new Set(), w);
    const slip = !answers.has(w) && meant(t, w);
    if (slip) lists.near.push([w, slip.form]);
    if (r.type !== 'hit' || !r.form) continue;
    (g.check(strict[i], new Set(), w).type === 'hit' ? lists.hit : lists.kept).push([w, t.nodes[r.targets[0]].form]);
  }
});
console.log(JSON.stringify({ trees: trees.map((t) => ({ word: t.word, curated: t.curated, nodes: t.nodes.filter((n) => !n.ghost).map(({ form, lang, aliases, parent, borrowed }) => ({ form, lang, aliases, parent, borrowed })) })), seen }));
"""


def bare(word):
    """As written in everyday text: no vowel points, and the everyday marks for geresh, gershayim and maqaf."""
    return ''.join(c for c in word if not '\u0591' <= c <= '\u05bd' and c not in '\u05bf\u05c1\u05c2').replace('׳', "'").replace('״', '"').replace('־', '-')


def zipf(forms):
    words = [bare(f) for f in forms if ' ' not in f]
    if not words or ' ' in forms[0]: words = [min(bare(forms[0]).split(), key=lambda w: COUNTS.get(w, 0))]  # as common as its rarer half
    counts = {}
    for w in words:
        for p in PREFIXES:
            # Far more common with the small word than without it? Then it's another word: בגלל is not ב and גלל.
            if not p or COUNTS.get(p + w, 0) <= 4 * COUNTS.get(w, 0): counts[p + w] = COUNTS.get(p + w, 0)
    total = sum(counts.values())
    return round(math.log10(total * 1e9), 1) if total else 0


def main():
    quick = '--quick' in sys.argv
    common = [] if quick else [w for w, f in COUNTS.items() if f > 10 ** (1.5 - 9) and all('א' <= c <= 'ת' or c in '\'"' for c in w)]
    parts = 1 if quick else max(1, min(10, (os.cpu_count() or 2) // 2))
    def look(part):
        return json.loads(subprocess.run(['node', '--input-type=module', '-e', PARSE], cwd=ROOT, input=json.dumps(common), env={**os.environ, 'PART': f'{part}/{parts}'},
                                         capture_output=True, check=True, encoding='utf-8').stdout)
    with ThreadPoolExecutor(parts) as pool: results = list(pool.map(look, range(parts)))
    data = {'trees': results[0]['trees'], 'seen': {word: lists for r in results for word, lists in r['seen'].items()}}
    lines = ["// Made by tools/build_lexicon_he.py. Don't edit by hand: change words.js and run it again.",
             '// freq: how common each word in words.js is. extra: the words of its "+" lines, as form | parent | frequency.',
             '// Frequencies are on the Zipf scale: 7 is the commonest of words, 5 is everyday, 3 is once per million words, 0 is unmeasured.',
             '// Frequencies: wordfreq, CC BY-SA 4.0.',
             'export const LEXICON = {']
    report = []
    for tree in data['trees']:
        freq = [zipf([n['form'], *n['aliases']]) if n['lang'] == 'עברית' else 0 for n in tree['nodes'][:tree['curated']]]
        extra = '\n'.join(f"{'~' if n['borrowed'] else '+'}{n['form']}|{n['parent']}|{zipf([n['form'], *n['aliases']])}" for n in tree['nodes'][tree['curated']:])
        lines.append(f"  {json.dumps(tree['word'], ensure_ascii=False)}: {{ freq: {json.dumps(freq, separators=(',', ':'))}, extra: String.raw`\n{extra}` }},")
        seen = data['seen'][tree['word']]
        for title, words in [('let in as a form of', seen['hit']), ('KEPT OUT, though spelled much like', seen['kept'])]:
            report.append(f"\n=== {tree['word']}: {title}")
            by = {}
            for w, form in words: by.setdefault(form, []).append(w)
            report += [f"  {form}: {' '.join(ws)}" for form, ws in by.items()]
        report.append('  ALMOST: ' + ' '.join(w for w, _ in seen['near']))
    (ROOT / 'public/js/he/lexicon.js').write_text('\n'.join(lines) + '\n};\n', 'utf-8', newline='\n')
    if quick: return

    # A player who types one of these means that very word, so it gets a plain no, not a hint about spelling.
    # One that is sixty times rarer than the answer it looks like is a common misspelling of it. Below once per ten million, what looks like a word is mostly a slip of somebody's pen.
    plain = sorted({w.translate(str.maketrans('ךםןףץ', 'כמנפצ', '\'"')) for s in data['seen'].values() for w in [*(w for w, form in s['near'] if COUNTS[w] * 60 > COUNTS.get(bare(form), 0)), *(k[0] for k in s['kept'])] if COUNTS[w] >= 1e-7})
    (ROOT / 'public/js/he/plain.js').write_text('// Made by tools/build_lexicon_he.py: common Hebrew words that look like an answer on some tree.\n'
        '// Guessing one gets a plain "no", not a correction. Spelled without final letters.\n'
        + f"export const PLAIN = new Set(`{' '.join(plain)}`.split(' '));\n", 'utf-8', newline='\n')
    print(len(common), 'common words looked at,', len(plain), 'plain words')
    if '--report' in sys.argv: pathlib.Path(sys.argv[-1]).write_text('\n'.join(report), 'utf-8')


main()
