// What the sidebar tells about each word: where it has been (`path`: language, form, meaning), what happened on the way, and where it's found in an old book.
// Checked on December 31, 2026 and January 1, 2027; the sources are in HANDOFF.md. A word's page opens only after the word has been found. A paragraph that would give away something that's still to come is written as [n, text], and shows only after question n.
// A form with a star was never written down: it was worked out by comparing later languages.
/** Places on the map behind a word's page, in degrees north and east. They stand for a language and its time, not for the spot where a word was first used. What lies beyond the map comes in from its edge. */
const PLACES = { athens: [38, 23.7], rome: [41.9, 12.5], pompeii: [40.7, 14.5], florence: [43.8, 11.3], genoa: [44.4, 8.9], lyon: [45.8, 4.8], paris: [48.9, 2.3], toledo: [39.9, -4], london: [51.5, -0.1], edinburgh: [56, -3.2], prague: [50.1, 14.4], freiberg: [50.9, 13.3], basel: [47.6, 7.6], jutland: [55.6, 9.2], steppe: [48.5, 36], jerusalem: [31.8, 35.2], telaviv: [32.1, 34.8], galilee: [32.8, 35.4], syria: [34.8, 38.5], babylon: [32.5, 44.4], baghdad: [33.3, 44.4], arabia: [25, 44], america: 'west' };
/** Where a step of a path is, by how its label begins. A step can also name its place itself, as its fifth piece. A question mark: nobody knows for sure, and the map says so. */
const WHERE = {
  en: [['Long before', 'steppe?'], ['Early Germanic', 'jutland'], ['Greek', 'athens'], ['Kepler', 'prague'], ['Latin', 'rome'], ['Spoken Latin', 'lyon'], ['Medieval Latin', 'lyon'], ['Italian', 'florence'], ['Spanish', 'toledo'], ['French', 'paris'], ['Old French', 'paris'], ['German', 'freiberg'], ['Scots', 'edinburgh'], ['Old English', 'london'], ['English', 'london'], ['Since', 'london']],
  he: [['שורש שמי', 'syria?'], ['תנ״ך', 'jerusalem'], ['לשון חכמים', 'galilee'], ['ערבית', 'baghdad'], ['לטינית של', 'toledo'], ['המאה ה־16', 'basel'], ['לטינית', 'rome'], ['צרפתית', 'paris'], ['אנגלית, 1968', 'america'], ['אנגלית', 'london'], ['עברית', 'telaviv'], ['סלנג', 'telaviv'], ['היום', 'telaviv']],
};
const BOOK = {
  en: {
    focus: {
      path: [['Latin', 'focus', 'hearth'], ['Kepler’s Latin, 1604', 'focus', 'burning point'], ['English, 1600s', 'focus', 'where it all comes together']],
      text: ['In a Roman house the focus was the hearth. It cooked the dinner and kept everybody warm, and it belonged to the gods of the household. On feast days it was hung with garlands.', 'In 1604 the astronomer Johannes Kepler needed a name for the spot where a lens brings light together. Hold a lens or a curved mirror to the sun and that spot will set paper on fire, which is probably why he called it the hearth. He was writing in Latin. English picked the word up a few decades later.', [2, 'The Romans had another word for fire itself, ignis, the one in ignite. But in the streets the hearth took its place, and that’s where Italian fuoco and French feu come from.']],
      quote: ['And sorry about the focus, it was a selfie.', 'An Australian forum, 2002. It’s the oldest selfie anybody has found, and it’s blurry.'],
    },
    foyer: {
      path: [['Latin', 'focus', 'hearth'], ['Spoken Latin', 'focarium', 'fireplace'], ['French', 'foyer', 'hearth, home'], ['English, 1800s', 'foyer', 'entrance hall']],
      text: ['In French, foyer is still the hearth, and also the home around it.', 'Theaters had a room with a fire. In one of them the actors waited for their turn, and in another the audience came to get warm between the acts. That second room is the one that English borrowed.', 'Later hotels had a foyer, and then apartments. The fire stayed behind in France.'],
    },
    curfew: {
      path: [['Latin', 'focus', 'hearth'], ['French', 'feu', 'fire'], ['Old French', 'cuevrefeu', 'cover the fire'], ['English, 1300s', 'curfew', 'everybody home']],
      text: ['When the bell rang in the evening, every house covered its fire with ashes, or with a metal lid that was called a curfew too. In the morning the embers were still glowing, and the street hadn’t burned down.', 'People like to tell that William the Conqueror brought the curfew to England, to keep the English indoors. It’s a good tale, but no early writer mentions it.', 'In the English town of Wallingford the curfew bell still rings, every evening around nine. Nobody covers anything.'],
      quote: ['None, since the curfew rung.', 'Shakespeare, Measure for Measure, 1604'],
    },
    focaccia: {
      path: [['Latin', 'panis focacius', 'hearth bread'], ['Italian', 'focaccia', 'flat bread', 0, 'genoa'], ['English, 1800s', 'focaccia', 'the one with the dimples']],
      text: ['The Romans called it panis focacius, hearth bread: a flat loaf, baked in the ashes, with no pan and no oven.', 'The dimples are pressed in with fingertips, so that the olive oil has somewhere to pool.', 'It has cousins all over the Mediterranean: fougasse in Provence, pogača in the Balkans, and bougatsa in Greece, which somehow turned into a custard pie.'],
    },
    fuel: {
      path: [['Latin', 'focus', 'hearth'], ['Medieval Latin', 'focalia', 'the right to firewood'], ['Old French', 'fouaille', 'firewood'], ['English', 'fuel', 'whatever burns']],
      text: ['In medieval law, focalia was a right: you could demand wood for your hearth. French made fouaille of it, and English made fuel.', 'For a long time that’s all it was, a stack of wood by the wall. Then came coal, oil and rockets, and they all kept the name of the fireplace.'],
      quote: ['Well, the fuel is gone that maintained that fire.', 'Shakespeare, Henry V, 1599. The fire is Bardolph’s red nose, and the fuel was Falstaff’s wine.'],
    },
    fuego: {
      path: [['Latin', 'focus', 'hearth'], ['Spanish', 'fuego', 'fire']],
      text: ['Classical Latin for fire was ignis. It lost nearly everywhere, and to the fireplace: fuego in Spanish, fuoco in Italian, feu in French, fogo in Portuguese and foc in Romanian.', 'In 1520 Magellan sailed past a shore at the end of the world and saw fires all along it. People lived there, and it was cold. The land is still called Tierra del Fuego. Some say that he first called it the land of smoke.'],
    },
    fusillade: {
      path: [['Latin', 'focus', 'hearth'], ['Spoken Latin', 'focilis', 'of fire'], ['French', 'fusil', 'flint steel, then a gun'], ['English, 1800s', 'fusillade', 'many shots at once']],
      text: ['A fusil was first the piece of steel that struck sparks from a flint. Then it was the whole gun that worked that way.', 'A fusillade is many of them at once. Now critics fire them too, at films.'],
    },
    grammar: {
      path: [['Greek', 'gramma', 'something written, a letter'], ['Greek', 'grammatikē', 'the art of letters'], ['Old French', 'gramaire', 'Latin, and all of learning'], ['English, 1300s', 'grammar', 'the rules']],
      text: ['Greek children began with the letters, and the man who taught them was the grammatistes, the letter man.', 'In the Middle Ages grammar meant Latin, and with it everything that could be learned from books. The English schools that taught it are still called grammar schools.', 'Old English had its own word for it: stæfcræft, staff-craft. A stæf was a stick, and also a letter.'],
      quote: ['Grammar is the key that unlocks the meaning of the books.', 'Ælfric, an English abbot, around 995. His word for it was stæfcræft.'],
    },
    graffiti: {
      path: [['Greek', 'graphein', 'to write'], ['Latin', 'graphium', 'a pen'], ['Italian', 'graffio', 'a scratch', 0, 'pompeii'], ['English, 1851', 'graffiti', 'old scribbles in Pompeii'], ['Since the 1870s', 'graffiti', 'new ones too']],
      text: ['When Vesuvius buried Pompeii in the year 79, it also kept what people had scribbled on its walls: greetings, insults, alphabets, birds, ships and gladiators. More than 11,000 of them have been recorded.', 'Italians called them graffiti, little scratches, from a word that probably goes back to the Roman pen. English took it over in 1851, and some twenty-five years later it was used for fresh ones too.', 'One is a graffito, and two are graffiti. Hardly anybody says so.'],
      quote: ['I’m amazed, wall, that you haven’t collapsed under the scribbles of so many people.', 'Somebody in the basilica of Pompeii, before the year 79'],
    },
    glamour: {
      path: [['Greek', 'grammatikē', 'the art of letters'], ['Old French', 'gramaire', 'learning'], ['Scots, 1700s', 'glamour', 'a magic spell'], ['English', 'glamour', 'what film stars have']],
      text: ['Grammar was book learning, and whoever could read old books could surely do other things too. In Scotland the word slipped into glamour, and that was a spell over your eyes: you saw what wasn’t there.', 'Walter Scott made it known in England in the early 1800s. In Hollywood the spell was a matter of lighting.'],
      quote: ['Ye gipsy-gang that deal in glamour, and you, deep-read in hell’s black grammar, warlocks and witches …', 'Robert Burns, 1789. He put the two cousins into one rhyme.'],
    },
    photograph: {
      path: [['Greek', 'phōs + graphein', 'light + to write'], ['English, 1839', 'photograph', 'written with light']],
      text: ['In 1839 the astronomer John Herschel used this word for the new pictures that the sun made by itself. Others hit on it at about the same time.', 'There were other names for them too, like photogene and heliograph. They lost.'],
    },
    graft: {
      path: [['Greek', 'grapheion', 'a pen'], ['Latin', 'graphium', 'a pen'], ['Old French', 'grafe', 'a pen'], ['English, 1400s', 'graft', 'a pointed twig']],
      text: ['To grow good apples on a wild tree, you cut a twig to a point and set it into the other tree. Somebody thought that the twig looked like a pen.', 'Surgeons took the word over for skin. The graft that politicians take is probably another word.'],
    },
    gram: {
      path: [['Greek', 'gramma', 'a letter, and a tiny weight'], ['French, 1795', 'gramme', 'a thousandth of a kilo'], ['English', 'gram', 'about one paperclip']],
      text: ['The Greek weight was a twenty-fourth of an ounce. When the French threw out all their old measures, they needed new names for the new ones, and they liked them Greek.'],
    },
    graphite: {
      path: [['Greek', 'graphein', 'to write'], ['German, 1789', 'Graphit', 'what you write with'], ['English, 1790s', 'graphite', 'the gray in a pencil']],
      text: ['For a long time people took the gray stuff in their pencils for lead, and we still call it that. The mineralogist Abraham Gottlob Werner gave it a name of its own in 1789, after what it’s good for.'],
    },
    crab: {
      path: [['Long before Greek', '*gerbʰ-', 'to scratch'], ['Early Germanic', '*krabbô', 'crab'], ['Old English', 'crabba', 'probably “the scratcher”'], ['English', 'crab', 'it still does']],
      text: ['One old word for scratching went two ways. In Greek it turned into graphein. People scratched their letters into wax and clay, and so the word came to mean writing. Grammar, graffiti, photograph and paragraph all come from there.', 'In the north it stayed what it was. It gave English carve, and probably also the name of the animal that scratches its way over the sand.', 'The forms with a star were never written down. They were worked out by comparing the languages that came later.'],
    },
    weeds: {
      manners: ['the hand', 'Latin for', 'Latin manus, the hand. Manners were first a way of handling things.'],
      numbers: ['to share out', 'Maybe from', 'Latin numerus. It may go back to an old root for sharing out.'],
      'his dagger': ['nobody knows', 'Its origin?', 'Nobody knows for sure where dagger comes from.', 'lost'],
      'his staff': ['a stick, a letter', 'Old English for', 'Old English stæf was a stick, and also a letter. Grammar was stæfcræft, staff-craft.', 'spindle'],
      mosaic: ['the Muses', 'Probably Greek:', 'Probably from the Muses, the Greek goddesses of the arts. The museum is named for them too.'],
      fresco: ['fresh', 'Italian for', 'Italian for fresh. The paint goes on while the plaster is still wet.'],
      Berlin: ['a swamp', 'Probably Slavic for', 'Probably from a Slavic word for a swamp. The bear on its coat of arms is there because Ber- sounds like the German Bär.'],
      'New York': ['yew trees', 'Probably Celtic for', 'York, the old one in England, was Eboracum to the Romans. That’s probably a Celtic name, from the yew tree.'],
      snail: ['to creep', 'Germanic for', 'From an old word for creeping. Snake and sneak may well be its cousins.'],
      lobster: ['a locust', 'Maybe Latin for', 'Nobody is sure. Maybe Latin locusta, a grasshopper: the Romans knew a “locust of the sea”, some shrimp or lobster. Or else an Old English word for a spider, loppe.'],
      window: ['wind + eye', 'Old Norse for', 'Vikings called it a “wind-eye”: a hole in the wall that let the smoke out and the weather in. Glass came later.'],
      table: ['a plank', 'Latin for', 'Latin tabula was a plank, or a board to write on. A tablet is a little one.'],
      kettle: ['a little bowl', 'Maybe Latin for', 'Probably from Latin catillus, a little bowl. Some think that an old Germanic word got mixed in.'],
      chimney: ['a furnace', 'Greek for', 'Greek kaminos, a furnace. In Latin a caminata was a room with a fireplace, and a chimney was first the fireplace itself. Only later did it become the pipe above it.'],
      alarm: ['to arms!', 'Italian for', 'Italian all’arme, “to arms!” A sentry shouted it when the enemy came. Now a phone does it every morning.'],
      bonfire: ['bone + fire', 'English, from', 'A “bone fire”. In the Middle Ages they really did burn bones on it, outdoors, at midsummer.'],
      'douse it': ['nobody knows', 'Its origin?', 'Nobody is sure where douse comes from. In the 1500s it could mean to hit.', 'lost'],
      'feed it': ['food', 'English, from', 'Old English fedan, from the word for food.'],
    },
    link: (word) => `https://en.wiktionary.org/wiki/${word}#${word === 'fuego' ? 'Spanish' : 'English'}`,
  },
  he: {
    מכחול: {
      path: [['שורש שמי', 'כ־ח־ל', 'לצבוע את העיניים'], ['לשון חכמים', 'מכחול', 'מקל לאיפור העיניים'], ['היום', 'מכחול', 'כלי של ציירים']],
      text: ['במשנה המכחול הוא כלי קטן עם שני ראשים: חוד, שמורח כוחל סביב העין, וכף זעירה בצד השני, כנראה לניקוי האוזן. חכמים דנים שם מה דינו כשראש אחד נשבר, כי עם הראש השני עוד אפשר לעבוד.', 'הציירים קיבלו את המילה הרבה אחר כך. אפשר לצייר חיים שלמים ולא לחשוב אפילו פעם אחת על איפור.'],
      quote: ['מכחול שניטל הכף, טמא מפני הזכר.', 'משנה, כלים יג, ב. הכף היא זו של האוזן, והזכר הוא החוד.'],
    },
    כוחל: {
      path: [['שורש שמי', 'כ־ח־ל', 'לצבוע את העיניים'], ['לשון חכמים', 'כוחל', 'אבקה לעיניים'], ['ערבית', 'כֻּחל', 'אותה אבקה']],
      text: ['אבקה כהה, ממחצב טחון. במצרים העתיקה מרחו אותה גברים, נשים וילדים.', 'השם כמעט זהה בעברית, בארמית ובערבית. כשמילה גרה אצל שלוש אחיות, קשה לומר מי לקחה ממי.'],
      quote: ['כחול, כדי לכחול עין אחת.', 'משנה, שבת ח, ג. זאת הכמות הקטנה ביותר שנחשבת.'],
    },
    אלכוהול: {
      path: [['ערבית', 'אל־כֻּחל', 'האבקה לעיניים'], ['לטינית של אלכימאים', 'alcohol', 'אבקה דקה מאוד'], ['המאה ה־16', 'alcohol vini', 'תמצית היין'], ['היום', 'אלכוהול', 'בלי היין']],
      text: ['אלכימאים באירופה לקחו את המילה מן הערבית יחד עם ה״אל״, שהיא בסך הכול ה״א הידיעה. בהתחלה קראו כך לכל אבקה דקה מאוד, ואחר כך לכל דבר טהור ומזוקק.', 'במאה ה־16 כתב הרופא פרצלסוס על alcohol vini, המיטב שבתוך היין. עם הזמן נשמט היין, ונשאר האלכוהול.', 'בעברית יש גם כוהל, בלי ה״אל״. הכימאים אוהבים אותו יותר.'],
    },
    כחול: {
      path: [['שורש שמי', 'כ־ח־ל', 'לצבוע את העיניים'], ['עברית', 'כחול', 'צבע השמיים']],
      text: ['בתנ״ך יש תכלת, יש ים ויש שמיים, אבל איש לא אומר שהם כחולים. כתוב שם ״כְּחוֹל הַיָּם״, וזה בכלל החול: כמו החול שעל שפת הים.', 'רוב המילונים גוזרים את שם הצבע מן האבקה לעיניים, אף שהיא אפורה־שחורה. יש מי שמפקפק בזה.'],
    },
    'אלכוג׳ל': {
      path: [['ערבית', 'אל־כֻּחל', 'האבקה לעיניים'], ['עברית', 'אלכוהול + ג׳ל', ''], ['עברית', 'אלכוג׳ל', 'לידיים בלבד']],
      text: ['ב־2020 הוא עמד בכל כניסה. מאבקה לעיניים נעשה דבר שממש לא כדאי להכניס לעין.', 'הג׳ל הוא קיצור של ג׳לטין, מן המילה הלטינית לקפוא. גם הג׳לטו משם.'],
    },
    וורקוהוליק: {
      path: [['אנגלית', 'alcoholic', 'מכור לאלכוהול'], ['אנגלית, 1968', 'workaholic', 'מכור לעבודה'], ['עברית', 'וורקוהוליק', 'עדיין במשרד']],
      text: ['זה התחיל כבדיחה: כבר ב־1947 כתב עיתון בטורונטו על Workaholics Synonymous, במקום אלכוהוליסטים אנונימיים. ב־1968 כתב הפסיכולוג ויין אוטס על התופעה ברצינות, והמילה נשארה.', 'האנגלית חתכה את alcoholic לא במקום, והזנב הקטוע נדבק מאז לכל התמכרות: לקניות, לשוקולד, לעבודה.'],
    },
    לכחול: {
      path: [['שורש שמי', 'כ־ח־ל', 'לצבוע את העיניים'], ['תנ״ך', 'כָּחַלְתְּ', 'איפרת', 0, 'babylon'], ['עברית', 'לכחול', 'לאפר בכוחל']],
      text: ['הפועל מופיע בתנ״ך פעם אחת. זו לא מחמאה, זה באמצע נזיפה ארוכה.'],
      quote: ['רָחַצְתְּ, כָּחַלְתְּ עֵינַיִךְ וְעָדִית עֶדִי.', 'יחזקאל כג, מ'],
    },
    'מג׳נון': {
      path: [['ערבית', 'ג׳נּ', 'לכסות, להסתיר', 0, 'arabia'], ['ערבית', 'מג׳נון', 'מי ששד נכנס בו', 3, 'arabia'], ['עברית', 'מג׳נון', 'משוגע']], // the middle step gives the answer away
      text: ['מג׳נון הוא גם שם. כך קראו לקיס, משורר ערבי מן המאה השביעית. לפי האגדה הוא אהב את לילא, אביה סירב, והוא יצא מדעתו ונדד במדבר. מאז הוא מג׳נון לילא, המשוגע של לילא.', 'גם השיר ״ליילה״ של אריק קלפטון נקרא על שם האהבה הזאת.'],
    },
    'ג׳ין': {
      path: [['ערבית', 'ג׳נּ', 'לכסות, להסתיר', 0, 'arabia'], ['ערבית', 'ג׳ין', 'המוסתר', 0, 'arabia'], ['עברית', 'ג׳ין', 'שד מן האגדות']],
      text: ['הג׳ינים הם יצורים שאי אפשר לראות. לפי הקוראן הם נבראו מאש, ויש ביניהם טובים ורעים.', 'רוב המילונים קושרים את השם לפועל ״לכסות, להסתיר״. את מג׳נון, מי שג׳ין נכנס בו, הערבית גזרה מאותו שורש.', 'הג׳ין שעם הטוניק הוא מילה אחרת לגמרי, מן השם ההולנדי של הערער.'],
    },
    'לג׳נן': {
      path: [['ערבית', 'ג׳נּן', 'לשגע', 0, 'arabia'], ['סלנג', 'לג׳נן', 'לשגע']],
      text: ['מי שמג׳נן אותך עושה ממך מג׳נון. בסלנג העברי זה עבר כמעט בלי שינוי.'],
    },
    'ג׳ננה': {
      path: [['ערבית', 'ג׳נּ', 'להסתיר, ומשם ג׳ין', 0, 'arabia'], ['סלנג', 'ג׳ננה', 'התקף של שיגעון']],
      text: ['תמיד ״חוטפים״ ג׳ננה, כמו שחוטפים שפעת. גם המילה זוכרת שזה דבר שבא מבחוץ.'],
    },
    'ג׳יני': {
      path: [['לטינית', 'genius', 'רוח ששומרת על אדם'], ['צרפתית', 'génie', 'רוח'], ['עברית', 'ג׳יני', 'זה מן המנורה']],
      text: ['בתחילת המאה ה־18 תרגם אנטואן גאלאן לצרפתית את ״אלף לילה ולילה״. הוא היה צריך מילה לג׳ין, ובחר ב־génie, רוח מן העולם הרומי. היא לא קרובה שלו, היא רק נשמעת כמעט אותו דבר.', 'כך יש לג׳יני שתי משפחות: אחת של צליל ואחת של משמעות.'],
    },
    גן: {
      path: [['שורש שמי', 'ג־נ־ן', 'לכסות, להגן'], ['תנ״ך', 'גן', 'מקום מגודר'], ['היום', 'גן', 'גם לבני שלוש']],
      text: ['הגן של התנ״ך הוא קודם כול מקום סגור. ״גַּן נָעוּל אֲחֹתִי כַלָּה״, כתוב בשיר השירים: אם אפשר לנעול אותו, יש לו גדר.', 'גן הילדים נולד בגרמניה, ב־1840. פרידריך פרבל חשב שהילדים הם השתילים, והעברית תרגמה את השם מילה במילה.', 'בערבית קוראים לגן העדן ג׳נה, מאותו שורש. השד, המשוגע וגן העדן יושבים שם על ענף אחד.'],
    },
    weeds: {
      מרדים: ['ר־ד־ם', 'השורש העברי', 'מן ר־ד־ם, כמו התרדמה שנפלה על אדם הראשון.'],
      מפחיד: ['פ־ח־ד', 'השורש העברי', 'מן פ־ח־ד.'],
      משיח: ['מ־ש־ח', 'השורש העברי', 'מן מ־ש־ח: מי שמשחו בשמן, כמו את המלכים.'],
      אורח: ['א־ר־ח', 'השורש העברי', 'מן א־ר־ח. אורח היא דרך, ואורֵח הוא מי שהולך בה.'],
      דיבוק: ['ד־ב־ק', 'השורש העברי', 'מן ד־ב־ק: רוח שנדבקה באדם ולא רוצה לצאת.'],
      גולם: ['ג־ל־ם', 'השורש העברי', 'מן ג־ל־ם: דבר שעוד לא קיבל צורה. גם ״חומר גלם״ משם.'],
      'קילל אותו': ['ק־ל־ל', 'השורש העברי', 'מן ק־ל־ל, כמו קל: מי שמקלל מקל בכבוד.'],
      'ברח ממנו': ['ב־ר־ח', 'השורש העברי', 'מן ב־ר־ח.'],
      פרדס: ['מוקף חומה', 'בפרסית עתיקה:', 'מפרסית עתיקה: מקום שמוקף חומה. משם הגיעה גם paradise, גן העדן של האנגלית.'],
      חממה: ['ח־מ־ם', 'השורש העברי', 'מן ח־מ־ם: מקום חם.'],
      השפתיים: ['קצה', 'בעברית:', 'שפה היא גם קצה: של הים, של הבגד. ומה שיוצא מן השפתיים הוא שפה.'],
      הלחם: ['מזון', 'אולי, בשמית קדומה:', 'בערבית לַחם הוא בשר, ובעברית הלחם היה לפעמים פשוט אוכל. אולי פירוש המילה היה מזון, וכל שפה קראה כך לאוכל החשוב שלה.'],
      מתכת: ['נ־ת־ך', 'השורש העברי', 'מן נ־ת־ך: מתכת היא מה שמתיכים.'],
      מראה: ['ר־א־ה', 'השורש העברי', 'מן ר־א־ה: מה שרואים בו.'],
      ערק: ['זיעה', 'בערבית:', 'בערבית זו זיעה, כנראה בגלל הטיפות שמצטברות בזיקוק.'],
      קוקטייל: ['זנב + תרנגול', 'באנגלית:', '״זנב של תרנגול״ באנגלית. יש הרבה הסברים למה, ואף אחד מהם לא הוכח.'],
      ורדים: ['ורד', 'כנראה בפרסית עתיקה:', 'הגיע דרך הארמית, כנראה מפרסית עתיקה. אולי גם rose האירופית היא קרובה שלו.'],
      זהב: ['ז־ה־ב', 'השורש השמי', 'מילה עתיקה מאוד. גם בערבית אומרים ד׳הב.'],
    },
    link: (word) => { const entry = { מכחול: 'מכחול', כוחל: 'כחל', לכחול: 'כחל', אלכוהול: 'אלכוהול', כחול: 'כחול', גן: 'גן' }[word]; return entry ? `https://he.wiktionary.org/wiki/${encodeURIComponent(entry)}` : ''; }, // the others have no entry
  },
};
