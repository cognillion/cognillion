// node drafts/review-dec31/counts.mjs : the counts quoted in HANDOFF.md. Reads the word lists, writes nothing.
const js = (p) => import(new URL(`../../public/js/${p}`, import.meta.url));
const FINAL = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
const letters = (s) => [...s.toLowerCase().normalize('NFD')].filter((c) => /\p{L}/u.test(c)).map((c) => FINAL[c] ?? c);
/** The longest run of letters that both have in the same order, gaps allowed. */
const common = (a, b) => {
  const d = Array(b.length + 1).fill(0);
  for (const x of a) { let p = 0; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = x === b[j - 1] ? p + 1 : Math.max(d[j], d[j - 1]); p = t; } }
  return d[b.length];
};
const alike = (a, b) => { const [x, y] = [letters(a), letters(b)]; return (2 * common(x, y)) / (x.length + y.length); };
const percent = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '-');

for (const lang of ['en', 'he']) {
  const { WORDS } = await js(`${lang}/words.js`); const { QUESTIONS } = await js(`${lang}/questions.js`);
  const trees = new Map(WORDS.split(/^# /m).slice(1).map((b) => [b.split('\n')[0].trim(), b.split('\n')]));
  const rounds = QUESTIONS.trim().split('\n').map((l) => l.split(': ')).filter(([w]) => trees.has(w));
  // Two players who know nothing: one takes the word spelled most like the puzzle word, the other the one spelled least like it. Ties are shared.
  for (const [who, best] of [['most alike', Math.max], ['least alike', Math.min]]) {
    const won = [0, 0, 0, 0, 0]; const asked = [0, 0, 0, 0, 0];
    for (const [word, line] of rounds) line.split(', ').forEach((q, i) => {
      const s = q.split('/').map((o) => alike(word, o)); const top = best(...s);
      asked[i]++; if (s[0] === top) won[i] += 1 / s.filter((v) => v === top).length;
    });
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    console.log(lang, 'words', rounds.length, 'questions', sum(asked), `picks the ${who}:`, percent(sum(won), sum(asked)), 'by question', won.map((n, i) => `${percent(n, asked[i])} of ${asked[i]}`).join(', '));
  }
  let cards = 0; let named = 0;
  for (const [word, line] of rounds) for (const q of line.split(', ')) {
    const right = q.split('/')[0];
    const row = trees.get(word).map((l) => l.split('|').map((x) => x.trim())).find((r) => r.length > 3 && r[0].replace(/^~/, '').split(' = ')[0] === right);
    if (row?.[3]) { cards++; if (row[3].toLowerCase().includes(word.toLowerCase())) named++; }
  }
  console.log(lang, 'cards of right answers:', cards, ' that name the puzzle word:', named);
  console.log(lang, 'false friends (!!):', WORDS.match(/^ *!! /gm).length, ' other wrong answers and twins (!):', WORDS.match(/^ *! /gm).length);
}
