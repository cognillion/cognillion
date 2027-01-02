// Small display fixtures adapted from the two local word lists. Rarity and order are illustrative.
// Each entry holds a word, a shelf, a definition, and the intermediate forms to show on the branch.
const examples=[
  {
    word:'fairy', root:'*bha-', gloss:'to speak', path:['fārī','fātum','fae'],
    origin:'First the land of enchantment, and only later one of the people who lived there.',
    tiers:['Familiar','Uncommon','Rare','Hidden gems'],
    miss:'pheromone', reason:'It has its own root, *bher-, meaning “to carry”.',
    distractors:['ferry','profane'],
    clues:[
      [8,'Look for a far-off voice in your pocket.'],
      [9,'Look for a baby who can’t talk yet.'],
      [10,'Look for something too holy to say out loud.'],
      [11,'An old word for a prayer.'],
      [12,'Something declared out loud, like taking a vow.']
    ],
    list:[
      ['fate',0,'“What has been spoken”, by the gods. It’s a sentence, in both senses of the word.',['fārī','fātum']],
      ['fable',0,'A tale. The old word for it, fābula, grew from a verb meaning “to speak”.',['fārī','fābula']],
      ['blame',1,'It’s blasphemy, worn down by a thousand years in French mouths. Somewhere along the way the target changed from God to your brother.',['phēmē','blasphēmía','blasmer']],
      ['symphony',1,'Voices together. The second half comes from the Greek word for “voice”.',['phōnē']],
      ['ban',0,'It only meant “to proclaim”. Wedding banns still do. But so many proclamations began with “nobody may” that the word took sides.',['*bannaną','bannan']],
      ['bandit',2,'Italian bandito, a man whose name had been read out in the square: an outlaw. Before he robbed anybody, he was simply announced.',['*bannaną','*ban']],
      ['infantry',2,'Foot soldiers, the lads too young and green to ride. Word for word it’s “the ones who don’t speak”, which any sergeant would approve of.',['fārī','īnfāns','infante']],
      ['banal',3,'The banal mill and the banal oven were the lord’s, and everyone on his land had to use them. What everybody shares is ordinary, and what’s ordinary is, well, banal.',['*bannaną','*ban']],
      ['telephone',1,'In the 1830s a telephone could be a foghorn, or a way of sending messages with musical notes. “Far voice” was a name waiting for the right machine.',['phōnē']],
      ['infant',1,'The Latin word meant “not speaking”. A baby is someone who can’t yet talk.',['fārī','īnfāns']],
      ['ineffable',3,'Unspeakable. Something that cannot be put into words.',['fārī']],
      ['boon',2,'A boon was what you asked for, a prayer. By and by it became what you got.',['bón']],
      ['profess',1,'To profess was to say it aloud in front of everybody, the way monks took their vows. A professor is someone who has announced it.',['fārī','profitērī']]
    ]
  },
  {
    word:'גולגולת',root:'ג־ל־ל',gloss:'לסובב',path:['ג־ל־ג־ל'],
    origin:'״דבר עגול״. הספירה לפי גולגולות נשארה במס גולגולת ובתוצר לגולגולת.',
    tiers:['מוכרות','לא שכיחות','נדירות','פנינים נסתרות'],
    miss:'עגול',reason:'המילה דומה בצליל ובמשמעות, אבל השורש שלה הוא ע־ג־ל.',
    distractors:['גלשן','עגול'],
    clues:[
      [8,'חפשו מה שמתגלגל בים.'],
      [9,'חפשו מה שמסתובב במכונית.'],
      [10,'חפשו משהו עגול בבית המרקחת.'],
      [11,'חפשו מה שגוללים בבית הכנסת.'],
      [12,'אבן שמגלגלים אל פתח מערת קבורה.']
    ],
    list:[
      ['גלגול',0,'מעבר מצורה לצורה. הנשמה מתגלגלת מגוף לגוף.',['ג־ל־ג־ל']],
      ['גלגלת',1,'מתקן שבו חבל נע על גבי חלק עגול שמסתובב.',['ג־ל־ג־ל']],
      ['גלגיליות',1,'נעליים על גלגלים. גם בצליל שומעים את הסיבוב החוזר.',['ג־ל־ג־ל']],
      ['גלגשת',2,'סקייטבורד, לפי האקדמיה. המילה מחברת בין סיבוב לגלישה. הסקייטבורדיסטים החליקו הלאה.',['ג־ל־ג־ל']],
      ['גלגינוע',3,'קורקינט ממונע. השם מחבר בין סיבוב לתנועה.',['ג־ל־ג־ל']],
      ['לגלול',0,'מה שעושים היום עם אגודל אחד עשו פעם בשתי ידיים, עם ספר תורה. אצל שניהם קשה לחזור למקום שהיינו בו.',[]],
      ['גלילון',2,'גליל קטן.',['גליל']],
      ['גליל',0,'דבר מגולגל. בגיאומטריה הוא גוף שמתגלגל. בצפון זה קיצור של ״גליל הגויים״, מחוז העמים. מאותו שורש צמחו גם מילים שמתארות סיבוב ותנועה.',[]],
      ['גל',0,'יש גל של מים ויש גל של אבנים. זו אותה תנועה. אחד עדיין מתגלגל, והשני כבר הפסיק.',[]],
      ['גלגל',0,'שומעים אותו מסתובב, גל ועוד גל. גם הודו־אירופית הכפילה הברה כדי לומר אותו דבר, ומשם באו wheel ו־cycle.',['ג־ל־ג־ל']],
      ['גלולה',1,'תרופה קטנה ועגולה שלוקחים דרך הפה.',[]],
      ['מגילה',1,'ספר שגוללים, דבר מגולגל.',['לגלול']],
      ['גולל',2,'האבן שגלגלו אל הפתח של מערת קבורה. מי ש״סותמים את הגולל״ עושים בדיוק את זה.',[]]
    ]
  }
];

