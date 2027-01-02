// The texts and the pairs of words. *stars* make a word stand out. In `parts`, the middle piece is what lights up at the end.
// TEXTS: what the game itself says; `letters` is what the title tells about a letter that's pressed. PAIRS: everything that belongs to two words. DAYS: which pairs are played on a day, in this order.
//
// A pair: every one of the three questions asks for one thing only, and there's one question mark on the screen for it. The first is on the root: what did the word once mean? The second stands beside a shoot of that root: an older or foreign word, `key`, as [the word, what it's called, what it means]. The third is on the sign that opens on that shoot: which word hides the `key`?
// So `ask` is the question. Only the last one has a riddle too, its `lead`, and then `ask` is the clue that stands above the answers. A text is an object with { hidden, shown } where it depends on whether the second word is hidden.
// `write` is how it's asked when the answer is typed, `also` lists what's right too, and `soft` what's nearly right: that's no mistake, and the player hears in which direction to go on.
// `no` tells about every wrong answer: what it has to do with the question, where it really comes from, and where to look next. `lands` is where the right answer flies to: the root, or the `key` beside it.
// `year` has the four moments that the round goes through: seasons, or the times of a day. `trip` is how the hidden word got its shape: its old forms, cut into pieces that turn into each other, with what lights up in [brackets]. `kin`: the relatives, which come only after the round. `gift` comes only when the pair returns. `sum` says in one line what was found.
// `shape`: what the shared root looks like (roots.js). `deep`: an older root below theirs, and a third word that grew from it. Only some pairs have one, and it's an extra after the round.
// `guests`: who passes by during each of the three questions when it stays quiet (life.js). `march`: the letters of the root, which the ants carry. So they may only come once the root is known, after the first question.
const TEXTS = {
  en: {
    dir: 'ltr', title: 'Cognillion', motto: 'A million words, and they’re all related.', how: 'Start with a word you know, and dig down to its root. Another word grows from it, where you’d least expect one.',
    letters: {
      C: 'This was *C* 3,000 years ago: perhaps a throwing stick. *G* comes from it too.', G: 'This was *G* 3,000 years ago, and *C* too. They used to be one letter.', O: 'This was *O* 3,000 years ago: an eye. Its old name, *ayin*, still means “eye” in Hebrew.',
      N: 'This was *N* 3,000 years ago: probably a snake.', I: 'This was *I* 3,000 years ago: an arm with a hand.', L: 'This was *L* 3,000 years ago: most likely a stick for driving cattle.',
    },
    say: {
      play: 'Play', goOn: 'Go on', over: 'Start over', seeDay: 'Today’s plants', next: 'Next words', finish: 'Finish', deeper: 'Dig deeper', dig: 'Dig',
      tree: 'Whole family', up: 'Back', tap: 'Press a word to see how it got here.', stop: 'Enough digging', before: ['And before that?', 'Before that?'] /* on a phone */, friend: 'Ask a friend', later: 'A month later', again: 'Play again', answer: 'Show the answer', quizLead: 'Now ask somebody:',
      guess: 'Guess', choices: 'Give me choices', letter: 'Give me a letter', type: 'Type a word', clue: 'Clue', miss: 'Not that one.', starts: 'It starts with *$*.', forgot: 'I forgot', read: 'Read more', maybe: 'maybe here', close: 'Close', weeds: 'Other roots you found', unseen: 'And what you didn’t press', others: 'Words with other roots', dictionary: 'Look it up',
      early: 'Keep that guess for the last question.', related: '*$* is in the family, but it’s not the one.',
      old: 'You met these two words a month ago.', back: 'You remembered!', anyway: 'There it is again.',
      day: 'These are today’s words.', flowers: 'A flower on a word: you had it on the first try.',
    },
    names: {
      lang: 'עברית', settings: 'Settings', done: 'Done', sound: 'Sound', dark: ['Dark colors', 'Light colors'], colours: 'Colors', home: 'Back to the start',
      modes: { easy: ['Easy', 'The game shows you the second word.'], normal: ['Normal', 'You find the second word yourself.'], advanced: ['Advanced', 'You type every answer, and there’s more family to find.'] },
    },
  },
  he: {
    dir: 'rtl', title: 'קוגניליון', motto: 'מיליון מילים, כולן קרובות משפחה.', how: 'מתחילים ממילה מוכרת וחופרים עד השורש שלה. צומחת ממנו עוד מילה, במקום הכי לא צפוי.',
    letters: {
      ק: 'כך נראתה *ק* לפני 3,000 שנה. אולי זו מחט, ואולי קוף: עד היום לא בטוחים.', ו: 'כך נראתה *ו* לפני 3,000 שנה: וו לתלייה. וזה השם שלה עד היום.', ג: 'כך נראתה *ג* לפני 3,000 שנה: אולי מקל השלכה. גם *C* ו*G* באו ממנה.',
      נ: 'כך נראתה *נ* לפני 3,000 שנה: כנראה נחש. גם *N* באה ממנה.', י: 'כך נראתה *י* לפני 3,000 שנה: זרוע וכף יד. גם *I* באה ממנה.', ל: 'כך נראתה *ל* לפני 3,000 שנה: כנראה מלמד, מקל לזירוז בקר. גם *L* באה ממנה.',
    },
    say: {
      play: 'לשחק', goOn: 'להמשיך', over: 'מההתחלה', seeDay: 'המילים של היום', next: 'למילים הבאות', finish: 'לסיום', deeper: 'לחפור עמוק יותר', dig: 'לחפור',
      tree: 'כל המשפחה', up: 'חזרה', tap: 'לחצו על מילה ותראו איך היא הגיעה לכאן.', stop: 'די לחפור', before: ['ולפני כן?', 'ולפני כן?'], friend: 'לשאול מישהו', later: 'כעבור חודש', again: 'לשחק שוב', answer: 'להראות את התשובה', quizLead: 'ועכשיו, שאלה לחברים:',
      guess: 'לנחש', choices: 'תנו לי אפשרויות', letter: 'תנו לי אות', type: 'לכתוב מילה', clue: 'רמז', miss: 'לא זאת.', starts: 'ההתחלה: *$*', forgot: 'שכחתי', read: 'לקרוא עוד', maybe: 'אולי כאן', close: 'סגירה', weeds: 'שורשים אחרים שמצאתם', unseen: 'ומה שלא לחצתם עליו', others: 'מילים משורשים אחרים', dictionary: 'לחפש במילון',
      early: 'שמרו את הניחוש הזה לשאלה האחרונה.', related: '*$* שייכת למשפחה, אבל זו לא המילה.',
      old: 'את שתי המילים האלה פגשת לפני חודש.', back: 'הזיכרון עובד!', anyway: 'הנה היא שוב.',
      day: 'אלה המילים של היום.', flowers: 'פרח על מילה: תשובה נכונה בניסיון הראשון.',
    },
    names: {
      lang: 'English', settings: 'הגדרות', done: 'סיום', sound: 'צליל', dark: ['צבעים כהים', 'צבעים בהירים'], colours: 'צבעים', home: 'חזרה להתחלה',
      modes: { easy: ['קל', 'המשחק מראה לכם את המילה השנייה.'], normal: ['רגיל', 'את המילה השנייה מוצאים לבד.'], advanced: ['למתקדמים', 'כותבים את כל התשובות, ויש עוד משפחה למצוא.'] },
    },
  },
};

