// The whole family of each pair, with all the words in between. It's the last layer of a round: nobody has to see it, and who asks for it sees everything.
// One line for each word: its form | its language | what it meant | what there is to tell. What's indented grew from the line above it. When a form is written in another script, "=" says how it's read.
// That's how the real game's words.js writes its trees, so those can be shown like this too. "+ form | language | word, word" adds words without a line of their own, and lines that begin with ? ! or - are for the old game.
// `root` is what grew from the root that the two words share, and `before` what else grew from the older one below it: that's only there when the older root has been dug out, and so are lines with a ">".
// The two words, their relatives and the third word are told in words.js already, so they have no text here. In Advanced the words that nobody has seen yet are blank, and what they meant is the clue.
const TREES = {
  en: {
    focus: { root: `
focus | English | point where everything meets
focārium | Spoken Latin | fireplace
  foyer | French | hearth, home
    foyer | English | entrance hall
focācius | Latin | of the hearth
  focaccia | Italian | hearth bread
    focaccia | English | bread with dimples
    μπουγάτσα = bougatsa | Greek | custard pie | A Greek custard pie in flaky pastry. It started out as the same hearth bread, and perhaps it came by way of Turkish. In Thessaloniki it’s breakfast.
feu | French | fire
  cuevrefeu | Old French | cover the fire
    curfew | English | time to be home
focīlis | Spoken Latin | of fire
  fusil | French | flint steel, then a gun
    fusillade | English | many shots at once
    fusilier | English | soldier with an old gun | A soldier with a *fusil,* a light flintlock gun. British regiments kept the name long after the guns went to museums.
focālia | Medieval Latin | firewood
  fouaille | Old French | firewood
    fuel | English | whatever burns
fuego | Spanish | fire
hogar | Spanish | home | Spanish for home. First it was the hearth, and then everything around it. French *foyer* went the same way.
fuoco | Italian | fire | Italian for fire. The Romans said *ignis.* But in nearly all the languages that came from Latin, the hearth took its place.
fogo | Portuguese | fire
foc | Romanian | fire` },
    grammar: { root: `
γραμματική = grammatikē | Greek | the art of letters
  gramaire | Old French | all of learning
    grammar | English | the rules
      glamer | Scots | a magic spell
        glamour | English | what film stars have
γράμμα = gramma | Greek | a letter, a tiny weight
  gram | English | about one paperclip
  program | English | a public notice | In Greek a *programma* was a notice that was put up for everybody to read. Then it was the list of a concert, then any plan, and now it’s what a computer does.
  telegram | English | a letter from far away
  diagram | English | marked out in lines
  epigram | English | written on a stone
  anagram | English | letters moved around
γραφεῖον = grapheion | Greek | a pen
  graphium | Latin | a pen
    graffio | Italian | a scratch
      graffiti | English | scribbles
    grafe | Old French | a pen
      graft | English | a pointed twig
photograph | English | written with light
paragraph | English | written beside | The Greek *paragraphos* was a little line beside the text. In a play it showed where somebody else began to speak. Later it was the name of everything up to the next one.
geography | English | writing about the earth
biography | English | writing about a life
autograph | English | written by oneself
telegraph | English | writing from far away
graphic | English | drawn or written
graphite | English | what you write with`,
    before: `
*krabbô | Early Germanic | crab
  crabba | Old English | crab
    crab | English | probably the scratcher
*kerbaną | Early Germanic | to cut
  ceorfan | Old English | to cut
    carve | English | to cut | The same old scratching, done with a knife.
  cyrf | Old English | a cut
    kerf | English | what the saw takes away | The slot that a saw leaves in the wood. Carpenters allow for it when they measure.` },
  },
  he: {
    מכחול: { root: `
מכחול | עברית | מקל לאיפור עיניים
כוחל | עברית | אבקה לעיניים
לכחול | עברית | לאפר את העיניים
כחול | עברית | צבע השמיים
  כחלחל | עברית | קצת כחול | קצת כחול: ההכפלה מחלישה. אבל במשנה ״ירקרק״ הוא דווקא הירוק שבירוקים, אז משהו התהפך בדרך.
  להכחיל | עברית | להיעשות כחול
  כחליל | עברית | פרפר כחול קטן | פרפר קטן, ולרוב רק הזכרים שלו כחולים. ולדימיר נבוקוב, הסופר, חקר פרפרים כאלה כמקצוע.
  כחלת | עברית | עור שמכחיל | עור שמכחיל ממחסור בחמצן. זה משקל של מחלות: אדמת, צהבת, שפעת.
كحل = כֻּחל | ערבית | אבקה לעיניים
  الكحل = אל־כֻּחל | ערבית | האבקה
    כוהל | עברית | אלכוהול, בקיצור | אותו אלכוהול, רק בלי ה״אל״. המילה הזאת נלקחה ישר מן הערבית, ודילגה על הטיול באירופה.
    alcohol | לטינית | אבקה דקה, תמצית
      אלכוהול | עברית | תמצית היין
        אלכוג׳ל | עברית | לחיטוי ידיים
        אלכוהולי | עברית | שיש בו אלכוהול
        אלכוהוליסט | עברית | מכור לאלכוהול
      workaholic | אנגלית | מכור לעבודה
        וורקוהוליק | עברית | עדיין במשרד
        שופוהוליק | עברית | מכור לקניות` },
    'מג׳נון': { root: `
جنّ = גִ׳נּ | ערבית | המוסתר
  ג׳ין | עברית | שד מן האגדות
  ג׳יני | עברית | זה מן המנורה
مجنون = מַגְ׳נוּן | ערבית | מי ששד נכנס בו
  מג׳נון | עברית | משוגע
جنّن = גַ׳נַּן | ערבית | לשגע
  לג׳נן | עברית | לשגע, בסלנג
ג׳ננה | עברית | התקף של שיגעון
> جنّة = גַ׳נַּה | ערבית | גן, גן עדן | כך קוראים בערבית לגן, וגם לגן העדן. השד, המשוגע וגן העדן יושבים שם על ענף אחד.`,
    before: `
גן | עברית | מקום מוגן
  גנן | עברית | מי שמטפל בצמחים | האדם הראשון הונח בעדן ״לְעׇבְדָהּ וּלְשׇׁמְרָהּ״. המשרה הראשונה בעולם, והפיטורים הראשונים.
    גננת | עברית | היא שומרת על ילדים | הילדים היו השתילים. כך חשב פרידריך פרבל, שהמציא את גן הילדים, והעברית תרגמה אותו מילה במילה.
  גינה | עברית | גן קטן | פעם ירק ופרחים. בעיר זה ספסל, מגלשה, ושלושים כלבים שמכירים זה את זה טוב יותר מהבעלים.
להגן | עברית | לשמור מפני סכנה
  הגנה | עברית | שמירה מפני סכנה | לפי המילון של קליין, רש״י טבע אותה. אחרי תשע מאות שנה היא נכנסה לשם של צבא.
  מגן | עברית | לוח שחוסם חיצים | דוד לא השאיר ציור של שלו. הכוכב עם ששת הקודקודים קיבל את השם ״מגן דוד״ יותר מאלפיים שנה אחריו.
    מיגון | עברית | חיזוק מפני פגיעה
  מוגן | עברית | שמור
  להתגונן | עברית | לשמור על עצמך | ״זה לא מה שאתה חושב״ היא דרך ותיקה לעשות את זה, ואף פעם לא טובה.
  מגננה | עברית | ההפך ממתקפה` },
  },
};