// Second, short round for the Next word button.
const nextSamples = [
  {
    word:'corner',root:'*ker-',gloss:'head',path:['cornū'],origin:'A projecting angle, like the tip of a horn.',
    tiers:examples[0].tiers, miss:'fairy', reason:'Its root means “to speak”.',distractors:['fable','fate'],
    clues:[[0,'A snail seems to have them too.'],[1,'A creature nobody has ever seen has only one.'],[2,'A hard lump on a toe.'],[3,'An insect with little horns.'],[4,'A stag.']],
    list:[
      ['horn',0,'The plain one, and still the thing itself. They were blown before brass was, which is why a car has one.',['*hurną','horn']],
      ['unicorn',1,'One horn. The Greeks filed it under natural history, not myth.',['cornū','ūnicornis','unicorne']],
      ['corn',0,'The kind on your toe. A bit of horn. Popcorn and cornflakes came from a completely different corn, which meant “grain”.',['cornū']],
      ['hornet',2,'It’s “the horned one” too, for its feelers.',['*hurznutō','hyrnet']],
      ['hart',3,'An old word for a stag, “the horned one”.',['*herutaz','heorot']]
    ]
  },
  {
    word:'רכבת',root:'ר־כ־ב',gloss:'לרכוב, להרכיב',path:['לרכוב','רכב','מרכבה'],origin:'כמה מרכבות שמחוברות זו לזו, על מסילה.',
    tiers:examples[1].tiers,miss:'גלגל',reason:'השורש שלה הוא ג־ל־ל.',distractors:['גלגל','גליל'],
    clues:[[0,'כלי נסיעה.'],[1,'עגלת מלחמה.'],[2,'קרונית שתלויה על כבל.'],[3,'חומר שמורכב מכמה יסודות.'],[4,'חומר חיסון.']],
    list:[
      ['רכב',0,'בתנ״ך רֶכֶב הוא מרכבות מלחמה. היום כל מכונית היא רכב, ומחכה לטסט פעם בשנה.',['לרכוב']],
      ['מרכבה',1,'עגלת מלחמה. היום זה גם שמו של טנק.',['לרכוב','רכב']],
      ['רכבל',1,'רכבת ועוד כבל, במילה אחת.',['מרכבה','רכבת']],
      ['תרכובת',2,'חומר מכמה יסודות. אפשר לפרק תרכובת רק בכוח, ולפעמים זה נגמר בפיצוץ.',['להרכיב','הרכב']],
      ['תרכיב',3,'פעם הרכיבו ילדים נגד אבעבועות, כמו שמרכיבים ענף על עץ.',['להרכיב']]
    ]
  }
];
