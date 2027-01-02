// Each entry inherits the mock-up's colours and buttons for its language.
// knot is what stays on the branch. Only the middle of parts lights up.
const PAIRS = [
  {
    ...WORDS.en, picture: 'rotor',
    a: { parts: ['', 'pen', ''], knot: ['feather', 'Latin'] },
    b: { parts: ['helico', 'pter', ''], knot: ['wing', 'Greek'] },
    root: ['to fly, to rush', 'Indo-European *peth₂-'],
    lead: 'What can a *pen* teach you about where to cut a *helicopter*?',
    steps: [
      {
        ask: 'Which gave the writing *pen* its name?',
        right: 'feather', choices: ['reed', 'feather', 'brush'],
        found: 'Latin penna meant *feather* or wing. A penknife was for cutting a nib into a quill.',
        no: { reed: 'A *reed* can make a fine pen. Try a pen that once flew.', brush: 'A little *brush* gave us the word pencil instead.' },
      },
      {
        ask: 'The dactyl in pterodactyl means finger. What hung from one enormous finger?',
        right: 'wing', choices: ['tail', 'crest', 'wing'],
        found: 'The *wing*. Greek pteron meant wing or feather. A pterodactyl was a “wing-finger”.',
        no: { tail: 'Try spreading your arms instead.', crest: 'A crest belongs on the head. Spread your fingers.' },
      },
      {
        ask: 'A *helicopter* is a spiral wing. In “copter”, what did the *co* belong to?',
        right: 'spiral', choices: ['wing', 'neither', 'spiral'],
        found: 'The *spiral!* Helico | pter. Latin penna and Greek pteron both meant wing or feather. Copter took a wing and two letters extra.',
        no: { wing: 'Find the wing in pterodactyl again. Where does it start?', neither: 'Every letter had a job. English just moved the cut.' },
      },
    ],
    quiz: ['How much of a spiral did a copter steal?', 'Two letters. The wing starts at p, as in pterodactyl. The co came with it.'],
    family: [
      ['penne', 'Quills you can eat. Look at those slanted ends.'],
      ['panache', 'A plume on a helmet.'],
      ['appetite', 'A rush at something. Dinner, perhaps.'],
      ['quadcopter', 'Even with four rotors, the co is still along for the ride.'],
    ],
  },
  {
    ...WORDS.en, picture: 'embers',
    colours: WORDS.he.colours,
    a: { parts: ['', 'focus', ''], knot: ['hearth', 'Latin'] },
    b: { parts: ['cur', 'few', ''], knot: ['fire', 'French'] },
    root: ['hearth', 'Latin focus'],
    lead: 'What can a *focus* start that a *curfew* had to tame?',
    steps: [
      {
        ask: 'What can sunlight brought to a *focus* do to paper?',
        right: 'burn', choices: ['enlarge', 'burn', 'turn'],
        found: '*Burn* it. A lens can gather sunlight into a spot hot enough to start a fire. The old word for a hearth got a new job.',
        no: { enlarge: 'A lens can enlarge the writing. What happens to the paper itself?', turn: 'A lens can turn an image upside down. The page stays put.' },
      },
      {
        ask: 'Which of these also took its name from the hearth?',
        right: 'foyer', choices: ['foyer', 'furnace', 'fuse'],
        found: '*Foyer* is French for hearth. Think of keeping the embers alive under ashes until morning.',
        no: { furnace: 'Close to the fire. The word comes from Latin fornax, an oven.', fuse: 'A fuse can start a fire. Try the room where people gathered for warmth.' },
      },
      {
        ask: 'At night the *curfew* bell rang. What were you told to do to the fire?',
        right: 'cover', choices: ['douse', 'cover', 'feed'],
        found: '*Cover* it. Old French cuevrefeu meant “cover the fire”. That few was French feu, fire. A lens can start one. A bell put it to bed.',
        no: { douse: 'Water would kill the embers. What if you wanted them in the morning?', feed: 'More wood would make it blaze. The neighbours would rather sleep.' },
      },
    ],
    quiz: ['What did a curfew tell you to cover?', 'The fire. The last syllable is a cousin of focus, Latin for hearth.'],
    family: [
      ['focaccia', 'Bread baked on the hearth.'],
      ['fuel', 'Wood for that fire.'],
      ['foyer', 'The hearth gave its name to a gathering place.'],
    ],
  },
  {
    ...WORDS.he, picture: 'join',
    a: { parts: ['מ', 'גבר', ''], knot: ['לחזק', 'עברית'] },
    b: { parts: ['אל', 'גבר', 'ה'], knot: ['השלמה', 'ערבית'] },
    root: ['להיות חזק', 'שורש שמי'],
    lead: 'מה הקשר בין *מגבר* ל*אלגברה*?',
    steps: [
      {
        ask: 'מה מחזק כיתה כמו ש*מגבר* מחזק אות?',
        right: 'תגבורת', choices: ['תגבורת', 'הפסקה', 'מבחן'],
        found: '*תגבורת* מחזקת את הכיתה. מגבר מחזק את האות. נניח שהשיעור הוא במתמטיקה.',
        no: { מבחן: 'המבחן בודק מה כבר יודעים. התגבורת אמורה לעזור לפניו.', הפסקה: 'לפעמים דווקא נשארים לעוד שעה.' },
      },
      {
        ask: 'המילה הערבית אל־גַ׳בּר הופיעה בשם ספר על משוואות. מה פירושה כאן?',
        right: 'השלמה', choices: ['השלמה', 'חלוקה', 'ספירה'],
        found: '*השלמה.* מחזירים את מה שחסר. מחוץ לספר, גַ׳בּר הוא גם איחוי של שבר. לפעמים זה כואב.',
        no: { חלוקה: 'חלוקה מפרידה לחלקים. כאן מנסים להחזיר דבר לקדמותו.', ספירה: 'אפשר לספור מה נשאר. כאן רוצים להחזיר את מה שחסר.' },
      },
      {
        ask: 'בספרדית קראו לו אַלְחֶבְּרִיסְטָה. מה הוא ידע לתקן?',
        right: 'זרוע', choices: ['משוואה', 'כד', 'זרוע'],
        found: '*זרוע* שבורה. מגבר מחזק אות חלש. גַ׳בּר מחזיר את השלם. פעם במשוואה ופעם בעצם שנשברה.',
        no: { משוואה: 'השם באמת קרוב לאלגברה. הפעם השבר כואב.', כד: 'גם כאן מחברים את החלקים. אבל הלקוח עצמו נשבר.' },
      },
    ],
    quiz: ['איזה שבר תיקן פעם אַלְחֶבְּרִיסְטָה?', 'שבר בעצם. בערבית גַ׳בּר הוא גם איחוי של שבר. במתמטיקה הוא נתן לנו את האלגברה.'],
    family: [
      ['גיבור', 'פעם בלט בכוחו. היום מספיק שכל הסיפור יקרה לו.'],
      ['גברת', 'במקרא בעלת הבית. היום פנייה מנומסת.'],
      ['להתגבר', 'גם המים מתגברים. אחר כך צריך להתגבר עליהם.'],
    ],
  },
];
