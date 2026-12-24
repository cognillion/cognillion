"""Builds public/js/en/lexicon.js: thousands of extra accepted answers, and how common every word is.
Also builds public/js/en/plain.js: common English words that are not answers, though they look like one.

Sources
  etymology-db  (Wiktionary etymologies as data)  https://github.com/droher/etymology-db  CC BY-SA
  wordfreq      (how often words are used, from subtitles, books, news, Wikipedia and the web)
                https://github.com/rspeer/wordfreq  Apache 2.0, data CC BY-SA 4.0

The Hebrew edition has a tool of its own, build_lexicon_he.py.
Run this one after changing en/words.js. The README has the commands.
  python tools/build_lexicon.py path/to/etymology.csv.gz [--report review.txt]
"""
import collections, csv, gzip, json, math, pathlib, pickle, re, subprocess, sys, unicodedata
from wordfreq import zipf_frequency, top_n_list

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Our name -> the name etymology-db uses, where they differ.
OTHER = {'PIE': 'Proto-Indo-European', 'Norwegian': 'Norwegian Bokmål'}

# In-between stages. Words are traced through them, but only English words are answers, and only the
# foreign words in words.js are shown on the tree.
STAGES = set("""Latin|Vulgar Latin|Late Latin|Medieval Latin|New Latin|Old Latin|Ecclesiastical Latin|Ancient Greek|Koine Greek|
Byzantine Greek|Middle French|Old French|Anglo-Norman|Old Northern French|Middle English|Old English|Proto-West Germanic|
Proto-Germanic|Old Norse|Old High German|Middle High German|Middle Low German|Old Saxon|Middle Dutch|Old Dutch|Frankish|
Old Spanish|Old Galician-Portuguese|Old Portuguese|Old Italian|Old Occitan|Old Swedish|Old Danish|Proto-Slavic|
Old East Slavic|Old Church Slavonic|Old Polish|Old Czech|Proto-Balto-Slavic|Proto-Italic|Proto-Celtic|Old Irish|Middle Persian|
Old Persian|Sanskrit|Proto-Indo-Iranian|Proto-Indo-Aryan|Proto-Iranian|Proto-Hellenic|Proto-Indo-European|
Spanish|Portuguese|French|Italian|Romanian|Catalan|Occitan|Galician|German|Dutch|Afrikaans|Swedish|Danish|Norwegian Bokmål|
Icelandic|Scots|Yiddish|Irish|Scottish Gaelic|Welsh|Russian|Polish|Czech|Greek|Hindi|Persian|Classical Persian|Arabic""".replace('\n', '').split('|'))

INHERIT = {'inherited_from'}
BORROW = {'borrowed_from', 'derived_from', 'learned_borrowing_from', 'semi_learned_borrowing_from',
          'orthographic_borrowing_from', 'unadapted_borrowing_from'}
BUILT = {'has_prefix_with_root', 'has_suffix_with_root', 'has_confix', 'has_affix', 'compound_of',
         'back-formation_from', 'blend_of', 'clipping_of'}