const DAYS = { en: ['focus', 'grammar'], he: ['מכחול', 'מג׳נון'] };

const PAIRS = {
  en: {
    focus: {
      colours: {
        light: { tones: ['#f3a076', '#fbcba9', '#ee8c61'], earth: '#27123a', stone: '#3a2150', ink: '#27123a', year: [
          { sky: '#c6dbea', far: '#adc7da', hill: '#e4eef5', cover: '#ffffff', sun: '#fff3cf', ill: 'blizzard', well: 'snow', thick: 17, grass: 0, snow: true },
          { sky: '#c3e6d6', far: '#9fd0ae', hill: '#83bf74', cover: '#58a046', sun: '#ffe873', ill: 'hail', well: 'petals', thick: 8, grass: 1 },
          { sky: '#ffe09a', far: '#f4c566', hill: '#dda43f', cover: '#a87d22', sun: '#fff3b8', ill: 'drought', well: 'seeds', thick: 8, grass: 0.85 },
          { sky: '#f7b58f', far: '#ee8c61', hill: '#d9683c', cover: '#a9441d', sun: '#ffd9a0', ill: 'gale', well: 'leaves', thick: 8, grass: 0.4 },
        ], a: '#b3231f', aRoot: '#ff7c68', b: '#2b3fa6', bBack: '#1f2d78', bRoot: '#8ab0ff', cuff: '#1d7c78' },
        dark: { tones: ['#6d3344', '#803f49', '#4c2338'], earth: '#180b26', stone: '#2a183b', ink: '#fdeade', year: [
          { sky: '#26354f', far: '#32455f', hill: '#4a5f7b', cover: '#d5e0ec', sun: '#aebfd4', ill: 'blizzard', well: 'snow', thick: 17, grass: 0, snow: true },
          { sky: '#1d4650', far: '#28585a', hill: '#316c55', cover: '#4b9560', sun: '#e6d98a', ill: 'hail', well: 'petals', thick: 8, grass: 1 },
          { sky: '#54395a', far: '#6d4a5c', hill: '#8d5f42', cover: '#b98a3f', sun: '#f2b560', ill: 'drought', well: 'seeds', thick: 8, grass: 0.85 },
          { sky: '#5a2a3e', far: '#6d3344', hill: '#8a3f3a', cover: '#a8502f', sun: '#f0a060', ill: 'gale', well: 'leaves', thick: 8, grass: 0.4 },
        ], a: '#c43a33', aRoot: '#ff7c68', b: '#3d59cf', bBack: '#263a90', bRoot: '#8ab0ff', cuff: '#2a8f8a' },
      },
      key: '#ffd447', keyShade: '#e0a526', keyInk: '#27123a',
      shape: 'onion', land: 'hills', picture: 'embers', flower: ['#fff7e4', '#ffd447', '#b3231f'], guests: ['mole', 'moth', 'ants'], march: ['f', 'o', 'c', 'u', 's'],
      a: { parts: ['', 'focus', ''], knot: ['“burning point”', 'Latin, 1604'] },
      b: { parts: ['cur', 'few', ''], knot: ['“cover the fire”', 'French'] },
      trip: [{ list: ['c', 'ue', 'v', 'r', 'e', '[f', 'e', 'u]'] }, { list: ['c', 'u', '', 'r', '', '[f', 'e', 'w]'] }],
      line: [{ tongue: 'Latin', form: 'focus', means: '“hearth”' }, { from: 'perhaps from', tongue: 'Proto-Indo-European', short: 'Indo-European', form: '*d<sup>h</sup>eg<sup>wh</sup>-', means: '“to burn”', star: true }],
      steps: [
        {
          ask: 'In a Roman house, what was the *focus*?',
          right: 'hearth', also: ['fireplace', 'fire', 'the hearth', 'fire place', 'the fire', 'the fireplace'], choices: ['window', 'table', 'hearth'],
          soft: [[['center', 'centre', 'middle', 'the middle', 'the center'], 'Yes, in the middle of the house. But what was there?'], [['kitchen', 'oven', 'stove', 'cooking', 'the kitchen', 'the oven'], 'Warm! What did they cook on?'], [['altar', 'shrine', 'gods', 'the altar'], 'The household gods did live there. But it was for everyday things too.']],
          head: 'A focus was a fireplace.',
          found: 'In a Roman home the *focus* was the hearth. In 1604 Kepler borrowed the word for the point where a curved mirror gathers sunlight, hot enough to light paper.',
          no: { window: 'A *window* let out the smoke of the hearth. But the word has another root: a Viking “wind-eye”.', table: 'What was cooked on the *focus* was eaten there. But *table* has another root: Latin tabula, a plank.' },
          go: 'Keep digging', lands: 'root',
        },
        {
          ask: 'In France, *focus* became *feu:* something you had to keep alive all night. What is it?',
          right: 'fire', also: ['the fire', 'a fire', 'flame', 'flames', 'the flame', 'the flames', 'embers', 'the embers'], choices: ['fire', 'kettle', 'chimney'],
          soft: [[['hearth', 'fireplace', 'the hearth'], 'That’s what it was in Rome. In France the word moved on to what burns there.'], [['baby', 'a baby', 'child'], 'That too. But this one eats wood.'], [['warmth', 'heat'], 'And where does that come from?']],
          head: 'The hearth became the fire.',
          found: 'Latin had another word for fire, *ignis.* But people came to name the fire after the place where it burned, and so *focus* turned into French *feu.*',
          no: { kettle: 'It hung over the *focus.* But *kettle* has another root, maybe Latin catillus, a little bowl.', chimney: 'It carries off the smoke of the hearth. But *chimney* has another root: Greek kaminos, a furnace.' },
          key: ['feu', 'French for', 'fire'], go: { hidden: 'Find the hidden word', shown: 'Keep digging' }, lands: 'key',
        },
        {
          lead: 'Which word hides the French *feu*?',
          ask: { hidden: 'It was once a bell. Every evening it told you to make the fire safe for the night.', shown: 'The French *feu* hides in *curfew.* That was once a bell. What did it tell you to do to the fire?' },
          right: { hidden: 'curfew', shown: 'cover it' }, also: ['the curfew', 'a curfew'], choices: { hidden: ['alarm', 'curfew', 'bonfire'], shown: ['douse it', 'feed it', 'cover it'] },
          soft: [[['bell', 'the bell', 'church bell'], 'A bell, yes. What was it called? It ends in *feu,* or nearly.'], [['bedtime', 'lights out'], 'That’s what it meant. What was the bell called?']],
          head: 'Curfew: cover the fire!',
          found: 'French *cuevrefeu* was an evening bell. People covered the hearth for the night, because one spark could burn down a wooden street. Now the word sends teenagers home.',
          no: {
            alarm: 'A bell too, but this one gets you out of bed. *Alarm* is Italian all’arme, “to arms!” Look for *feu* at the end of a word.', bonfire: 'There’s a fire in it, but an English one: a *bonfire* was a “bone fire”. You want the French one.',
            'douse it': '*Douse* it, and no embers are left for the morning. Nobody is sure where the word comes from.', 'feed it': 'A well-fed fire at night is how a town burns down. *Feed* has another root: it’s a cousin of food.',
          },
        },
      ],
      kin: [
        { word: 'foyer', clue: 'French for hearth. In a theater, everybody stands in it between acts.', text: 'French for hearth. In old theaters people went to the room with the fire to get warm between acts.' },
        { word: 'focaccia', clue: 'Italian bread, baked in the ashes of the hearth. Fingertips leave the dimples.', text: 'Bread from the ashes of the hearth. The dimples are pressed in with fingertips, so the olive oil has somewhere to pool.', also: ['foccacia', 'focacia', 'foccaccia'] },
        { word: 'fuel', clue: 'You fill the tank with it. It used to be firewood.', text: 'It was first the wood for the hearth. Then came coal, oil and rockets, and they all kept the name.' },
        { word: 'fuego', clue: 'Land of fire, at the bottom of South America: Tierra del … what?', text: 'Spanish for fire. Magellan saw fires all along the shore, and the land is still called Tierra del Fuego.' },
      ],
      gift: { word: 'fusillade', text: 'New in the family: *fusillade.* A fusil was a flintlock gun, named for the steel that struck sparks from its flint. A fusillade is many of them at once.' },
      quiz: { ask: 'What do teenagers break today that used to mean “cover the fire”?', head: 'A curfew.', text: 'The fire is Latin *focus,* the hearth of the house.' },
      sum: 'In *focus* and *curfew* burns the same fire.',
    },

    grammar: {
      colours: {
        light: { tones: ['#a63d29', '#b84d33', '#93331f'], scratch: '#f6dcb4', earth: '#2a1119', stone: '#4a2430', ink: '#2a1119', inkOut: '#fff3e0', year: [
          { sky: '#f4d6d3', far: '#a98aa8', hill: '#b9c99c', cover: '#7fa05a', sun: '#fff0c0', ill: 'ash', well: 'petals', thick: 8, grass: 1 },
          { sky: '#bfe0ea', far: '#8799bb', hill: '#a9c676', cover: '#6f9c44', sun: '#fff0a0', ill: 'ash', well: 'petals', thick: 8, grass: 1 },
          { sky: '#ffcf8c', far: '#a9665f', hill: '#c79c50', cover: '#8a7a38', sun: '#ffe7a0', ill: 'ash', well: 'seeds', thick: 8, grass: 0.9 },
          { sky: '#ee9474', far: '#7c4156', hill: '#8e5348', cover: '#6b4338', sun: '#ffc48a', ill: 'ash', well: 'flies', thick: 8, grass: 0.8 },
        ], a: '#215683', aRoot: '#8cc4f2', b: '#2c6b4a', bBack: '#1d4d34', bRoot: '#9ddcb4', cuff: '#7b3f86' },
        dark: { tones: ['#6e2a1f', '#7d3527', '#5b2118'], scratch: '#f0cf9f', earth: '#1c0b12', stone: '#331824', ink: '#fdeade', inkOut: '#fff0dc', year: [
          { sky: '#3c3350', far: '#54405f', hill: '#4b5a4c', cover: '#5d7a48', sun: '#d9c9a0', ill: 'ash', well: 'petals', thick: 8, grass: 1 },
          { sky: '#27485a', far: '#3a5268', hill: '#42663f', cover: '#557f3d', sun: '#e6d98a', ill: 'ash', well: 'petals', thick: 8, grass: 1 },
          { sky: '#5c3f3a', far: '#7a4a48', hill: '#7d5f34', cover: '#8f7a3a', sun: '#f2b560', ill: 'ash', well: 'seeds', thick: 8, grass: 0.9 },
          { sky: '#5a2a34', far: '#552a3c', hill: '#5d3334', cover: '#7a4a38', sun: '#f0a060', ill: 'ash', well: 'flies', thick: 8, grass: 0.8 },
        ], a: '#2b6a9f', aRoot: '#8cc4f2', b: '#358059', bBack: '#225a3f', bRoot: '#9ddcb4', cuff: '#8d4c99' },
      },
      key: '#ffd447', keyShade: '#e0a526', keyInk: '#27123a',
      shape: 'mandrake', land: 'volcano', picture: 'wall', flower: ['#fff7e4', '#ffd447', '#215683'], guests: ['worm', 'ants', 'mole'], march: ['g', 'r', 'a', 'p', 'h'],
      a: { parts: ['', 'gram', 'mar'], knot: ['“the art of letters”', 'Greek'] },
      b: { parts: ['', 'graf', 'fiti'], knot: ['“scribbles”', 'Italian'] },
      trip: [{ list: ['[g', 'r', 'a', 'p', 'h]', 'i', 'u', 'm'] }, { list: ['[g', 'r', 'a', 'f]', 'f', 'i', 't', 'i'] }],
      line: [{ tongue: 'Greek', own: 'γράφειν', form: 'graphein', means: '“to write”' }, { from: 'from', tongue: 'Proto-Indo-European', short: 'Indo-European', form: '*gerb<sup>h</sup>-', means: '“to scratch”', star: true, deep: true }],
      steps: [
        {
          ask: 'In ancient Greece, children went to school for their *grammata.* What were those?',
          right: 'letters', also: ['letter', 'the letters', 'alphabet', 'the alphabet', 'abc', 'abcs', 'the abc', 'writing'], choices: ['manners', 'letters', 'numbers'],
          soft: [[['words', 'grammar', 'rules', 'language', 'books', 'lessons', 'reading', 'reading and writing', 'spelling'], 'Close. Before that, they needed something smaller.'], [['grades', 'marks'], 'No, they came to learn something. Every word is made of them.']],
          head: 'Grammar was the ABC.',
          found: 'A Greek *gramma* was something written, a letter. *Grammar* was the art of letters: first of all, reading and writing.',
          no: { manners: 'They needed those too. But *manners* has another root: Latin manus, the hand. It’s how you handle things.', numbers: 'They learned those as well. But *number* has another root: Latin numerus.' },
          go: 'Keep digging', lands: 'root',
        },
        {
          ask: 'When Caesar was attacked in the Senate, he stabbed back with his *graphium.* What was it?',
          right: 'his pen', also: ['pen', 'a pen', 'the pen', 'stylus', 'a stylus', 'his stylus', 'pencil', 'a pencil', 'his pencil', 'writing tool', 'quill'], choices: ['his staff', 'his dagger', 'his pen'],
          soft: [[['sword', 'knife', 'his sword', 'his knife', 'a sword', 'a knife', 'spear', 'weapon', 'a weapon'], 'It wasn’t a weapon at all. He had it with him for work.'], [['letter', 'a letter', 'scroll', 'book'], 'Nearly. What did he write with?']],
          head: 'Caesar fought back with a pen.',
          found: 'A Roman pen was an iron point for writing in wax. Suetonius says that Caesar ran it through the attacker’s arm. The word is Greek: a thing to write with.',
          no: { 'his dagger': 'That’s what the others had. Nobody knows for sure where *dagger* comes from. This was something he used at his desk.', 'his staff': '*Staff* has an English root. In Old English a staff was also a letter, and grammar was called “staff-craft”!' },
          key: ['graphium', 'Latin for', 'a pen'], go: { hidden: 'Find the hidden word', shown: 'Keep digging' }, lands: 'key',
        },
        {
          lead: 'Which word hides the Roman *graphium*?',
          ask: { hidden: 'The walls of Pompeii are full of it: jokes, insults and declarations of love.', shown: 'The Roman *graphium* hides in *graffiti.* In 1851 English needed that word for old scribbles on the walls of one city. Which?' },
          right: { hidden: 'graffiti', shown: 'Pompeii' }, also: ['graffito', 'grafiti', 'graffitti', 'grafitti'], choices: { hidden: ['graffiti', 'mosaic', 'fresco'], shown: ['Berlin', 'Pompeii', 'New York'] },
          soft: [[['writing', 'scribbles', 'scribble', 'scrawl', 'inscriptions', 'drawings'], 'Yes! And what do we call that, on a wall?']],
          head: 'Graffiti: writing on the wall!',
          found: 'The word probably goes back to *graphium,* the pen. And the Romans wrote everywhere. One of them scribbled: “I’m amazed, wall, that you haven’t collapsed under the scribbles of so many people.”',
          no: {
            mosaic: 'Pompeii has those too, mostly on the floor. *Mosaic* probably goes back to the Muses. Look for the pen at the start of a word.', fresco: 'That took a painter, and wet plaster: *fresco* is Italian for fresh. For this one, a pen was enough.',
            Berlin: 'It has plenty today, but these were older. *Berlin* has another root, probably a Slavic word for a swamp.', 'New York': 'It has plenty too, but not for two thousand years. The old *York* is probably named for its yew trees.',
          },
        },
      ],
      kin: [
        { word: 'glamour', clue: 'In Scotland, *grammar* slipped into a word for a magic spell. Now film stars have it.', text: 'In Scotland *grammar* slipped into *glamour.* Whoever could read old books could surely do magic, so it meant a spell. Now film stars have it.', also: ['glamor'] },
        { word: 'photograph', clue: '“Written with light”, in Greek.', text: 'Greek for “written with light”. The word is from 1839, when people could hardly believe it.', also: ['photo', 'photography'] },
        { word: 'graft', clue: 'A twig of one tree that grows on another. Its end was cut to a point, like a pen.', text: 'A twig of one tree that grows on another. Its end was cut to a point, and it looked like a pen.', also: ['grafting', 'a graft'] },
        { word: 'gram', clue: 'In Greek a letter was also a tiny weight. A paperclip has about one.', text: 'In Greek a letter, *gramma,* was also a tiny weight. In 1795 the French picked it for their new system.', also: ['gramme', 'a gram', 'grams'] },
      ],
      gift: { word: 'graphite', text: 'New in the family: *graphite,* the gray in your pencil. A mineralogist gave it that name in 1789, because you can write with it.' },
      quiz: { ask: 'What gets sprayed on walls at night, and has the same root as *grammar*?', head: 'Graffiti.', text: 'Both go back to Greek for *writing.* Grammar was the art of letters.' },
      sum: '*Grammar* and *graffiti* are both writing.',
      deep: {
        shape: 'ginger', guests: ['glow'], key: '#ff9350', keyShade: '#d9682f', keyInk: '#27123a', flame: '#ffb066', line: [{ tongue: 'Proto-Indo-European', short: 'Before Greek', form: '*gerb<sup>h</sup>-', means: '“to scratch”', star: true }], b: { parts: ['', 'crab', ''], knot: ['“the scratcher”', 'Old English'] }, wonder: 'crab',
        trip: [{ list: ['[c', 'r', 'a', 'b', 'b', 'a]'] }, { list: ['[c', 'r', 'a', 'b]', '', ''] }],
        dig: 'Their root goes on, further down. *Scratch* the soil away!',
        steps: [{
          lead: 'This root is *older,* and it meant “to scratch”. Which word grew from it?', ask: 'It walks along the beach and leaves little scratches in the wet sand.', right: 'crab', also: ['crabs', 'the crab', 'a crab'], choices: ['snail', 'lobster', 'crab'],
          soft: [[['bird', 'birds', 'seagull', 'gull', 'a bird', 'chicken'], 'They do. But this one is named for it, and it walks sideways.'], [['turtle', 'dog', 'cat'], 'They do. But this one is named for it, and it has claws.']],
          head: 'Crab: the scratcher!', found: 'Long before ink, an old word meant *to scratch.* In Greek it came to mean writing. In English it became *carve,* and probably also *crab:* the animal that scratches its way along the beach.',
          no: { snail: 'A *snail* leaves slime, not scratches. Its name comes from an old word for creeping. Who has claws?', lobster: 'It has the claws, but it stays in the water. *Lobster* may be Latin locusta, a locust. Look on the beach.' },
        }],
        sum: 'And the *crab* does it in the sand.',
        signs: { light: { b: '#6c2f9e', bBack: '#4b2172', bRoot: '#d6b0ff', aRoot: '#ffd447' }, dark: { b: '#7d3fb5', bBack: '#55287f', bRoot: '#d6b0ff', aRoot: '#ffd447' } },
        dusk: { light: { sky: '#57407c', far: '#3f2f60', hill: '#3a2959', cover: '#6a4b8c', sun: '#f6ecd0', ill: 'ash', well: 'flies', thick: 8, grass: 0.4 }, dark: { sky: '#2a1d45', far: '#33244f', hill: '#3d2b5f', cover: '#54407a', sun: '#e8dcc0', ill: 'ash', well: 'flies', thick: 8, grass: 0.4 } },
      },
    },
  },

  he: {
    מכחול: {
      colours: {
        light: { tones: ['#92cfbe', '#c6eadf', '#7cc0ae'], earth: '#1e1a40', stone: '#312b5c', ink: '#1e1a40', year: [
          { sky: '#fbe2a6', far: '#efc87f', hill: '#dba95a', cover: '#b98230', sun: '#fff6cf', ill: 'drought', well: 'seeds', thick: 8, grass: 0.35 },
          { sky: '#ecc9a8', far: '#d6a580', hill: '#b98259', cover: '#8a5a39', sun: '#ffe9b8', ill: 'gale', well: 'rain', thick: 7, grass: 0.15 },
          { sky: '#b6cddd', far: '#93b4c0', hill: '#6f9e86', cover: '#478556', sun: '#fdf6dd', ill: 'hail', well: 'rain', thick: 8, grass: 0.7 },
          { sky: '#a9dccd', far: '#8ccbb0', hill: '#6ab383', cover: '#3f9159', sun: '#fff0a8', ill: 'hail', well: 'petals', thick: 9, grass: 1 },
        ], a: '#1f57ad', aRoot: '#86b6ff', b: '#a3245f', bBack: '#701541', bRoot: '#ff9cc4', cuff: '#7a2e6b' },
        dark: { tones: ['#285a66', '#326b77', '#193e48'], earth: '#120f2b', stone: '#241f48', ink: '#e6f6f1', year: [
          { sky: '#43355c', far: '#5b4763', hill: '#80614e', cover: '#a98444', sun: '#f0c060', ill: 'drought', well: 'seeds', thick: 8, grass: 0.35 },
          { sky: '#3c2d50', far: '#533e5a', hill: '#705052', cover: '#96694c', sun: '#d9a878', ill: 'gale', well: 'rain', thick: 7, grass: 0.15 },
          { sky: '#22405a', far: '#2a5264', hill: '#2f6658', cover: '#3f7f60', sun: '#b9cbdc', ill: 'hail', well: 'rain', thick: 8, grass: 0.7 },
          { sky: '#1f4a55', far: '#285f62', hill: '#2f7561', cover: '#439468', sun: '#e6d98a', ill: 'hail', well: 'petals', thick: 9, grass: 1 },
        ], a: '#2f6bcb', aRoot: '#86b6ff', b: '#bb3372', bBack: '#7d1d4a', bRoot: '#ff9cc4', cuff: '#93407f' },
      },
      key: '#ffbf5c', keyShade: '#dd9132', keyInk: '#1e1a40',
      shape: 'garlic', land: 'hills', picture: 'eye', flower: ['#f0503c', '#fff7e4', '#1e1a40'], guests: ['worm', 'ants', 'mole'], march: ['כ', 'ח', 'ל'],
      a: { parts: ['מ', 'כחול', ''], knot: ['מקל לאיפור', 'עברית'] },
      b: { parts: ['אל', 'כוהול', ''], knot: ['אל־כֻּחל', 'ערבית'] },
      trip: [{ font: 'arabic', rtl: true, list: ['ا', 'ل', '[ك', '', 'ح', '', 'ل]'] }, { list: ['a', 'l', '[c', 'o', 'h', 'o', 'l]'] }, { rtl: true, list: ['א', 'ל', '[כ', 'ו', 'ה', 'ו', 'ל]'] }],
      line: [{ tongue: 'שורש שמי', form: 'כ־ח־ל', means: 'לאפר עיניים' }, { from: 'אולי מאכדית:', tongue: '', form: 'guḫlum', cuneiform: true, means: 'אבקה לעיניים' }],
      steps: [
        {
          ask: 'לפני שהיו לו ציירים, על מה מרחו במכחול?',
          right: 'העיניים', also: ['עיניים', 'עין', 'העין', 'עפעפיים', 'העפעפיים', 'על העיניים', 'על העין'], choices: ['השפתיים', 'הלחם', 'העיניים'],
          soft: [[['פנים', 'הפנים', 'על הפנים', 'לחיים', 'הלחיים', 'איפור'], 'קרוב! איזה חלק של הפנים?'], [['ריסים', 'גבות', 'הריסים', 'הגבות'], 'ממש ליד. מה נמצא ביניהם?'], [['קיר', 'קירות', 'הקיר', 'קנבס', 'נייר', 'קלף'], 'זה כבר של ציירים וסופרים. פעם מרחו בו על הגוף.']],
          head: 'המכחול היה כלי איפור.',
          found: 'בלשון חכמים מכחול הוא מקל דק, ובו מרחו *כוחל,* אבקה כהה, סביב העין. הציירים קיבלו אותו הרבה אחר כך, יד שנייה.',
          no: { השפתיים: 'ל*שפתיים* יש שורש אחר, אותו אחד כמו לשפת הים. חפשו משהו שנפתח ונסגר גם כשלא מדברים.', הלחם: 'ל*לחם* יש שורש אחר, ובערבית לַחם הוא בשר. ומה שמרחו במכחול היה אבקה כהה, ליופי.' },
          go: 'תחפור לי', lands: 'root',
        },
        {
          ask: 'אלכימאים באירופה לקחו מערבית את המילה *כוחל,* וקראו בה למה שנשאר אחרי שמזקקים שוב ושוב. מה נשאר?', write: 'אלכימאים באירופה לקחו מערבית את המילה *כוחל,* וקראו בה לדבר טהור ומרוכז. בעוגה יש כזאת, של וניל. מה זה?',
          right: 'תמצית', also: ['תמצית וניל', 'אסנס', 'תמציות', 'התמצית', 'מיצוי'], choices: ['תמצית', 'מתכת', 'מראה'],
          soft: [[['אבקה', 'אבקה דקה', 'סוכר וניל'], 'כך זה התחיל. ומה נשאר אחרי שמזקקים?'], [['ריח', 'טעם', 'שמן', 'בושם'], 'קרוב. חפשו מילה לכל מה שמרוכז וטהור.']],
          head: 'מאבקה לתמצית.',
          found: 'קודם קראו *כוחל* לכל אבקה דקה מאוד, ואחר כך לכל דבר טהור ומזוקק: למיטב שבתוך הדבר.',
          no: { מתכת: 'האלכימאים חלמו עליה, אבל *מתכת* היא מן נ־ת־ך: מה שמתיכים. כאן מזקקים.', מראה: 'היא עוזרת להתאפר, אבל *מראה* היא מן ר־א־ה. חשבו על בקבוקון קטן של וניל.' },
          key: ['כוחל', 'באלכימיה:', 'תמצית'], go: { hidden: 'למצוא את המילה הנסתרת', shown: 'תחפור לי' }, lands: 'key',
        },
        {
          lead: 'באיזו מילה מסתתר ה*כוחל*?',
          ask: { hidden: 'מזקקים אותו מיין, והוא נמצא כמעט בכל כוס בבר.', shown: 'ה*כוחל* מסתתר בתוך *אלכוהול.* בסוף נשאר השם הזה לתמצית של דבר אחד. של מה?' },
          right: { hidden: 'אלכוהול', shown: 'יין' }, also: ['אלכהול', 'כוהל', 'האלכוהול'], choices: { hidden: ['ערק', 'אלכוהול', 'קוקטייל'], shown: ['ורדים', 'יין', 'זהב'] },
          soft: [[['יין', 'משקה', 'משקה חריף', 'וודקה', 'ויסקי', 'קוניאק', 'ברנדי', 'בירה', 'וויסקי'], 'הוא נמצא גם שם. איך קוראים לחומר עצמו?']],
          head: 'אלכוהול? איפור לעיניים!',
          found: 'במכחול מרחו *כוחל,* ובערבית אל־כֻּחל. האלכימאים קראו בשם הזה לאבקה דקה, אחר כך לכל תמצית, ובסוף לתמצית היין. כך הגיע איפור העיניים אל הבר.',
          no: {
            ערק: 'גם *ערק* בא מערבית, וכנראה פירושו ״זיעה״, על שם הטיפות בזיקוק. אבל אין בו כוחל. חפשו אותו בתוך המילה.', קוקטייל: '*קוקטייל* הוא ״זנב של תרנגול״ באנגלית. למה? אף אחד לא יודע בוודאות. חפשו מילה שיש בה כוחל.',
            ורדים: 'גם אותם זיקקו, אבל ל*ורד* יש שורש אחר. הוא הגיע דרך הארמית, כנראה מפרסית עתיקה.', זהב: 'זהב הם ניסו לעשות, ולא הצליחו. ול*זהב* יש שורש אחר, עתיק מאוד.',
          },
        },
      ],
      kin: [
        { word: 'כוחל', clue: 'האבקה עצמה, ממחצב טחון. עד היום מורחים אותה סביב העיניים. איך קוראים לה?', text: 'האבקה עצמה, ממחצב טחון. עד היום מורחים אותה סביב העיניים.', also: ['כחל', 'קוחל', 'קוהל'] },
        { word: 'כחול', clue: 'האבקה הייתה אפורה־שחורה, אבל מן השורש שלה יצא כנראה שם הצבע של השמיים. איזה צבע?', text: 'האבקה אפורה־שחורה, ובכל זאת רוב המילונים גוזרים ממנה את שם הצבע של השמיים. יש מי שמפקפק.' },
        { word: 'אלכוג׳ל', clue: 'ב־2020 הוא עמד בכל כניסה, וכולם חיטאו בו ידיים.', text: 'מאבקה לעיניים נעשה דבר שממש לא כדאי להכניס לעין.', also: ['אלכוגל', 'אלכוהול גל', 'אלכו גל'] },
        { word: 'וורקוהוליק', clue: 'מי שלא מסוגל לעזוב את המשרד.', text: 'האנגלית חתכה את alcoholic לא במקום, והזנב הקטוע נדבק לכל התמכרות, גם לעבודה.', also: ['וורקהוליק', 'וורקאהוליק', 'ורקוהוליק', 'ורקהוליק', 'מכור לעבודה'] },
      ],
      gift: { word: 'לכחול', text: 'חדש במשפחה: *לכחול,* לאפר את העיניים. בתנ״ך זה קורה פעם אחת, אצל יחזקאל: ״רָחַצְתְּ, כָּחַלְתְּ עֵינַיִךְ וְעָדִית עֶדִי״.' },
      quiz: { ask: 'מה נמזג בבר, והתחיל כאיפור לעיניים?', head: 'אלכוהול.', text: 'אל־כֻּחל היא האבקה שמרחו סביב העין. במה מרחו? ב*מכחול.*' },
      sum: 'ב*מכחול* וב*אלכוהול* מסתתר אותו איפור לעיניים.',
    },

    'מג׳נון': {
      colours: {
        light: { tones: ['#66529a', '#7d69b3', '#524081'], earth: '#2b140f', stone: '#4d2a1e', ink: '#2b140f', inkOut: '#fff3e2', year: [
          { sky: '#f8dcc6', far: '#dca77f', hill: '#d09a66', cover: '#b9804c', sun: '#fff2cf', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#cfe4e6', far: '#e6c78f', hill: '#d9b272', cover: '#c0924f', sun: '#fffbe0', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#ffc98e', far: '#d88a58', hill: '#bd7040', cover: '#9a5630', sun: '#ffe6a8', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#c97f86', far: '#95525f', hill: '#7a4256', cover: '#5f3450', sun: '#ffc79a', ill: 'whirl', well: 'flies', thick: 9, grass: 0.12 },
        ], a: '#a8442a', aRoot: '#ffac8a', b: '#1e5f7d', bBack: '#13445b', bRoot: '#8fd0ea', cuff: '#3f7f5f' },
        dark: { tones: ['#3d3068', '#4b3c7c', '#302453'], earth: '#1d0c09', stone: '#371c14', ink: '#fdeade', inkOut: '#fdeede', year: [
          { sky: '#43354a', far: '#6a4a4a', hill: '#7a573f', cover: '#8f6a42', sun: '#e6c79a', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#2d4a58', far: '#75634a', hill: '#80663f', cover: '#967645', sun: '#f0e0a0', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#5a3b33', far: '#7d4c36', hill: '#7a4630', cover: '#8a5634', sun: '#f2b560', ill: 'whirl', well: 'seeds', thick: 9, grass: 0.12 },
          { sky: '#43243f', far: '#54304a', hill: '#4c2b48', cover: '#5f3a55', sun: '#eaa070', ill: 'whirl', well: 'flies', thick: 9, grass: 0.12 },
        ], a: '#bb5437', aRoot: '#ffac8a', b: '#277697', bBack: '#184f68', bRoot: '#8fd0ea', cuff: '#4b9270' },
      },
      key: '#ffbf5c', keyShade: '#dd9132', keyInk: '#1e1a40',
      shape: 'smoke', land: 'dunes', picture: 'smoke', flower: ['#fff7e4', '#ffbf5c', '#1e5f7d'], guests: ['mole', 'ants', 'moth'], march: ['ג׳', 'נ', 'ן'],
      a: { parts: ['מ', 'ג׳נ', 'ון'], knot: ['מי ששד נכנס בו', 'ערבית'] },
      b: { parts: ['', 'ג׳ין', ''], knot: ['״המוסתר״', 'ערבית'] },
      trip: [{ font: 'arabic', rtl: true, list: ['[ج', '', 'ن]'] }, { rtl: true, list: ['[ג׳', 'י', 'ן]'] }],
      line: [{ tongue: 'ערבית', own: 'جنّ', form: 'ג׳־נ־ן', means: 'להסתיר' }, { from: 'ועוד קודם:', tongue: 'שמית קדומה', form: '*ג־נ־ן', means: 'לכסות, להגן', star: true, deep: true }],
      steps: [
        {
          ask: '*מג׳נון* בא מפועל ערבי שאומרים גם על הלילה. מה הלילה עושה?',
          right: 'מסתיר', also: ['מכסה', 'מחביא', 'מסתיר הכול', 'מסתיר הכל', 'להסתיר', 'לכסות', 'מסתיר אותך', 'מכסה הכול', 'מעלים', 'עוטף'], choices: ['מרדים', 'מסתיר', 'מפחיד'],
          soft: [[['משגע', 'משגע אותך', 'מטריף'], 'לשם נגיע. מה הלילה עושה לכל מה שמסביב?'], [['מחשיך', 'יורד', 'נופל', 'בא', 'מגיע', 'מאפיל'], 'נכון. ומה קורה אז לכל מה שמסביב?']],
          head: 'בתוך מג׳נון משהו מוסתר.',
          found: 'הפועל הערבי פירושו לכסות ולהסתיר, כמו שהלילה מסתיר את מי שהולך בו. אז איך נעשה מזה *מג׳נון,* משוגע? מישהו נסתר אשם בזה.',
          no: { מרדים: 'נכון, אבל *מרדים* בא מן ר־ד־ם, כמו התרדמה שנפלה על אדם הראשון. ומה הלילה עושה למי שבורח?', מפחיד: 'לפעמים, אבל *מפחיד* בא מן פ־ח־ד. חשבו על מה שאי אפשר לראות בחושך.' },
          go: 'תחפור לי', lands: 'root',
        },
        {
          ask: 'מאותו שורש באה המילה הערבית *ג׳נין:* מישהו שכבר נמצא כאן, אבל עוד אי אפשר לראות אותו. מי זה?',
          right: 'עובר', also: ['תינוק', 'תינוק בבטן', 'העובר', 'עובר בבטן', 'תינוק ברחם', 'עובר ברחם', 'עוברים'], choices: ['משיח', 'אורח', 'עובר'],
          soft: [[['ילד', 'בן', 'בת', 'ילדים'], 'עוד לא. צעיר יותר!'], [['שד', 'רוח', 'רוח רפאים', 'אלוהים', 'מלאך'], 'אותו לא רואים אף פעם. את זה עוד נראה, בעוד כמה חודשים.']],
          head: 'העובר מוסתר בבטן.',
          found: 'בערבית הוא נקרא *ג׳נין,* כי הוא מוסתר בבטן אימו. ומאותו שורש בא גם מישהו שלא רואים אותו אף פעם.',
          no: { משיח: 'גם לו מחכים, אבל *משיח* הוא מי שמשחו בשמן, מ־ש־ח. לזה מחכים תשעה חודשים.', אורח: 'הוא עוד בדרך, ובאמת: *אורח* הוא מן א־ר־ח, ואורח היא דרך. אבל זה כבר כאן, קרוב מאוד.' },
          key: ['ג׳נין', 'בערבית:', 'עובר'], go: { hidden: 'למצוא את המילה הנסתרת', shown: 'תחפור לי' }, lands: 'key',
        },
        {
          lead: 'איזו מילה מסתתרת בתוך *מג׳נון*?',
          ask: { hidden: 'אי אפשר לראות אותו. לפעמים הוא יוצא ממנורה, ולפעמים הוא נכנס באדם.', shown: 'בתוך *מג׳נון* מסתתר *ג׳ין.* מה הוא עשה למי שנעשה מג׳נון?' },
          right: { hidden: 'ג׳ין', shown: 'נכנס בו' }, also: ['גין', 'ג׳יני', 'ג׳יין', 'הג׳ין'], choices: { hidden: ['ג׳ין', 'דיבוק', 'גולם'], shown: ['נכנס בו', 'קילל אותו', 'ברח ממנו'] },
          soft: [[['שד', 'רוח', 'שדון', 'רוח רפאים', 'נשמה', 'רוח רעה', 'פיה'], 'כן! ואיך קוראים לו בערבית? חפשו ג׳ ונ׳.'], [['גן', 'מגן', 'הגנה', 'גינה'], 'יפה! זו קרובה רחוקה. אבל מי שמסתתר כאן גר במנורה.']],
          head: 'ג׳ין: המוסתר!',
          found: '*ג׳ין,* לפי ההסבר המקובל, הוא ״המוסתר״: הוא כאן, ואי אפשר לראות אותו. *מג׳נון* היה מי שג׳ין כזה נכנס בו. היום הוא סתם משוגע.',
          no: {
            דיבוק: 'גם הוא נכנס באדם, אבל *דיבוק* בא מן ד־ב־ק: הוא נדבק. חפשו מי שיוצא ממנורה.', גולם: 'את ה*גולם* דווקא רואים, והוא עשוי מחומר. הוא מן ג־ל־ם: דבר שעוד לא קיבל צורה. חפשו ג׳ ונ׳.',
            'קילל אותו': '*לקלל* הוא מן ק־ל־ל, כמו קל: להקל בכבוד. הג׳ין עשה משהו קרוב יותר.', 'ברח ממנו': 'להפך! ו*ברח* הוא מן ב־ר־ח, שורש אחר.',
          },
        },
      ],
      kin: [
        { word: 'לג׳נן', clue: 'לשגע מישהו, בסלנג. ״הילדים האלה עומדים … אותי״.', text: 'לשגע, בסלנג. מי שמג׳נן אותך מכניס בך ג׳ין, לפחות לפי המילה.', also: ['מג׳נן', 'מגנן', 'לגנן'] },
        { word: 'ג׳ננה', clue: 'התקף של כעס או של שיגעון, בסלנג. בדרך כלל ״חוטפים״ אותו.', text: 'התקף של שיגעון, בסלנג. חוטפים אותו, כאילו מישהו בא מבחוץ.', also: ['גננה', 'ג׳נאנה'] },
      ],
      gift: { word: 'ג׳יני', text: 'חדש במשפחה: *ג׳יני,* זה מן המנורה של אלאדין. המתרגם לצרפתית בחר במילה génie, שהייתה במקור רוח רומית, כי היא נשמעה כמעט כמו ג׳ין.' },
      quiz: { ask: 'איזה שד מסתתר בתוך המילה *מג׳נון*?', head: 'ג׳ין.', text: 'מג׳נון היה מי ש*ג׳ין* נכנס בו. ובערבית ג׳ין הוא ״המוסתר״.' },
      sum: 'בתוך *מג׳נון* מסתתר *ג׳ין.*',
      deep: {
        shape: 'tulip', guests: ['glow'], key: '#ff8d78', keyShade: '#d95f52', keyInk: '#1e1a40', flame: '#ffa98a', line: [{ tongue: 'שמית קדומה', form: '*ג־נ־ן', means: 'לכסות, להגן', star: true }], b: { parts: ['', 'גן', ''], knot: ['״מקום מוגן״', 'עברית'] }, wonder: 'garden',
        trip: [{ font: 'old', rtl: true, list: ['[G', 'N]'] }, { rtl: true, list: ['[ג', 'ן]'] }],
        dig: 'השורש שלהם ממשיך למטה, והאדמה *מכסה* אותו. גרדו אותה!',
        steps: [{
          lead: 'השורש הזה *עתיק* יותר, ופירושו ״לכסות ולהגן״. איזו מילה צמחה ממנו?', ask: 'מקום שמקיפים אותו בגדר, כדי לשמור על מה שבפנים.', right: 'גן', also: ['גן ילדים', 'הגן', 'גינה', 'גן עדן', 'מגן', 'הגנה', 'גנים'], choices: ['חממה', 'פרדס', 'גן'],
          soft: [[['ארמון', 'מבצר', 'טירה', 'עיר', 'חצר', 'כרם'], 'שומרים עליו, נכון. אבל במקום הזה גם צומחים דברים.'], [['תינוק', 'ילד', 'ילדים'], 'קרוב! לאן לוקחים אותם בבוקר?']],
          head: 'גן: מקום מוגן!', found: 'השורש העתיק פירושו לכסות ולהגן. בערבית יצא ממנו ה*ג׳ין,* המוסתר. בעברית יצא ממנו ה*גן,* מקום שגדר שומרת עליו, וגם *מגן* ו*הגנה.* ובבוקר משאירים בו ילדים.',
          no: { פרדס: 'גם *פרדס* היה מקום מוקף חומה, אבל הוא בא מפרסית עתיקה. חפשו בתוך המילה *מוגן.*', חממה: 'היא שומרת על צמחים, אבל *חממה* היא מן ח־מ־ם: מקום חם. חפשו בתוך המילה *מוגן.*' },
        }],
        sum: 'ועמוק מתחתם, מאותו שורש: *גן,* מקום מוגן.',
        signs: { light: { b: '#1c755b', bBack: '#12503e', bRoot: '#9be5c8', aRoot: '#ffbf5c' }, dark: { b: '#1f8465', bBack: '#145744', bRoot: '#9be5c8', aRoot: '#ffbf5c' } },
        dusk: { light: { sky: '#3d4f86', far: '#34406f', hill: '#2c385f', cover: '#2d6b62', sun: '#f4f0da', ill: 'whirl', well: 'petals', thick: 9, grass: 1 }, dark: { sky: '#1b2548', far: '#232f56', hill: '#2a3862', cover: '#2c6259', sun: '#dfe6dc', ill: 'whirl', well: 'petals', thick: 9, grass: 1 } },
      },
    },
  },
};
/** Everything that a round needs: the game's own texts and the pair's, in one. */
const pairOf = (lang, name) => ({ name, ...TEXTS[lang], ...PAIRS[lang][name] });
