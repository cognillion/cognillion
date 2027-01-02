// The two rounds. *stars* make a word stand out. In `parts`, the middle piece is what lights up at the end.
// The first pick opens the side of the word that's known and names the root. The second hands over a key, which stays on the stranger's side.
// The last question is who the stranger is, and the key is what settles it. `shown` is what's said instead when both words are seen from the start.
const WORDS = {
  en: {
    dir: 'ltr',
    colours: {
      light: { sky: '#f7b58f', tones: ['#f3a076', '#fbcba9', '#ee8c61'], earth: '#27123a', stone: '#3a2150', ink: '#27123a', a: '#b3231f', aRoot: '#ff7c68', b: '#2b3fa6', bBack: '#1f2d78', bRoot: '#8ab0ff', cuff: '#1d7c78' },
      dark: { sky: '#5a2a3e', tones: ['#6d3344', '#803f49', '#4c2338'], earth: '#180b26', stone: '#2a183b', ink: '#fdeade', a: '#c43a33', aRoot: '#ff7c68', b: '#3d59cf', bBack: '#263a90', bRoot: '#8ab0ff', cuff: '#2a8f8a' },
    },
    key: '#ffd447', keyShade: '#e0a526', keyInk: '#27123a',
    picture: 'embers',
    a: { parts: ['', 'focus', ''], knot: ['“burning point”', 'Latin, 1604'] },
    b: { parts: ['cur', 'few', ''], knot: ['“cover the fire”', 'French'] },
    root: 'hearth', tag: ['The root they share', 'Latin'],
    lead: { hidden: '*Focus* shares its root with a stranger. Who is it?', shown: 'What could *focus* have to do with a *curfew*?' },
    steps: [
      {
        ask: 'First: in a Roman house, what was the *focus*?',
        right: 'hearth', choices: ['window', 'hearth', 'table'],
        found: 'The *hearth.* Every Roman home had one. In 1604 Kepler borrowed the word for the point where a lens gathers sunlight hot enough to light paper.',
        no: { window: 'A *window* is a Viking “wind-eye”, the hole that let the smoke out.', table: '*Table* is Latin too: tabula, a plank.' },
      },
      {
        ask: 'What else grew from that hearth?',
        right: 'foyer', choices: ['furnace', 'foyer', 'fuse'],
        found: '*Foyer* is French for hearth: in cold theaters everybody crowded around it between acts. And the French for fire, *feu,* is Latin focus too.',
        no: { furnace: 'It’s hot in there, but *furnace* is Latin fornax, an oven. Another root.', fuse: 'The *fuse* on a bomb is Italian for a spindle, because of its shape.' },
        key: ['feu', '“fire” in French'],
      },
      {
        ask: { hidden: 'The stranger was once a bell. In French it said “cover the fire.” Who is it?', shown: 'The *curfew* was once a bell. What did it tell you to do to the fire?' },
        right: { hidden: 'curfew', shown: 'cover it' }, choices: { hidden: ['alarm', 'curfew', 'bonfire'], shown: ['douse it', 'cover it', 'feed it'] },
        found: '*Curfew* is cuevrefeu, “cover the fire”: an evening bell, so that the town wouldn’t burn down. Now it sends teenagers home.',
        no: {
          alarm: 'An *alarm* is Italian all’arme, “to arms!” It calls you out. This one sent you to bed.', bonfire: '*Bonfire* is plain English: a “bone fire”, and they did burn bones.',
          'douse it': '*Douse* it, and no embers are left for the morning. Where the word comes from, nobody is sure.', 'feed it': '*Feed* is from the family of food. A well-fed fire at night is how a town burns down.',
        },
      },
    ],
    next: 'Closer', finish: 'Ask a friend', whole: 'The whole family', again: 'Play it again', other: 'The Hebrew word', back: 'Back', answer: 'Show the answer',
    quizLead: 'Now ask somebody:',
    quiz: ['What do teenagers break today that used to mean “cover the fire”?', 'A curfew. And the fire is Latin focus, the hearth in the middle of the house.'],
    family: [
      ['focaccia', 'Bread baked in the ashes of the hearth.'],
      ['fuel', 'Firewood for the hearth. For most of history, fuel meant wood.'],
      ['foyer', 'The one warm room in the theater.'],
      ['fusillade', 'From fusil, a flintlock, whose steel struck sparks from the flint.'],
      ['curfew', 'Cover the fire.'],
    ],
    notFamily: 'Not family, but worth knowing',
    names: { lang: 'עברית', dark: ['Dark', 'Light'], sound: ['Sound off', 'Sound on'], who: { hidden: 'Show stranger', shown: 'Hide stranger' } },
  },
  he: {
    dir: 'rtl',
    colours: {
      light: { sky: '#a9dccd', tones: ['#92cfbe', '#c6eadf', '#7cc0ae'], earth: '#1e1a40', stone: '#312b5c', ink: '#1e1a40', a: '#1f57ad', aRoot: '#86b6ff', b: '#a3245f', bBack: '#701541', bRoot: '#ff9cc4', cuff: '#7a2e6b' },
      dark: { sky: '#1f4a55', tones: ['#285a66', '#326b77', '#193e48'], earth: '#120f2b', stone: '#241f48', ink: '#e6f6f1', a: '#2f6bcb', aRoot: '#86b6ff', b: '#bb3372', bBack: '#7d1d4a', bRoot: '#ff9cc4', cuff: '#93407f' },
    },
    key: '#ffbf5c', keyShade: '#dd9132', keyInk: '#1e1a40',
    picture: 'eye',
    a: { parts: ['מ', 'כחול', ''], knot: ['מקל לאיפור', 'עברית'] },
    b: { parts: ['אל', 'כוהול', ''], knot: ['אל־כֻּחל', 'ערבית'] },
    root: 'לאפר\nעיניים', tag: ['השורש המשותף', 'שמי'],
    lead: { hidden: 'ל*מכחול* ולזר הזה יש שורש אחד. מי הזר?', shown: 'מה הקשר בין *מכחול* ל*אלכוהול*?' },
    steps: [
      {
        ask: 'לפני שהיו לו ציירים, על מה מרחו במכחול?',
        right: 'העיניים', choices: ['השפתיים', 'העיניים', 'הלחם'],
        found: 'על *העיניים.* בלשון חכמים מכחול הוא מקל דק, ובו מרחו אבקה כהה סביב העין. הציירים קיבלו אותו הרבה אחר כך, יד שנייה.',
        no: { השפתיים: '*שפתיים* הן אותה מילה כמו שפת הים. אבל לא אותן איפרו במכחול.', הלחם: 'על *לחם* מורחים בסכין. ובערבית, דרך אגב, לַחם הוא בשר.' },
      },
      {
        ask: 'אלכימאים באירופה לקחו מערבית את שם האבקה לעיניים. למה הם קראו בו?',
        right: 'תמצית', choices: ['מתכת', 'מראה', 'תמצית'],
        found: '*תמצית.* קודם לכל אבקה דקה, ואחר כך לכל דבר טהור ומזוקק. ואת ה־*אל* של הערבית הם לקחו יחד עם המילה.',
        no: { מתכת: '*מתכת* היא מה שמתיכים, נ־ת־ך. האלכימאים חלמו עליה, אבל קראו לה בשמה.', מראה: '*מראה* היא מן ר־א־ה. היא עוזרת להתאפר, אבל זו לא המילה.' },
        key: ['אל־', '״ה־״ בערבית'],
      },
      {
        ask: { hidden: 'בסוף נשאר השם לתמצית אחת, ועבר מן העיניים אל הבר. מי הזר?', shown: 'בסוף נשאר השם לתמצית של דבר אחד. של מה?' },
        right: { hidden: 'אלכוהול', shown: 'יין' }, choices: { hidden: ['ערק', 'אלכוהול', 'קוקטייל'], shown: ['ורדים', 'זהב', 'יין'] },
        found: '*אלכוהול* הוא אל־כֻּחל, האבקה לעיניים: קודם אבקה, אחר כך תמצית, ובסוף תמצית היין.',
        no: {
          ערק: 'גם *ערק* בא מערבית, וכנראה פירושו ״זיעה״, על שם הטיפות בזיקוק. אבל בלי ״אל״.', קוקטייל: '*קוקטייל* הוא ״זנב של תרנגול״ באנגלית. למה? אף אחד לא יודע בוודאות.',
          ורדים: '*ורד* בא מפרסית עתיקה, וכנראה גם רוזה היא קרובה שלו.', זהב: 'את ה*זהב* הם חיפשו כל החיים, ולא מצאו.',
        },
      },
    ],
    next: 'להתקרב', finish: 'לשאול מישהו', whole: 'כל המשפחה', again: 'לשחק שוב', other: 'המילה באנגלית', back: 'חזרה', answer: 'להראות את התשובה',
    quizLead: 'ועכשיו, שאלה לחברים:',
    quiz: ['מה נמזג בבר, והתחיל כאיפור לעיניים?', 'אלכוהול: אל־כֻּחל, האבקה שמרחו סביב העין. במה מרחו? במכחול.'],
    family: [
      ['כוחל', 'האבקה עצמה, ממחצב טחון.'],
      ['כחול', 'האבקה אפורה־שחורה, ובכל זאת מן השורש שלה יצא שם הצבע של השמיים.'],
      ['וורקוהוליק', 'האנגלית חתכה את alcoholic לא במקום, והזנב הקטוע נדבק לכל התמכרות.'],
      ['אלכוג׳ל', 'מאבקה לעיניים נעשה דבר שממש לא כדאי להכניס לעין.'],
    ],
    notFamily: 'לא מהמשפחה, אבל שווה להכיר',
    names: { lang: 'English', dark: ['כהה', 'בהיר'], sound: ['בלי צליל', 'עם צליל'], who: { hidden: 'להראות את הזר', shown: 'להסתיר את הזר' } },
  },
};