# Combining forms that carry a word into others: hydro-, nyct-, -odont. They belong to the node named.
# So do in-between stages the database would hang on the wrong half of a word, as "language:word".
COMBINING = {
    'eye': {'oculus': 'oculo- ocul-', 'ὤψ': '-opsy -opia', 'ὀπτικός': 'opto-', 'ὀφθαλμός': 'ophthalmo- ophthalm-'},
    'ferret': {'φέρω': '-phore -phoria -phorous', 'ferre': '-fer -ferous'},
    'lunatic': {'λευκός': 'leuko- leuco- leuk-', 'lūna': 'luni-'},
    'monster': {'μανία': '-mania -manic', 'μάντις': '-mancy -mantic'},
    'vodka': {'ὕδωρ': 'hydro- hydr-'},
    'pioneer': {'πούς': 'podo- -pod -poda -pus', 'pēs': '-ped pedi-'},
    'zodiac': {'βίος': 'bio-', 'ζῷον': 'zoo- -zoon -zoa -zoic'},
    'corner': {'κέρας': 'kerato- cerato- kerat-', 'κρανίον': 'cranio- crani-', 'cornū': '-corn', 'cerebrum': 'cerebro-'},
    'onion': {'ūnus': 'uni-'},
    'organ': {'ἔργον': '-urgy -ergy ergo- -urge', 'ὄργανον': 'organo-',
              'χειρουργός': 'Ancient_Greek:χειρουργία Latin:chirurgia Latin:chirurgicus Medieval_Latin:cirurgia Medieval_Latin:cirurgicalis Old_French:cirurgie Old_French:cirurgiien'},
    'king': {'γένος': 'geno- -gen -geny -genesis -genic -genous', 'γόνος': 'gono- -gony'},
    'courage': {'καρδία': 'cardio- cardi- -cardia'},
    'history': {'ἰδέα': 'ideo-', 'εἶδος': '-oid', '*wīsǭ': '-wise'},
    'feather': {'πτερόν': 'ptero- -ptera pter- -pterous -pteryx'},
    'waltz': {'ἕλιξ': 'helico- helic-'},
    'wheel': {'κύκλος': 'cyclo- cycl- -cycle', 'τέλος': 'teleo-', 'πάλιν': 'palin-'},
    'pony': {'παῖς': 'paedo- pedo- paed- ped- paido-'},
    'bugle': {'βοῦς': 'bu- bous-', 'βούτυρον': 'butyro- butyr-'},
    'true': {'δένδρον': 'dendro- -dendron dendr-'},
    'noun': {'ὄνομα': '-onym onomato- onomat-', 'nōmen': 'nomin-'},
    'fairy': {'φωνή': '-phone phono- -phony phon-'},
    'soccer': {'socius': 'socio-'},
    'selfie': {'ἴδιος': 'idio-', 'ἔθνος': 'ethno-', 'ἦθος': 'etho-', 'sōlus': 'soli-'},
    'quarantine': {'τέτταρες': 'tetra- tetr-', 'quattuor': 'quadri- quadr- quad-'},
    'yoga': {'ζυγόν': 'zygo- zyg-'},
    'guru': {'βαρύς': 'bary-', 'βάρος': 'baro-'},
    'villain': {'οἶκος': 'eco-'},
    'nemesis': {'νόμος': '-nomy'},
    'spice': {'σκοπός': '-scope -scopy', 'speciēs': '-specific'},
    'demon': {'δῆμος': 'demo-', 'δαίμων': 'demono-'},
    'bus': {'omnis': 'omni-'},
    'punch': {'πέντε': 'penta- pent-', 'quīntus': 'quint-'},
    'nest': {'ἕδρα': '-hedron -hedral'},
    'dress': {'rēctus': 'recti- rect-', 'ὄρεξις': '-orexia'},
    'restaurant': {'στάσις': '-stasis -static', 'ἱστός': 'histo-', 'ἵστημι': '-stat'},
    'legend': {'λόγος': '-logy -logist -logical'},
    'mister': {'μέγας': 'mega- megalo-'},
    'disaster': {'ἄστρον': 'astro-'},
    'cholera': {'χλωρός': 'chloro- chlor-'},
    'meal': {'μέτρον': '-meter -metry -metric'},
    'atom': {'τέμνω': '-tomy -ectomy -tome'},
    'pretzel': {'βραχύς': 'brachy-', 'βραχίων': 'brachio-'},
    'platinum': {'πλατύς': 'platy-'},
    'street': {'strātum': 'strato-', 'στέρνον': 'sterno-'},
    'fleet': {'πλοῦτος': 'pluto-', 'πνεύμων': 'pneumono-', 'pulmō': 'pulmono-'},
    'sewer': {'aqua': 'aqua- aqui-'},
    'interest': {'ὄντος': 'onto-'},
    'molar': {'ἄμυλον': 'amylo-'},
    'thug': {'στέγω': 'stego- stegano-'},
    'trophy': {'τροπή': '-tropy -tropic -tropism -tropia', 'τρόπος': 'tropo-'},
    'neon': {'νέος': 'neo-'},
    'thyme': {'θυμός': '-thymia'},
    'gorgeous': {'vorāre': '-vore -vorous'},
    'ensemble': {'ὁμός': 'homo- homeo- homoeo-'},
}

# Wrong turns found by reading the report: a different word that happens to be spelled the same.
# "Language:word" drops the word and all that hangs from it; "Language:word>" only what hangs from it.
BLOCK = json.loads((ROOT / 'tools' / 'blocked.json').read_text('utf-8'))

STRESS = {'\u0300', '\u0301', '\u0311', '\u030f', '\u0303', '\u0304'}  # marks dictionaries add but nobody writes
STRESSED = {'Russian'}
LIVING = set('English|Spanish|Portuguese|French|Italian|Romanian|Catalan|Occitan|Galician|German|Dutch|Afrikaans|Swedish|Danish|Norwegian Bokmål|Icelandic|Scots|Yiddish|Irish|Scottish Gaelic|Welsh|Russian|Polish|Czech|Greek|Hindi|Persian|Classical Persian|Arabic'.split('|'))
def bare(s, lang):
    """The form dictionaries file a word under. In living languages accents make different words."""
    s = unicodedata.normalize('NFD', s)
    if lang in STRESSED: s = ''.join(c for c in s if c not in STRESS)
    elif lang == 'Old Norse': s = s.replace('\u0304', '').replace('\u0328', '')
    elif lang not in LIVING: s = ''.join(c for c in s if not unicodedata.combining(c))
    return unicodedata.normalize('NFC', s)

SPECIAL = {'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ø': 'o', 'þ': 'th', 'ð': 'd', 'ł': 'l', 'đ': 'd', 'ı': 'i', 'ς': 'σ'}
CRUDE = re.compile('मदर|fuck|shit|porn|negr|neger|puffmu|nazi|pa?e?doph|pa?edofi|pedosek|педофи|pederast|infantoph|nigg|nigf|incest|encul|gilipoll|soplapoll|pollazo|chuloput|slut|κωλο|(fan|twi|pol|paul|evo)tard$|wagecuck')
def normalize(s):
    """Must match normalize() in game.js."""
    s = ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.category(c).startswith('M'))
    s = ''.join(SPECIAL.get(c, c) for c in s)
    return ''.join(c for c in s if unicodedata.category(c) in ('Ll', 'Lo', 'Nd'))

def load(path):
    cache = pathlib.Path(path).with_suffix('.pkl')
    if cache.exists(): return pickle.loads(cache.read_bytes())
    keep, words = INHERIT | BORROW | BUILT | {'has_prefix', 'has_suffix'}, collections.OrderedDict()
    with gzip.open(path, 'rt', encoding='utf-8', newline='') as f:
        for x in csv.DictReader(f):
            if x['reltype'] in keep and x['related_term']:
                term = x['related_term']
                if x['reltype'] == 'has_prefix' and not term.endswith('-'): term += '-'
                if x['reltype'] == 'has_suffix' and not term.startswith('-'): term = '-' + term
                words.setdefault((sys.intern(x['lang']), x['term']), []).append((x['reltype'], sys.intern(x['related_lang']), term))
    cache.write_bytes(pickle.dumps(words))
    return words

def zipf(form):
    z = zipf_frequency(form, 'en')
    # wordfreq guesses at hyphenated words from their parts, which makes them look far too common.
    if '-' in form: z = max(zipf_frequency(form.replace('-', ''), 'en'), min(z - 2, 3))
    return round(max(z, 0), 1)

# Common endings, as [ending, what the dictionary has instead]
ENDINGS = [('s', ''), ('es', ''), ('ies', 'y'), ('ied', 'y'), ('ed', ''), ('ed', 'e'), ('ing', ''), ('ing', 'e'), ('er', ''), ('er', 'e'), ('est', ''), ('ly', ''), ('ness', '')]

def main():
    trees = json.loads(subprocess.run(
        ['node', '--input-type=module', '-e', "import {WORDS} from './public/js/en/words.js';import {RULES} from './public/js/en/rules.js';import {parse} from './public/js/game.js';console.log(JSON.stringify(parse(WORDS, RULES)))"],
        cwd=ROOT, capture_output=True, check=True, encoding='utf-8').stdout)
    words = load(sys.argv[1])
    children, pages = collections.defaultdict(list), collections.defaultdict(list)
    for key, rels in words.items():
        pages[key[0], bare(key[1], key[0])].append(key)
        for kind, lang, term in rels:
            children[lang, bare(term, lang)].append(key)

    out, report, trails = {}, [], {}
    for tree in trees:
        blocked = BLOCK.get(tree['word'], [])
        # Curated nodes come first; parse() has put the "+" words after them, and the ghost of a join last.
        tree['nodes'], more = tree['nodes'][:tree['curated']], [n for n in tree['nodes'][tree['curated']:] if not n.get('ghost')]
        # (language, bare form) -> node number. Reconstructed forms keep their star.
        spot, taken = {}, set()
        for n in tree['nodes']:
            # Several different roots can be written the same way, such as *men- "think", "stay" and
            # "stick out", and the database doesn't say which is meant. So nothing is hung on a root.
            if n['lang'] == 'PIE': continue
            for form in [n['form'], *n['aliases']]:
                spot.setdefault((OTHER.get(n['lang'], n['lang']), bare(form, OTHER.get(n['lang'], n['lang']))), n['id'])
                taken.add((n['lang'], normalize(form)))
            if n['reconstructed'] and n['lang'] == 'Proto-Germanic':
                spot.setdefault(('Proto-West Germanic', bare(n['form'], 'PWG')), n['id'])
        affixes, trail = set(), {}
        for form, parts in COMBINING.get(tree['word'], {}).items():
            node = next(n for n in tree['nodes'] if n['form'] == form)
            for part in parts.split():
                if ':' in part:
                    l, stage = part.replace('_', ' ').split(':')
                    spot.setdefault((l, bare(stage, l)), node['id'])
                    continue
                for l in ['English', *STAGES]: spot.setdefault((l, part), node['id'])
                affixes.add(part)
        decoys = {k for d in tree['decoys'] for k in d['keys']}
        start = normalize(tree['word'])
        curated = [max(zipf(f) for f in [n['form'], *n['aliases']]) if n['lang'] == 'English' else 0 for n in tree['nodes']]
        extra = []
        ids = {n['id']: f"{n['form']} ({n['lang']})" for n in tree['nodes']}
        names = {n['id']: f"{OTHER.get(n['lang'], n['lang'])}:{n['form']}" for n in tree['nodes']}

        for n in more:
            db_lang = OTHER.get(n['lang'], n['lang'])
            flag = '~' if n['borrowed'] else '+'
            node = len(tree['nodes']) + len(extra)
            spot.setdefault((db_lang, bare(n['form'], db_lang)), node)
            taken.add((n['lang'], normalize(n['form'])))
            ids[node], names[node] = f"{n['form']} ({n['lang']})", f"{db_lang}:{n['form']}"
            extra.append([flag + n['form'], n['parent'], zipf(n['form'])])
        frontier = list(dict.fromkeys(k for s in list(spot) for k in children[s]))
        for depth in range(6):
            added = []
            for key in frontier:
                db_lang, term = key
                k = (db_lang, bare(term, db_lang))
                if k in spot: continue
                # Its first listed source that is on the tree is the closest one.
                source = next(((kind, spot[l, bare(t, l)], t) for kind, l, t in words[key] if (l, bare(t, l)) in spot and (l, bare(t, l)) != k), None)
                if not source: continue
                kind, parent, via = source
                if f'{db_lang}:{term}' in blocked or f'{names[parent]}>' in blocked: continue
                if term.startswith('-') or term.endswith('-'):
                    continue  # only the combining forms listed above are followed; others join unrelated words
                if db_lang in STAGES and ' ' not in term:
                    if normalize(term) not in decoys:
                        spot[k] = parent
                        trail[term] = f'{term} ({db_lang}) < {via}'
                        added.append(k)
                    continue
                if db_lang != 'English' or ' ' in term or re.search(r"[\d.'μ]", term) or term != term.strip('*'): continue
                norm = normalize(term)
                if len(norm) < 2 or CRUDE.search(norm) or norm in decoys or ('English', norm) in taken: continue
                if norm == start: continue  # typing the prompt back shouldn't win anything new
                z = zipf(term)
                if '-' in term:  # to-night -> tonight, where that is what people write
                    joined = term.replace('-', '')
                    if zipf_frequency(joined, 'en') > 1: term = joined
                # English builds words endlessly (nightmarelike...). Keep unmeasured ones only near the curated tree.
                if not z and (via in affixes or (kind not in BORROW | INHERIT and parent >= len(tree['nodes']))): continue
                if not z and re.search('(eth|est)$', term): continue  # doubteth, doubtest
                taken.add(('English', norm))
                node = len(tree['nodes']) + len(extra)
                spot[k] = node
                if via in trail: trails[f'{tree["word"]}/{term}/{db_lang}'] = trail[via]
                ids[node] = f'{term} (English)'
                names[node] = f'{db_lang}:{term}'
                flag = '~' if kind in BORROW else '' if kind in INHERIT else '+'
                extra.append([flag + term, parent, z])
                added.append(k)
            frontier = list(dict.fromkeys(c for s in added for c in children[s]))
        out[tree['word']] = {'freq': curated, 'extra': extra}
        report.append(f"\n=== {tree['word']}: {len(extra)} extra")
        by = collections.defaultdict(list)
        for e in extra: by[ids[e[1]]].append(e)
        for parent, es in sorted(by.items(), key=lambda p: -len(p[1])):
            report.append(f'  {parent}: ' + ', '.join(f'{e[0]} {e[2] or ""}' for e in sorted(es, key=lambda e: -e[2])))
        # Curated words the database can't connect to the rest of the tree: worth a second look.
        lost = [f"{n['form']} ({n['lang']}) under {ids[n['parent']]}" for n in tree['nodes'] if n['parent'] >= 0 and not n['reconstructed'] and not any(
            (l, bare(t, l)) in spot for f in [n['form'], *n['aliases']] for key in pages[OTHER.get(n['lang'], n['lang']), bare(f, OTHER.get(n['lang'], n['lang']))] for _, l, t in words[key])]
        report.append('  UNCONFIRMED: ' + '; '.join(lost))

    lines = ['// Made by tools/build_lexicon.py. Don\'t edit by hand: change words.js and run it again.',
             '// freq: how common each word in words.js is. extra: more accepted answers, one per line:',
             '// form | id of its parent word | frequency. "~" borrowed, "+" built from its parent. All are English.',
             '// Frequencies are on the Zipf scale: 7 is "the", 5 is everyday, 3 is once per million words, 0 is unmeasured.',
             '// Word families: Wiktionary via etymology-db, CC BY-SA. Frequencies: wordfreq, CC BY-SA 4.0.',
             'export const LEXICON = {']
    for word, d in out.items():
        rows = '\n'.join('|'.join(str(v) for v in e).rstrip('|') for e in d['extra'])
        lines.append(f'  {json.dumps(word)}: {{ freq: {json.dumps(d["freq"], separators=(",", ":"))}, extra: String.raw`\n{rows}` }},')
    (ROOT / 'public/js/en/lexicon.js').write_text('\n'.join(lines) + '\n};\n', 'utf-8', newline='\n')

    # Common English words that are spelled almost like an answer, or just like a foreign word on a tree.
    # A player who types one means that word, so it gets a plain no: no correction, no Latin.
    # Word lists from the web are full of misspellings too. A word that no dictionary has, and that is far rarer than
    # the answer it looks like, is one of those.
    english = {normalize(w): w for w in reversed(top_n_list('en', 60000)) if w.isalpha() and w.isascii()}
    real = {normalize(t): t for l, t in words if l == 'English' and t.isalpha() and t.isascii()}
    known = lambda w: any(s in real for s in [w, *(w[:-len(e)] + t for e, t in ENDINGS if w.endswith(e))])
    common = {w for w in english} | {w for w, t in real.items() if len(w) > 3 and zipf_frequency(t, 'en') >= 1.6}
    looks = json.loads(subprocess.run(['node', 'tools/lookalikes.mjs', 'en'], cwd=ROOT, input=json.dumps(sorted(common)),
                                      capture_output=True, check=True, encoding='utf-8').stdout)
    plain = {w for w, form in looks.items() if known(w) or zipf_frequency(w, 'en') > zipf_frequency(form, 'en') - 1.5}
    for tree in trees:
        plain |= {k for n in tree['nodes'] if n['lang'] != 'English' for k in n['keys'] if k in english and zipf_frequency(english[k], 'en') >= 2.8}
    (ROOT / 'public/js/en/plain.js').write_text('// Made by tools/build_lexicon.py: common English words that look like an answer, or like a foreign word, on some tree.\n'
        '// Guessing one gets a plain "no", not a correction.\n'
        + f"export const PLAIN = new Set(`{' '.join(sorted(plain))}`.split(' '));\n", 'utf-8', newline='\n')
    print(len(plain), 'plain words')

    if '--report' in sys.argv: report += ['', 'TRAILS'] + [f'{k}: {v}' for k, v in trails.items()]
    if '--report' in sys.argv: pathlib.Path(sys.argv[-1]).write_text('\n'.join(report), 'utf-8')
    print({w: len(d['extra']) for w, d in out.items()})

main()
