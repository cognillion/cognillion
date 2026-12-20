// The word list. This is the file to edit when you want to add or fix words.
//
//   # eye                             starts a puzzle; the word the player is shown
//   ? You’re using two of them...     a hint, shown if the player is stuck
//   *h₃ekʷ- | PIE | to see            one word per line: form | language | meaning | card
//     oculus | Latin | eye            indent by two spaces to hang a word under its ancestor
//     ὤψ = ops | Ancient Greek | eye  after "=": how to say it, or other spellings the player may type
//     bœuf = “buf” | French | ox      in quotes after "=": how it sounds, where say.js gets it wrong
//       ~autopsy | English | ... | “Seeing for yourself”...   "~" marks a borrowing
//   + oculus | English | ocular       quick way to add more answers under a word already on the tree.
//                                     Write "ne (Latin)" if it has several words spelled ne
//   / dis- | *dwís | dismal*          a common prefix or suffix (see below)
//   ! widow | why not                 a tempting wrong answer, with something worth knowing about it
//
// Give every puzzle one root. A word made of two, like window from wind and eye, needs two trees side by side, and
// they crowd the screen. Such a word is a fine answer on either tree, but a poor one to start from. The tests check this.
// (The game can still draw two: write the second root after the first, again without any indent, and under the last
// word before the halves join put a line such as "> vindauga", the word they make, which is on the first tree.)
//
// The best root is an important one with a surprise far out on a branch, as Jupiter and diva are for journal.
//
// Every foreign word is shown as it sounds, so that a player can hear the likeness without knowing Greek. say.js works
// it out from the language; a word in another alphabet needs its sound here.
//
// Only English words are answers. The others show how the English ones hang together, so a foreign word
// needs an English one somewhere below it. "*" marks a reconstructed form, which nobody wrote down.
// Meaning: keep it to a word or two, since a foreign word's meaning stands under it on the drawing. If it
// runs on, put the best part first and the rest after a comma, where it can be cut.
// Hints and notes must never contain an answer. The tests check this.
// Card: two or three sentences, shown after the round. A word with a card of its own is worth a
// bonus, and the automatic tree is built from them. Say so when scholars aren't sure.
// A "/" line is for a prefix or suffix so common that sharing it proves nothing: after "/ tri- | *tréyes | triple*",
// tricycle earns no points, as long as it's on the tree under *tréyes. The words at the end of the
// line count all the same; "triple*" means everything that starts with triple.
//
// Accents, capitals and punctuation are ignored when a guess is checked. Puzzles are served seven a
// day, in the order they appear here. Add new ones at the end, then run tools/build_lexicon.py,
// which measures how common each word is and adds thousands of extra answers.
//
// The trees are simplified: many real intermediate stages are skipped.

export const WORDS = String.raw`

# king
? He wasn’t chosen. He was born. So were a lot of other words here.
*ǵenh₁- | PIE | to give birth
  *kunją | Proto-Germanic | family
    cynn | Old English | family
      kin | English | family
    *kuningaz | Proto-Germanic | one of noble birth
      cyning | Old English | king
        king | English | son of the kin | Someone “of the kin”: the well-born one, or the family’s leader. The word is so old that Finnish took it from an early Germanic tongue and still has it nearly whole: kuningas.
    gecynd | Old English | nature, birth
      kind = mankind, kindly | English | what you’re born as
  *kindą | Proto-Germanic | child
    kind | Old High German | child
      Kind | German | child
        Kindergarten | German | children’s garden
          ~kindergarten | English | children’s garden | “Children’s garden”, named by Friedrich Fröbel in 1840. He meant it literally: children were the plants, teachers the gardeners. He also gave them wooden building blocks.
  gignere = gigno, genui | Latin | to beget
    ingenium | Latin | inborn talent
      engin | Old French | cleverness, war machine
        ~engine = engineer | English | inborn talent | Cleverness first, then anything clever: a trick, a trap, a catapult. An engineer built the catapults. The motor is just the latest bright idea.
        ~gin | English | a clever machine | Not the drink, which is from juniper. This is engine with its head cut off: a snare, a hoist, and the cotton gin.
      ~ingenious = ingenuity | English | talented
    genius | Latin | spirit you’re born with
      ~genius | English | spirit you’re born with | Every Roman had one: a guardian spirit that arrived at birth, and got cake and wine on your birthday. You didn’t be a genius. You had one, like a cat.
      ~génie | French | genius, spirit
        ~genie | English | spirit in a lamp | Arabic had jinn. The first French translator of the Arabian Nights reached for a word that sounded right and meant a spirit: génie. So Aladdin’s is a Roman birthday guest.
    gēns = gentis | Latin | clan
      gentīlis | Latin | of the clan
        gentil | Old French | well-born
          ~gentle = gentleman, gentry, genteel | English | well-born
          ~jaunty | English | well-born | Gentle, genteel and jaunty are all French gentil, “of good family”, borrowed at three different times with the accent getting thicker.
    genus | Latin | birth, kind
      genre | French | kind
        ~genre | English | kind
      ~gender | English | kind
      ~generous | English | well-born
      ~general | English | of the whole kind
      malignus | Latin | born bad
        ~malign = malignant | English | born bad
      benignus | Latin | born good
        ~benign | English | born good
    ~genuine | English | native, true
    ~pregnant | English | before birth
    germen | Latin | sprout
      ~germ = germinate | English | sprout
  nāscī = nascor, natus | Latin | to be born
    nātūra | Latin | birth, nature
      ~nature | English | what’s born | Latin for “birth”: what something is like before anybody has had a go at it.
    nātiō | Latin | a birth, a people
      ~nation | English | a birth, a people
    nātālis | Latin | of birth
      Noël | French | Christmas
        ~Noel = Nowell | English | birthday | “Birthday”, worn down from Latin natalis. The first Noel is just the first birthday. Natalie and Natasha are Christmas babies as well.
    nātīvus | Latin | inborn
      ~native | English | inborn
      naïf | French | natural
        ~naive = naïve, naivety | English | just as born | The same word as native: just as you were born. And two lines from it, in spirit, is Renaissance, being born all over again.
    ~puisné | Old French | born later
      ~puny | English | born later | Puis né, “born afterwards”: the younger child, so the small one. Junior judges in England are still called puisne judges, and yes, it’s pronounced “puny”.
    ~Renaissance = renascent | English | rebirth
    cognātus | Latin | born together
      ~cognate | English | born together | “Born together.” Words are cognates when they come from the same parent, however far apart they grew up. That’s the whole game, and it’s on its own tree.
  γίγνομαι = gignomai | Ancient Greek | to be born
    γένεσις = genesis | Ancient Greek | birth, origin
      ~genesis | English | birth, origin
    γένος = genos | Ancient Greek | race, kind
      ~gene = genetic, genome | English | unit of birth
      ~oxygen | English | acid-maker | “Acid-maker”. Lavoisier believed every acid needed it. He was wrong, hydrochloric acid has none, but the name had already been printed.
    Εὐγένιος = eugenios | Ancient Greek | well-born
      ~Eugene = Eugenia, eugenics | English | well-born
    γόνος = gonos | Ancient Greek | seed
      γονόρροια = gonorrhoia | Ancient Greek | flow of seed
        ~gonorrhea = gonorrhoea | English | flow of seed
      ~gonad | English | seed-maker
+ nāscī | English | innate, nascent, natal, nativity, postnatal, prenatal, natural, supernatural, international, née
+ gignere | English | progeny, progenitor, primogeniture, congenital, genital, genitive, indigenous, ingenue, ingenuous, engineer, homogeneous, degenerate, regenerate, generation, congenial
+ γένος | English | genealogy, hydrogen, nitrogen, pathogen, hallucinogen, genocide, Diogenes, heterogeneous, theogony, cosmogony, Iphigenia
+ genus | English | generate, generation, generator, regenerate, degenerate
! genuflect = knee, diagonal | There’s a knee at the front of that one. Romans may have mixed up the two: a father is said to have put a newborn on his knee to show that it was his.
! know = gnosis, cognition | Almost the same sounds, but a different root. You’re not the first to wonder.
! juniper = Geneva, genever | That’s the drink! It’s Dutch genever, “juniper”.
! queen | Wife of the last guess, but not family: a very old word that meant simply “woman”.
! royal = reign, regal, rule, ruler, crown, throne, prince, monarch, rex, castle, duke | Right room in the palace. But Latin rex was someone who kept things straight. This one is here because of his parents.

# onion
? Garlic comes in a crowd of cloves. How many do you count here?
*óynos | PIE | one
  *ainaz | Proto-Germanic | one
    ān | Old English | one
      one | English | a number | Nobody ever wrote the w. People in the west of England began to say “wun” in the Middle Ages, and it spread, but the spelling stayed put. Only, alone and atone keep the old sound.
      once | English | one time
      only | English | one-like
      alone = lonely, lone | English | all one | “All one.” Later people cut it in the wrong place, as a-lone, and made lone, lonely and lonesome out of the second piece.
      atone = atonement | English | at one | Exactly what it looks like: “at one”. To atone was to bring two sides who had quarreled back together.
      any | English | one or other
      endleofan | Old English | one left over
        eleven | English | one left over | “One left.” Count ten on your fingers and there’s one left over. Twelve is “two left”. After that the old Germans gave up on the joke and said thirteen.
    einn | Old Norse | one
  ūnus | Latin | one
    ūnicornis | Latin | one-horned
      ~unicorne | Old French | one-horned beast
        ~unicorn | English | one-horn | One horn. The Greeks filed it under natural history, not myth: travelers swore it lived in India. They had probably heard about a rhinoceros from someone who had heard about a rhinoceros.
    ūniō | Late Latin | oneness
      ~union = reunion | English | oneness
      ~onion | English | one whole | Latin unio was a single large pearl. Farmers used it for an onion as well: one smooth round thing, where garlic is a crowd of cloves. So it’s the same word as union, with more tears.
    ~unite = unity, united, unit | English | to make one
    ~unique | English | the only one
    ūniversus | Latin | turned into one
      ~universe = universal, university | English | turned into one | “Turned into one”: everything there is, rolled together. A university was a whole body of people, a guild of teachers and students. The buildings came later.
    ūncia | Latin | a twelfth
      ~ynċe = ynce | Old English | a twelfth of a foot
        inch | English | a twelfth | Latin uncia was one part in twelve. A twelfth of a foot became an inch, and a twelfth of a Roman pound became an ounce. It’s one word, measured twice.
      ~ounce | English | a twelfth
+ ūnus | English | uniform, unison, unify, unicameral
/ uni- | *óynos | unio*, unit*, uniqu*, univers*
! mono = monologue, monopoly, monarch, monk, monocle, monotone, monogamy | Greek monos is the right number, but from a different root. Try it in Latin.
! garlic = leek, shallot, chive, vegetable, tears, soup, peel, layer, cry | Into the pan with it. The word is about how many pieces it’s in.
! ion = lion, million | It’s in there, letter by letter, and that’s all it is.
! pearl = bulb, round, single, whole | You must have read the old farmers. Now say “single” in Latin.
! two = three, first, number | You’ve started counting. Good. Go back by a step.

# journal
? The root is the bright sky, and what it brings you every morning. A few gods live up there too.
*dyew- | PIE | sky, daylight
  *dyḗws | PIE | sky god, day
    diēs | Latin | day
      diurnus | Latin | of the day
        journal | Old French | daily
          ~journal | English | a daily record | “Daily”. In a monastery it was the book of daytime prayers; then merchants wrote their day’s sales in one. The sky, daylight and the gods all hang on the same root.
        *diurnāta | Vulgar Latin | a day’s worth
          jornee | Old French | a day’s work or travel
            ~journey | English | a day’s travel | As far as you could go in a day. A journeyman isn’t a traveler either: he’s a craftsman paid by the day.
        ~adjourn | English | to set a day | To put off “to a named day”. Sojourn is another: staying somewhere for a day, or under one.
        ~sojourn | English | to stay a day
        ~diurnal | English | by day
      diārium | Latin | daily allowance
        ~diary | English | daily book
      diēs malī | Medieval Latin | bad days
        ~dismal | English | bad days | Dies mali, “bad days”. Medieval calendars marked two unlucky days in every month, when you shouldn’t travel, marry or let blood. Those were the dismals.
      ~dial | English | of the day | A sundial first. Clocks inherited it, then telephones, and now we dial on a sheet of glass with no dial at all.
      merīdiēs | Latin | midday
        ~meridian | English | midday line
      ~quotidian | English | every day
      ~circadian | English | about a day
    Iuppiter = Juppiter, Jupiter, Jovis | Latin | sky-father
      ~Jupiter | English | sky-father | “Sky-father”, said quickly. The Greeks called on Zeu pater, the Hindus on Dyaush pita. One god, remembered from India to Rome.
      ~jovial | English | born under Jupiter | Astrologers held that if you were born under Jupiter, or Jove, you’d be good company. Saturn made you saturnine and Mercury mercurial.
    Ζεύς = zeus, dios | Ancient Greek | Zeus
      ~Zeus | English | Zeus
  *deywós | PIE | god
    *Tīwaz | Proto-Germanic | god of war
      Tīw = tiw | Old English | Tiw
        Tuesday | English | Tiw’s day | Tiw was the one-handed god of war, and his name is simply “god”: the same word as Latin deus. Romance languages gave the day to Mars, their war god, as in mardi.
      Týr | Old Norse | Tyr
    deus | Latin | god
      dieu | French | god
        ~adieu | English | to God | “To God”, as in I commend you to him. Spanish adiós is the same, and English did it too: goodbye is “God be with ye”, worn down.
      ~deity | English | god
      dīvus | Latin | godlike
        diva | Italian | goddess
          ~diva | English | goddess | Italian opera fans called a great soprano a goddess, and meant it. The behavior came later.
        ~divine | English | of a god
        Diāna | Latin | Diana
          ~Diana | English | the shining one
    devá = deva, dev | Sanskrit | god
      ~deva | English | god
+ diēs | English | quotidian, antemeridian, postmeridian, hodiernal
+ Ζεύς | English | dianthus, Dione, Dioscuri
+ devá | English | Devanagari, Devi
+ journal | English | journalism, journalistic
+ deus (Latin) | English | deify, deicide
! day = daily, days, Tag, dag, today | The most famous false friends in the language. The Latin for it looks like a twin, and isn’t related at all. The English word seems to come from one for burning.
! devil = diabolic, diablo, diabolical | No god in the devil: Greek diabolos is “one who throws things across”, a slanderer.
! theology = theos, atheist, theism, enthusiasm, atheism | It means “god”, and so does a Latin word that looks very like it. But the two aren’t related. Scholars were amazed as well.
! July = Julius, Julia, julio, juillet | Maybe! The month is named for Julius Caesar, and his name may mean “descended from the king of the gods”. That would put it here, but it’s only a theory.

# eye
? One is in a wall, one closes at dusk on the lawn, and one is cut open by doctors who want to look for themselves.
*h₃ekʷ- | PIE | to see, eye
  *augô | Proto-Germanic | eye
    ēage | Old English | eye
      eye | English | what you see with | It was a longer word: eage in Old English, with the same sounds as German Auge and, a long way back, Latin oculus. Then the g went soft, and then it went.
      dæġes ēage = daeges eage | Old English | day’s eye
        daisy | English | day’s eye | The “day’s eye”. A daisy closes at dusk and opens with the sun, and Old English speakers were paying attention.
    auga | Old Norse | eye
      vindauga | Old Norse | wind-eye
        ~window | English | wind-eye | A “wind-eye”: a Viking word for the hole in the wall that let smoke out and weather in. Glass came later.
    oog | Dutch | eye
      ~ogle | English | to give the eye | Probably from Low German or Dutch, “to keep giving someone the eye”. It was slang when it arrived in the 1600s and has never become respectable.
  oculus | Latin | eye
    oculāris | Latin | of the eye
      ~ocular | English | of the eye
    ~binoculars = binocular | English | two eyes at once
      ~binocle | French | eyeglasses
        ~Binokel | German | a card game
          ~pinochle | English | a card game | The card game seems to be named after binocle, a pair of eyeglasses. German speakers turned the b into a p somewhere on the way to America.
    ~monocle | English | one eye
    inoculāre | Latin | to graft a bud
      ~inoculate | English | to put an eye in | A gardener’s word. Romans called a plant’s bud its “eye”, and to graft one into another plant was to in-oculate it. Doctors borrowed it for smallpox.
    ~antoillier | Old French | before the eye
      ~antler | English | before the eye | Probably “the branch in front of the eyes”, from ante oculos. At first it was only the lowest point of a stag’s horn.
    ab oculīs | Late Latin | without eyes
      aveugle | French | blind
        ~inveigle | English | to lead blind | Late Latin ab oculis, “without eyes”, became French aveugle, “blind”. To inveigle somebody was first to blind them, then to talk them into it.
  atrōx | Latin | fierce-looking
    ~atrocious | English | fierce-looking
  ferōx | Latin | wild-eyed
    ~ferocious | English | wild-eyed | That -ox is an eye. Latin ferox is “with the look of a wild animal”, and atrocious has the same glare in it.
  ὤψ = ops | Ancient Greek | eye, face
    Κύκλωψ = kyklops, cyclops | Ancient Greek | round-eye
      ~Cyclops | English | round-eye | Greeks heard “round-eye”: the cycl- is a wheel. One rival theory is that it first meant “cattle thief”, and the single eye was invented to explain the name.
    Αἰθίοψ = aithiops | Ancient Greek | burnt-face
      ~Ethiopia | English | land of burnt faces | Greek for the land of the “burnt faces”, people of the far south, where Homer’s gods went to feast.
    ὀπτικός = optikos | Ancient Greek | of sight
      ~optic = optical, optician | English | of sight
    αὐτοψία = autopsia | Ancient Greek | seeing for yourself
      ~autopsy | English | seeing for yourself | Nothing to do with corpses at first. Autopsia is “seeing with your own eyes”. A doctor who didn’t trust the textbooks had to look inside.
    ὀφθαλμός = ophthalmos | Ancient Greek | eye
      ~ophthalmologist = ophthalmology | English | eye doctor
    σύνοψις = synopsis | Ancient Greek | seeing together
      ~synopsis | English | seeing it all together
    μυωπία = myopia | Ancient Greek | shut eyes
      ~myopia | English | shut eyes | “Shutting the eyes”. Anyone short-sighted who has squinted at a bus number knows exactly what the Greeks meant.
+ ὤψ | English | panorama, diorama, prosopagnosia, metope, biopsy, hyperopia, presbyopia, panoptic, panopticon
+ oculus | English | eyelet, ullage, oculist, binocular
! glass = pane, opening, hole, door, frame | The Vikings had no glass in theirs. So what came in through it?
! see = sight, look, watch, vision, view, seen, saw | That’s its job. Those words have roots of their own.
! I = aye | It sounds just right. Nothing else about it does.
! lash = brow, lid, tear, iris, pupil, retina, blink, wink | All within half an inch of it. But not on this tree.
! egg = egg on | Round and white, and from a bird’s root.

# yoga
? An old word for harnessing two animals side by side. English has its own version, and an ox used to wear it.
*yewg- | PIE | to join
  yóga | Sanskrit | a harnessing
    ~yoga | English | a harnessing | “A yoking”: in the oldest hymns it was horses and chariots. Then it was the mind that had to be harnessed. The stretchy trousers came some three thousand years later.
      yogi | English | one who practices
  *juką | Proto-Germanic | yoke
    ġeoc = geoc | Old English | yoke
      yoke | English | what joins two oxen | The same word as yoga, near enough, with six thousand years between them. The yellow of an egg is spelled with an l, and simply means “yellow”.
  iugum | Latin | yoke
    ~conjugal | English | yoked together
    ~conjugate | English | to yoke together
    ~subjugate | English | to put under the yoke | “Under the yoke.” Romans made a beaten army walk, unarmed and bent double, under an arch of spears. Some armies would rather have died.
    iugulum | Latin | collarbone
      ~jugular | English | of the throat | From the Latin for a collarbone, a “little yoke”: it joins your shoulders. The vein runs just above. Going for it is a later hobby.
  iungere | Latin | to join
    ~join = joint, joiner | English | to join
    ~junction | English | a joining
    ~juncture | English | a joining
    ~adjoin | English | to join on to
    ~conjunction | English | a joining together
    ~junta | English | a joined group | Spanish for a meeting, from Latin for “joined”. It ran local government quite peacefully until a certain kind of general took it up.
    iuxtā | Latin | close by
      ~juxtapose | English | to place close by
      ~joust | English | to come close | “To come close together.” It’s a polite way of putting it, when both of you are on horses and carrying long poles.
        jostle | English | to joust a little | A joust with no horses, no poles and no ladies watching. You’ll find one on any morning train.
  ζυγόν = zygon | Ancient Greek | yoke
    ~zygote | English | yoked | “Yoked”: the moment when two cells become one, and somebody’s name day begins.
    συζυγία = syzygia | Ancient Greek | a yoking together
      ~syzygy | English | yoked together | Sun, moon and Earth in a straight line. It has three y’s and no other vowel, so it’s a fine thing to think of when somebody suggests hangman.
    ζεῦγμα = zeugma | Ancient Greek | a yoking
      ~zeugma | English | a yoking | One verb yoked to two things that don’t match. “He took his hat and his leave.” “She left in a taxi and a rage.”
+ iungere | English | enjoin, injunction, conjoined, rejoin, rejoinder, disjointed, adjunct, subjunctive
! yogurt = yoghurt | It’s in the same café, but that’s Turkish, “to thicken”.
! adjust = just, justice | That one’s mostly Latin iustus, “right”, though a word from this tree did lean on it.
! stretch = exercise, mat, pose, meditation | That’s how it looks from outside. From inside it’s about harnessing something.

# escape
? Somebody grabs you by the collar. What do you leave in his hand?
cappa | Late Latin | hooded cloak
  *excappāre | Vulgar Latin | to get out of one’s cloak
    ~escape | English | to get out of one’s cape | Ex cappa, “out of one’s cape”. The guard has hold of it, and you’re round the corner in your shirt. So what Superman does with his is the wrong way round.
      scapegoat | English | the goat that escapes | Made up by William Tyndale in 1530 for the Bible: a goat loaded with everyone’s sins and let go in the desert. The name says it’s the lucky one.
      escapism | English | getting away from it all
    ~escapade | English | a getting out
  ~cape | English | cloak
  cæppe | Old English | hood
    cap | English | hood
      handicap | English | hand in cap | A game, “hand in cap”: two people swapped things, an umpire set the difference, and everyone put forfeit money in a cap. Then umpires did it with racehorses.
  cāp | Old English | priest’s cloak
    cope | English | priest’s cloak
  cappella | Late Latin | little cloak
    ~chapel | English | little cloak | Saint Martin cut his cloak in two and gave half to a beggar. The Frankish kings kept the other half in a shrine, and the shrine took the name of the “little cloak”.
      ~chaplain | English | keeper of the cloak
    ~a cappella = acapella | English | in chapel style | “In the style of the chapel”: no instruments, just voices. Every student group that sings in an underpass is, word for word, in a little cloak.
  ~chaperone = chaperon | English | hood | A hood. She covered up the young lady, just as a hood does, and had about as much conversation.
  cappuccio | Italian | hood
    ~capuchin | English | friar with a hood | Friars with a pointed hood. A brown monkey with a dark patch on its head reminded somebody of them.
    ~cappuccino | English | little hooded friar | The brown of a Capuchin friar’s robe, with milk in it. So there’s a hood in the name, and the foam has nothing to do with it.
  ~caparison | English | a horse’s cloak | A horse’s best clothes: the big embroidered cloth that it wore at a tournament, down to the knees.
  ~kepi | English | little cap | The flat-topped hat of the French Foreign Legion. They got it from the Swiss, Käppi, a little cap.
+ cappa | English | capelet, mobcap, madcap, ice-cap, kneecap, escapee, escapologist, inescapable
! capital = captain, chapter, chef, chief, cattle, decapitate, achieve, mischief | Latin caput, “head”. A hood does go on one, and the two may well be family. But nobody has proved it.
! landscape = seascape, cityscape | Dutch landschap, with the -ship of friendship. Nobody is getting away in it.
! exit = leave, run, prison, jail, freedom, flee | That’s the idea. Now, what were you wearing?
! cloak = clock, coat, jacket | Yes! That’s what he’s left holding. Now say it in Latin.

# villain
? He only worked there. The big house had a name for the place he lived, and then one for him.
*weyḱ- | PIE | household, village
  οἶκος = oikos | Ancient Greek | house
    οἰκονομία = oikonomia | Ancient Greek | household management
      ~economy = economics, economic, economical | English | housekeeping | “Housekeeping.” It was about jars of oil and who was minding the goats. Only in the 1600s did people begin to speak of a whole country as one large, badly run home.
    ~ecology = ecological, eco | English | study of the household | Coined by Ernst Haeckel in 1866: the whole living world as one household. The economy and the ecology are the same house. You’d never know it from the way they talk.
    διοίκησις = dioikesis | Ancient Greek | housekeeping
      ~diocese | English | a bishop’s household
    παροικία = paroikia | Ancient Greek | living beside
      ~parish | English | a living beside | Greek for “living beside” a place, as a foreigner. The first Christians felt like strangers passing through. Then they put up a church hall and started a jumble sale.
      ~parochial | English | of the parish
    ~ecumenical | English | of the inhabited world | Greek oikoumene was all of the world that had anybody at home in it. An ecumenical council was for everyone, or at least for everyone who agreed.
  vīcus | Latin | village, street
    vīcīnus | Latin | neighbor
      ~vicinity | English | neighborhood | Where the people live who share your street, Latin vicus. In an airport announcement it has no people in it at all.
    wīc | Old English | dwelling, trading place
      wick | English | village
        bailiwick | English | a bailiff’s village | The village a bailiff looked after. Now it’s the subject somebody at work won’t let you touch.
      Greenwich = Norwich, Warwick, Sandwich | English | green harbor | “Green harbor”. The -wich was a trading place. So every ham and cheese is named after an earl, who was named after a “sandy harbor”.
      ~Viking | English | one who camps? | Maybe from wic, a camp on somebody else’s shore. Or maybe from Norse vik, a creek. They didn’t stay long enough for anybody to ask.
  vīlla | Latin | country house
    ~villa | English | country house
      ~village | English | houses round a villa | What grew up around the big house: huts, smoke, chickens. The villa has gone, as a rule, and the chickens are still there.
    ~villain | English | farmhand | A farmhand, tied to the villa. The people in the big house decided that he must be rude, and then dishonest, and then that he tied girls to railway lines.
/ eco- | οἶκος | econom*, ecolog*, ecumen*
! echo = eco-friendly | She was a nymph who pined away for Narcissus. Nothing left of her but the voice.
! vile = vilify, revile, evil, vill | The French thought so too, and it made him worse. But Latin vilis was “cheap”, another word.
! hero = bad, crook, criminal, enemy, wicked, Joker | That’s his part in the film. Where did he live before that?
! farm = peasant, farmer, house, home, town, hamlet | You’re walking up to the door. Now in Latin, or in Greek.
! violin = villi, villus | Vibrating strings, or very small hairs. Nobody lives there.

# feather
? What it does is in the root: up in the air, very fast. It wrote most of the world’s books, too.
*peth₂- | PIE | to fly, to rush
  *feþrō | Proto-Germanic | feather
    feþer = fether | Old English | feather
      feather | English | what a bird wears | English f is Latin and Greek p, time after time: father and pater, foot and pedal. So this is one word with penna and pteron, and they all just mean “flyer”.
  penna = pinna | Latin | feather, wing
    ~penne | Old French | feather
      ~pen | English | feather | A feather: for a thousand years a pen was a goose quill with the end cut. A pen-knife was for trimming it. German Feder still means both.
    penna | Italian | feather, pen
      penne | Italian | pens
        ~penne | English | quills | “Pens”, or quills. Look at the ends of the pasta: cut on the slant, like a nib. They hold sauce better than ink.
    pinnāculum | Late Latin | little wing, peak
      ~pinnacle | English | little wing
      pennacchio | Italian | plume
        ~panache | English | a plume | The plume on a helmet. Cyrano de Bergerac dies on the word, in the last line of the play: the one thing nobody can take from him. English took it straight home.
    ~pinion | English | wing tip
  petere = peto | Latin | to rush at, to seek
    ~petition | English | a request
    ~appetite | English | going for it | Ad-petere, to make a rush at something. It’s the same verb as compete, to go for it together. Anyone with brothers will recognize both.
    ~compete = competition, competent | English | to rush together
    ~impetus = impetuous | English | a rush at
    ~repeat | English | to go at again
    ~perpetual | English | rushing on
    ~petulant | English | always attacking
    propitius | Latin | falling forward, favorable
      ~propitious | English | favorable
  πτερόν = pteron | Ancient Greek | wing, feather
    ~hélicoptère | French | spiral wing
      ~helicopter | English | spiral wing | “Spiral wing”: helix + pteron. A French coin collector coined it in 1861, long before anyone left the ground in one. English cut it in the wrong place, and got copters and helipads.
      ~quadcopter = copter, helipad, heliport, gyrocopter | English | four-something | A word built on a mistake. The joint in helicopter is helico-pter, but people heard heli-copter, and now there are quadcopters, with a beheaded spiral stuck to a wing.
    ~pterodactyl | English | wing-finger | “Wing-finger”. Its wing hung from one enormously long fourth finger. It isn’t a dinosaur, but it’s the best way of remembering how to spell helicopter.
    ~archaeopteryx | English | ancient wing
    ~Lepidoptera = lepidopterist | English | scale-wings | Butterflies are “scale-wings”: the dust on your fingers is tiny scales. Beetles are Coleoptera, “sheath-wings”, and bats are Chiroptera, “hand-wings”.
    ~Coleoptera = coleopterist | English | sheath-wings
  πίπτω = pipto | Ancient Greek | I fall
    σύμπτωμα = symptoma | Ancient Greek | a falling together
      ~symptom = symptomatic | English | a falling together | Things that “fall together”. A cough, a fever and a rash happen at once, and the doctor’s job is to see what they’re all falling from.
    ~asymptote | English | not falling together | A curve that gets nearer and nearer to a line and never touches it: “not falling together”. The saddest word in mathematics, and the same one as symptom.
    πτῶμα = ptoma | Ancient Greek | a fallen body
      ~ptomaine | English | corpse-stuff | “Corpse-stuff”, from the Greek for one who has fallen. People used to blame bad seafood on ptomaine poisoning. They were wrong, but it was a good word to groan.
+ petere | English | centripetal, impetigo, appetizer, repetition, competitor, in-petto
+ πίπτω | English | peripeteia, ptosis, symptomatic
+ πτερόν | English | peripteral, pterosaur, apteryx, diptera, pteridology
! pencil = pencils, penicillin | The most surprising one here. It isn’t a smaller version of what you’d think. It’s Latin penicillus, a “little tail”, for a paintbrush. So is penicillin.
! plume = plumage, pluma | That’s another family, related to fleece. But it’s just the right idea.
! wing = wings, fly, flight | Pter means exactly that, but English wing comes from something like “to blow”. Its real English cousin is on every bird.
! hippopotamus = potamos, Mesopotamia | Perhaps! Greek potamos, river, may be “the rushing one”. Nobody’s sure.
! father = leather, weather | It rhymes with one and looks like another. No.
! down = bird, quill, duck, goose, nest, pillow, boa, beak | All soft, and all from somewhere else.

# monster
? The Romans took them as warnings from the gods. The root is about what goes on in your head.
*men- | PIE | to think
  *gamundiz | Proto-Germanic | mind
    gemynd | Old English | memory, mind
      mind | English | what you think with
  monēre = moneo | Latin | to remind, to warn
    mōnstrum | Latin | omen
      monstre | Old French | omen, freak
        ~monster | English | a warning | A monstrum was a warning from the gods. A calf born with two heads wasn’t just strange; it was a message, and somebody had to work out what it said.
      mōnstrāre | Latin | to point out
        ~demonstrate | English | to point out | Same word as monster, no teeth. A monstrum was a sign, so monstrare was to show. Every math teacher who demonstrates is being, in origin, a little monstrous.
        ~muster | English | to show up
    monumentum | Latin | a reminder
      ~monument | English | a reminder
    monitor | Latin | one who warns
      ~monitor | English | one who warns | A warner. Monitor lizards got the name because people thought they warned you when crocodiles were near. They don’t, so watch the river.
    Monēta | Latin | a title of Juno
      ~mynet | Old English | coin
        mint | English | where coins are made
      ~money | English | from Juno’s temple | Rome’s first mint stood beside the temple of Juno Moneta. Romans said Moneta meant “she who warns”, though scholars argue. Either way, your cash is named after a goddess’s nickname.
    ~premonition | English | warning beforehand
    ~admonish | English | to warn
    ~summon | English | to remind quietly
  mēns = mentis, mentem | Latin | mind
    ~mental | English | of the mind
    ~demented | English | out of one’s mind
    mentiō | Latin | a calling to mind
      ~mention | English | a calling to mind
    commentum | Latin | something thought up
      ~comment | English | something thought up | In Latin a commentum was something made up, a fabrication. Scroll down any web page to see the old meaning still in use.
  meminī | Latin | I remember
    mementō | Latin | remember!
      ~memento | English | remember! | It’s an order: “Remember!” Memento mori, remember you must die. There’s no o after the first m, however many people write momento.
    ~reminiscent = reminisce | English | remembering
  Minerva | Latin | goddess of wisdom
    ~Minerva | English | goddess of wisdom | Rome’s goddess of wisdom, probably “the one with the mind”. Her owl still sits on Greek euros, under her Greek name, Athena.
  μανία = mania | Ancient Greek | madness
    ~mania | English | madness
    ~maniac | English | mad person
  μάντις = mantis | Ancient Greek | prophet
    ~mantis | English | prophet | Greek for “prophet”. Watch one standing with its front legs folded, apparently in prayer, and the name explains itself. Then it eats somebody.
    νεκρομαντεία = nekromanteia | Ancient Greek | prophecy by the dead
      ~necromancy | English | prophecy by the dead
  μιμνήσκω = mimnesko | Ancient Greek | I remind
    μνημονικός = mnemonikos | Ancient Greek | of memory
      ~mnemonic | English | of memory
    Μνημοσύνη = mnemosyne | Ancient Greek | Memory
      ~Mnemosyne | English | Memory, mother of the Muses | Memory herself, a Titan. She spent nine nights with Zeus and had nine daughters, the Muses. Before writing, every song and legend had to come from Memory.
    ἀμνησία = amnesia | Ancient Greek | forgetting
      ~amnesia | English | forgetting
    ἀμνηστία = amnestia | Ancient Greek | forgetting
      ~amnesty | English | a forgetting | Amnesia’s twin: an agreement to forget. In 403 BC, after a civil war, the Athenians swore an oath “not to remember the wrongs”. It held.
  Μοῦσα = mousa, musa | Ancient Greek | Muse
    ~muse | English | goddess of the arts
    μουσεῖον = mouseion | Ancient Greek | shrine of the Muses
      ~museum | English | shrine of the Muses | A shrine to the Muses. The most famous one, at Alexandria, had no glass cases: it was a live-in research institute with free dinners. The Muses are probably “the minded ones”.
      ~mosaic | English | work of the Muses | Work worthy of the Muses. Roman gardens had little grottoes to them, decorated with patterns in colored stone. Moses has nothing to do with it.
    μουσική = mousike | Ancient Greek | the Muses’ art
      ~music | English | the Muses’ art
  αὐτόματος = automatos | Ancient Greek | self-minded
    ~automatic = automaton, automated | English | self-minded | “With a mind of its own.” In Homer the gates of heaven open automatos, by themselves, which makes them the first automatic doors in literature.
  Μέντωρ = mentor | Ancient Greek | Mentor
    ~mentor | English | a wise guide | An old friend Odysseus left in charge of his son. He was fairly useless. The good advice came when the goddess Athena borrowed his face.
  mántra = mantra | Sanskrit | instrument of thought
    ~mantra | English | instrument of thought
    mantrin | Sanskrit | counsellor
      ~mandarin | English | counsellor | Sanskrit mantrin, “counsellor”, became a Malay word for minister, and the Portuguese took it to China. The little orange was probably named for the officials’ robes.
+ mēns | English | dementia, vehement, mentality, commentary, mendacious
+ monēre | English | monition, remonstrate, demonstration, monstrous, monstrosity
! amuse = amusing, bemuse, amusement | It looks like the work of a Greek goddess, but it’s French for “to stand about gaping”.
! mathematics = math, maths | A good guess, but Greek manthanein, “to learn”, is usually given a root of its own.
! man = woman, human | People have tried: man, the thinking animal. Most dictionaries don’t dare.
! moment = momento, momentum | Those are from Latin movere, to move. But change the last few letters, and you may have something.
! show = shows | That’s what the Latin means, so you’re close. But the English word is another one, and once meant “to look”.
! Minotaur | Every inch a monster, but the name is “the bull of Minos”: Minos plus taurus.
! memory = remember, memorial, commemorate, mémoire, memorable | It feels right, but most dictionaries give it a root of its own. A keepsake would be another matter.

# soccer
? Students in Oxford cut a long word down to a syllable from the middle of it. It was about people who stick together.
*sekʷ- | PIE | to follow
  socius | Latin | companion
    ~social | English | of companions
      ~parasocial | English | beside company | Two researchers coined it in 1956, for the friendship viewers feel with a face on TV. Cambridge made it word of the year for 2025. They still don’t know your name.
    ~society | English | company
    ~associate | English | to join as a companion
      association | English | company
        soccer | English | association football | Oxford students cut “association football” down to assoc, and added -er. So the word that annoys the British most is one they made themselves.
  sequī = sequor | Latin | to follow
    ~sequel | English | what follows
    ~sequence | English | a following
    ~sect | English | a following
    secundus | Latin | following
      ~second | English | following | The one that follows the first. The tick of the clock is the same word: an hour was divided into minutes, and then divided a second time.
    *sequere | Vulgar Latin | to follow
      ~sue | English | to follow | To follow somebody, all the way into court.
      ~pursue = pursuit | English | to follow after
      ~ensue | English | to follow on
      ~suit | English | things that follow | A jacket and trousers that go together, cards that go together, a man on his knees going after a lady. Suite is the same word with its French vowels on.
      ~suite | English | things that follow
    exsequī | Latin | to follow to the end
      ~execute | English | to follow to the end | “To follow to the end.” You execute an order. Then you execute a sentence, and it turns out that the sentence was about a person.
    ~persecute | English | to follow through
    ~consequence | English | what follows with it
    ~obsequious | English | following along | Once it was praise: obedient, dutiful. Following a person closely is a virtue right up to the moment you bump into them.
  *sehwaną | Proto-Germanic | to see
    sēon | Old English | to see
      see | English | to follow with the eyes? | Perhaps “to follow with the eyes”. Try not doing it when something moves across the window.
      sight | English | a seeing
+ sequī | English | consecutive, executive, subsequent, prosecute, sequin, suitor, suitable, executioner, segue, non-sequitur
! friend = friendship, follower, fan | That’s the feeling it’s about. Think of how Latin would say “companion”.
! football = ball, goal, kick, team, World Cup, league, player, FIFA, Messi | That’s what they were playing. But the name was cut from the other word, the one about a club.
! sock = socket, socks, suck | Worn for it, by everybody. It isn’t where it comes from.
! rugby = rugger, cricket | The same students called that one rugger. It’s named after a school.
! sack = sucker, success, succeed | Those are all after something else.

# dress
? A sergeant makes his men do this to their line, until it isn’t crooked. Whoever keeps things in line is family.
*h₃reǵ- | PIE | to make straight, to lead
  *rehtaz | Proto-Germanic | straight
    riht | Old English | straight, just
      right = rights, righteous, upright, outright | English | straight | It was “straight” before it was correct, and correct before it was a hand. A right angle has kept the first sense. The left hand was never asked what it thought.
  *rīkijaz | Proto-Germanic | royal, mighty
    rīce | Old English | powerful
      rich = riches, enrich | English | powerful | It meant “powerful”. Then people noticed what the powerful had in common.
    rīċe | Old English | kingdom
      bishopric | English | a bishop’s realm | A bishop’s kingdom. The -ric is the same word as German Reich, which must be strange for both of them.
    Reich | German | empire
      ~Reich = Reichstag | English | realm
  recenian | Old English | to set in order
    reckon = reckoning | English | to put straight | To put in a straight row, and so to count. A day of reckoning is when somebody finally reads out the bill. In the American South, I reckon, it’s just thinking.
  regere = rego | Latin | to keep straight, to rule
    rēctus | Latin | straight
      ~rectangle | English | straight corners
      ~rectify | English | to put straight
      ~correct | English | put straight
      ~erect | English | straight up
      ~rector = rectory, rectitude | English | one who keeps straight
      ~rectum | English | the straight one | “The straight one.” Greek doctors had only looked inside animals, where it is. In people it bends. Nobody had the heart to tell them.
    dīrigere = directus | Latin | to set straight
      ~direct = direction, director | English | set straight
      ~dirigible | English | what can be steered | A balloon that can be steered. Dirigible means just that, and it has nothing to do with being rigid, though the Zeppelins were.
      droit | French | right, law
        ~adroit | English | to the right | French à droit, “to the right”: handy. Latin for a right hand gave us dexterous. Someone maladroit has, in all fairness, two left hands.
        ~maladroit | English | not to the right
      *dīrēctiāre | Vulgar Latin | to put straight
        dresser | Old French | to set up, to arrange
          ~dress = dresser | English | to put straight | To put straight. Soldiers still dress their ranks and nurses dress a wound. People were “dressed” once everything was in its place, and from there it took one step to the gown.
            redress | English | to set straight again
          ~dressage | English | training
          ~address | English | to direct | To “direct” something straight at someone: first a speech, then a letter, then a tennis ball, if you’re playing properly.
    rēgula | Latin | straight stick
      ~regular = regulate, regulation, irregular | English | by the stick
      riule | Old French | rule
        ~rule = ruler | English | straight stick | Latin for a straight stick. So the ruler in a pencil case and the ruler on a throne are the same thing: something to keep the lines from wandering.
      reille | Old French | iron bar
        ~rail = railing, railway, railroad | English | a straight bar | The same Latin stick as rule, worn down in other mouths. The bird called a rail seems to be named for its voice, which is dreadful.
    regimen | Latin | guidance
      ~regime = regimen | English | guidance
      ~regiment | English | men in order
    regiō | Latin | a line, a district
      ~region | English | a line drawn | First a straight line. Roman priests drew them across the sky with a stick, to see which part a bird was flying in. Then it was the part.
    surgere | Latin | to rise
      ~surge = insurgent, resurgence | English | to rise
      ~source = resource | English | a rising | Where water “rises”: a spring. In French it still is one. It’s the past tense of a Latin verb for standing up straight, and so is resurrection.
      ~resurrection = resurrect, insurrection | English | a rising again
    ērigere | Latin | to set upright
      all’erta | Italian | to the watchtower!
        ~alert | English | to the watchtower! | Italian all’erta, “up on the height!” It’s what a captain yelled when it was time to climb up and look. The erta is a steep place, something standing erect.
    *excorrigere | Vulgar Latin | to set right
      scorta | Italian | a guide
        ~escort | English | a guide | Italian scorta, someone who sets you right on the way. It was guides, then guards, then a warship, then a Ford.
  rēx = regis, regem | Latin | king
    rēgālis | Latin | of a king
      ~regal | English | of a king
      roial | Old French | royal
        ~royal = royalty, viceroy | English | of a king | Regal, royal and real, the Spanish coin, are the same Latin word by three roads. And Real Madrid are the royal ones, not the genuine ones, whatever anybody sings.
        ~realm | English | a king’s land
    rēgnum | Latin | kingship
      ~reign = interregnum | English | to be king
    rēgīna | Latin | queen
      ~Regina | English | queen
    ~regicide | English | king-killing
  rā́jan = rajan, राजन् | Sanskrit | king
    rājā = raja, राजा | Hindi | king
      ~rajah = raja | English | king | The Latin for a king, rex, and the Sanskrit, raja, are the same word. It was clues like this that set a judge in Calcutta, William Jones, wondering in 1786, and started the study of this whole game.
      mahārājā = maharaja, महाराजा | Hindi | great king
        ~maharajah = maharaja, maharani | English | great king
      rājpūt = rajput, राजपूत | Hindi | king’s son
        ~Rajput | English | king’s son
    rājya = raj, राज्य | Sanskrit | rule
      ~raj | English | rule | Hindi for “rule”. The British one lasted from 1858 to 1947. At the top of it was a king whose title in Latin, rex, is the same word.
  ὀρέγω = orego | Ancient Greek | to stretch out
    ὄρεξις = orexis | Ancient Greek | appetite
      ~anorexia = anorexic | English | no appetite | “No reaching out”: to want something is to stretch a hand toward it. The an- is “not”. Doctors named the illness in 1873, and not very well, since the patients are often hungry.
+ rēctus | English | rectilinear, rectification, rectitude, incorrect, correction, erection, erectile
+ rēgula | English | regularity, deregulate
+ regere | English | regent, incorrigible, corrigible, corrigendum, dirigiste, dirge
+ rēgālis | English | regalia, royalist
! skirt = gown, clothes, shirt, suit, wear, blouse, clothing, fashion, outfit, garment, robe, costume | That’s what’s in the closet. But soldiers do this to a line, cooks to a salad, and nurses to a wound. What do all three have in common?
! press = stress, mattress, trespass, tress | It only rhymes.
! naked = undress, undressed | Getting out of one doesn’t get you off the tree. Try to think of things that are straight.
! straight = line, lead, leader, king, stretch, reach | That’s just what the root means. Now say it in Latin, or think of who sits on a throne.

# vodka
? It’s a pet name for something much weaker, which you can’t live without.
*wódr̥ | PIE | water
  *watōr | Proto-Germanic | water
    wæter = waeter | Old English | water
      water | English | what’s in the glass
  *wētaz | Proto-Germanic | wet
    wǣt | Old English | wet
      wet | English | wet
  *waskaną | Proto-Germanic | to wash
    wascan | Old English | to wash
      wash | English | to clean with water
  *utraz | Proto-Germanic | water animal
    otor | Old English | otter
      otter | English | water animal | The “water animal”, and a close cousin of the Hydra: otter and hydra started out as the same word. One steals fish. The other grows two heads whenever you cut one off.
  unda | Latin | wave
    abundāre | Latin | to overflow
      ~abundance = abundant, abound | English | an overflowing | To have so much that it comes over the side, in waves: ab-undare. Redundant is its sad brother, “flowing back over”, more water than anybody needs.
    redundāre | Latin | to overflow
      ~redundant | English | overflowing
    superundāre | Late Latin | to flood over
      ~surround | English | to flood over | Surround has nothing to do with round! It’s super-undare, “to flood over”. People misheard a round in it, and the meaning quietly moved to match.
    ~undulate | English | to make waves
    ~inundate | English | to flood
    ~undine = ondine | English | water spirit | The Renaissance doctor Paracelsus gave each element its own spirit: gnomes for earth, salamanders for fire, sylphs for air, and undines, “wave-girls”, for water.
  ὕδωρ = hydor, hudor, ydor | Ancient Greek | water
    ὕδρα = hydra | Ancient Greek | water snake
      ~hydra | English | water snake
    κλεψύδρα = klepsydra | Ancient Greek | water-thief
      ~clepsydra | English | water-thief | A “water-thief”, with the klep- of kleptomaniac. It was a clock that dripped, and Athenian courts used one to time speeches. When the water ran out, you sat down.
    ὕδρωψ = hydrops | Ancient Greek | water-swelling
      ~dropsy | English | water-swelling
    ~hydrogène | French | water-maker
      ~hydrogen | English | water-maker | “Water-maker”: burn it and you get water, as Lavoisier showed. German still says it plainly: Wasserstoff, “water stuff”.
    ~hydrangea | English | water jug | A “water jug”, with the same -ange- as in angiogram. It isn’t about how thirsty the plant is, though it is. The seed pod looks like a tiny pitcher.
    ~hydrant | English | water pipe
    ~dehydrate = dehydrated, dehydration, hydrate | English | to take the water out
    ~hydraulic | English | of water pipes
  *voda | Proto-Slavic | water
    вода = voda | Russian | water
      водка = vodka | Russian | little water
        ~vodka | English | little water | “Little water”, said fondly. People all over Europe called spirits “water of life”: aqua vitae, eau de vie, whiskey. Russians just dropped the life and kept the water.
  *udenskyos | Proto-Celtic | water
    uisce | Irish | water
      uisce beatha = usquebaugh, uisge beatha | Irish | water of life
        ~whiskey = whisky | English | water of life | Irish uisce beatha, “water of life”. English speakers managed the first word and gave up. So whiskey and vodka are the same word: water.
/ hydro- | ὕδωρ | hydrogen*, hydrops
! aqua = agua, acqua, aquarium, aquatic, eau, aquavit, água, aqueduct | The Romans said that, yes, but it’s not this word. The ancients had two: one for the stuff, and one, perhaps, for the stuff on the move.
! winter | Maybe “the rainy season”! It’s an old suggestion, but far from certain.
! votka | Close, but check the spelling.

# true
? What does somebody you can rely on have in common with something that stands in a wood?
*dóru | PIE | tree, wood
  *trewą | Proto-Germanic | tree
    trēow = treow | Old English | tree
      tree | English | what this game grows
  *trewwiz | Proto-Germanic | firm, faithful
    trēowe = treowe | Old English | faithful
      true | English | firm as a tree | True is tree. To be true was to be firm and steady, as a tree is. A carpenter still “trues up” a plank, and a true friend was never about the facts.
      trēowþ = treowth | Old English | faith
        truth = troth | English | faith
        ~betroth | English | to pledge faith
      trewes | Old English | pledges
        truce | English | pledges | A plural in disguise, like dice: “trues”, meaning promises. One true, two truce. You need at least two for it to work.
  *traustą | Proto-Germanic | firmness
    traust | Old Norse | help, confidence
      ~trust | English | firmness
      ~tryst | English | a trusted place | A place where you were trusted to stand: first a hunter’s post, waiting for deer to be driven past. Then people began waiting there for something nicer.
  *terwą | Proto-Germanic | tree sap
    teoru | Old English | tar
      tar | English | tree sap | Tree juice. Pine sap was cooked into tar to keep ships dry, and sailors in their tarred jackets became Jack Tars.
  *trugą | Proto-Germanic | wooden thing
    trog | Old English | trough
      trough | English | wooden thing
  *trawją | Proto-Germanic | wooden board
    trēġ = treg | Old English | wooden board
      tray | English | wooden board
  δόρυ = dory | Ancient Greek | wood, spear
  δρῦς = drys | Ancient Greek | oak
    δρυάς = dryas | Ancient Greek | oak nymph
      ~dryad | English | oak nymph | An oak nymph, then a nymph of any tree. A hamadryad lived and died with a particular one, so it was wise to ask before you swung an axe.
      ~hamadryad | English | nymph of one tree
  δένδρον = dendron | Ancient Greek | tree
    ~rhododendron | English | rose-tree | “Rose-tree”. To the Greeks it was the oleander. Both are poisonous, and honey from rhododendron flowers once knocked out a whole Greek army on its way home.
    ~philodendron | English | tree-lover | A “tree-lover”: in the wild it climbs up trunks and hugs them. The one on your bookcase is making do.
    ~dendrite | English | tree-like | Every one of your brain cells has a small tree on it, and that’s where it listens to the others. So you’re thinking about trees with trees.
    ~dendrochronology | English | tree-time | Telling the date from tree rings. They now run back without a gap for more than twelve thousand years, and carbon dating is set by them.
  *druwits | Gaulish | oak-knower
    ~druid | English | oak-knower
  *daru | Proto-Celtic | oak
    doire | Irish | oak grove
      ~Derry = Londonderry | English | oak grove | “Oak grove”, Irish doire. Saint Columba is said to have built his church so as not to cut down a single one of them. An argument about the name goes on, over a tree.
  dū́rus = durus | Latin | hard
    ~duress | English | hardness
    ~endure = enduring, durable, duration | English | to harden | Perhaps “as hard as wood”. It’s a good guess, and dictionaries print it, but with a question mark.
  dā́ru = daru | Sanskrit | wood
    devadāru = devadaru | Sanskrit | wood of the gods
      ~deodar | English | wood of the gods | The great cedar of the Himalayas, “timber of the gods”. The first half is the deva, god, of deity and divine.
+ trēowe | English | trustworthy, truth, truly, truism
+ dū́rus | English | during, obdurate, indurate, duramen, dour, perdurable
! drupe = dendrology | Nearly: a drupe was an over-ripe olive in Greek.
! real = fact, right, correct, honest, false, actual | That’s what it means now. It used to be about people: steady, and hard to push over.
! faith = faithful, loyal, belief, believe | The meaning is spot on, but it’s Latin fides. Look for something with roots and branches.
! wood = forest, branch, leaf, bark, timber, plant | You’re among them already! What do you call one of them?
! through = threw | Only the sound. That’s a word for crossing over.

# punch
? Not the kind that hurts: the kind you ladle. Spirit, lemon, sugar, water and tea. Count them.
*pénkʷe | PIE | five
  pañca = pancha | Sanskrit | five
    pā̃c = paanch, पाँच | Hindi | five
      ~punch | English | five things | Probably Hindi for “five”: spirit, sugar, lemon, water and tea or spice. Sailors of the East India Company brought it home. The kind that hurts is from a different word.
  panj = پنج | Persian | five
    panjāb = panjab | Persian | five waters
      ~Punjab = Punjabi | English | five waters | “Five waters”: the Jhelum, Chenab, Ravi, Beas and Sutlej, all on their way to the Indus. The same five is in your glass at the party.
  *fimf | Proto-Germanic | five
    fīf | Old English | five
      five = fifth | English | a number
      fifteen | English | a number
      fifty | English | a number
    ~fin | English | a five-dollar bill | Old slang for a five-dollar bill, from Yiddish finef, “five”. On a shark it’s another word.
  *fingraz | Proto-Germanic | finger
    finger | Old English | finger
      finger | English | one of five | Very likely “one of five”. Whoever named it was counting the thumb, which is against the rules in some families.
  *funhstiz | Proto-Germanic | fist
    fȳst | Old English | fist
      fist | English | five together? | Perhaps “five together”: what your fingers do when you’re cross. Not every scholar agrees.
    vuist | Middle Dutch | fist
      ~foist | English | to palm | Dutch vuisten, “to hold in your fist”. It was cheating at dice: you hid one in your hand, and slipped it in when nobody looked. You can still foist things on people.
  quīnque | Latin | five
    quīntus | Latin | fifth
      ~quintet | English | group of five
      ~quintuple = quintuplet | English | fivefold
      quīnta essentia | Medieval Latin | fifth element
        ~quintessence = quintessential | English | fifth element | Earth, air, fire, water, and a fifth for the stars, too fine for this world. Alchemists tried to distill it. They mostly got brandy.
    quīncunx | Latin | five twelfths
      ~quincunx | English | the five on a die | The pattern of the five on a die. Sir Thomas Browne wrote a whole book about it in 1658, and saw it in orchards, in pinecones and in Heaven.
    ~keno | English | five winners | French quine, five winning numbers in a row. It crossed the Atlantic to New Orleans, put on some lights and moved to Las Vegas.
    ~cinquefoil | English | five leaves
    ~quinceañera | English | fifteen-year-old
  πέντε = pente | Ancient Greek | five
    ~pentagon = pentagram | English | five corners
    ~pentathlon | English | five contests
    ~pentameter | English | five beats
    ~Pentecost = Pentecostal | English | fiftieth | “Fiftieth”: fifty days after Passover, or after Easter, counting both ends. In England the same Sunday is Whitsun.
+ *fimf | English | fiver, fivefold, fifteenth
+ finger | English | fingernail, fingerprint
+ πέντε | English | Pentateuch, pentatonic, pentacle, pentatonix
! punchline = puncture, point, pungent, puncheon, punctual, pinch | That’s the one that leaves a bruise or a hole, from Latin for “to prick”. Put the kettle on and count again.
! drink = bowl, rum, party, lemon, sugar, brandy, cocktail | All very good things, and each of them is only one of the ingredients. How many were there?
! Punchinello = puppet, Judy | Mr. Punch is an Italian, Pulcinella, perhaps a “little chick” for his nose. He’d enjoy a glass.

# restaurant
? In Paris, around 1765, it was a bowl of soup that put you back on your feet. The root is what your feet are for.
*steh₂- | PIE | to stand
  *standaną | Proto-Germanic | to stand
    standan | Old English | to stand
      stand = standing, standard | English | to be on your feet
      understand = understanding | English | to stand among | Nobody’s under anything. The under- is probably “among”, as in German unter: to stand in the middle of it, where you can see.
  stede | Old English | place
    stead = homestead, steady, instead, steadfast, bedstead | English | a standing place | A place where something stands. It’s gone from use, except in instead, “in its place”, and in hundreds of names: Hampstead is simply “homestead”.
  *stōlaz | Proto-Germanic | seat
    stōl | Old English | throne
      stool | English | what stands | It was a throne. Then the Normans brought the chair, and the old word went down to three legs and the barn. The doctor’s sense comes from what some stools had a hole for.
  *stallaz | Proto-Germanic | standing place
    steall | Old English | place for cattle
      stall | English | a standing place
    ~estalon | Old French | horse kept in a stall
      ~stallion | English | stall horse | The one who stands in the stall. He’s too valuable to be sent out to plow, and has other work to do.
  *stōdō | Proto-Germanic | herd of horses
    stōd | Old English | herd of horses
      stud | English | horses standing together
    stēda | Old English | stallion
      steed | English | horse from the stud | A stallion from the stud. It was an ordinary farmer’s word that poets got hold of, and since then no one has ridden one without a cloak.
  stāre = sto, status | Latin | to stand
    status | Latin | a standing, a condition
      ~status | English | standing
      ~state = statement | English | standing
      ~estate | English | standing | How you stand: your condition, then your property. France had three of them, clergy, nobles and everybody else. The fourth is the press, and it’s still standing.
    statua | Latin | statue
      ~statue | English | what stands
    statuere | Latin | to set up
      ~statute | English | what is set up
      ~institute = institution | English | to set up
      ~constitution = constitute | English | a setting up together
      ~destitute | English | left standing alone
      ~substitute | English | to stand in
      ~prostitute | English | set out in front | Latin for “to set out in front”, as you would goods on a counter. It was said of anything put up for sale, talent included.
    statiō | Latin | a standing still
      ~station = stationary, stationery | English | a standing still | Where trains stand still. Medieval booksellers had one too, a fixed shop outside the university, when other sellers walked the streets. So they were stationers, and sold stationery.
    stabilis | Latin | able to stand
      ~stable = stability, stabilize, establish | English | able to stand
    restaurāre | Latin | to make stand again
      restaurer | French | to restore
        ~restaurant = restaurateur | English | that puts you back on your feet | A thing that “restores”: a rich broth, sold in Paris to people who felt weak. The shops that served it took its name, and before long there was something to go with the soup.
      ~restore = restoration | English | to make stand again
    īnstaurāre | Latin | to set up
      ~store = storage | English | to set up | Stores were supplies, things set up ready for a ship or a siege. It only became a shop in America, where you had to keep plenty of everything under one roof.
    cōnstāre | Latin | to stand together
      ~cost = costly | English | to stand at | What it “stands at”. A price is one when it has stopped moving about. The Latin is the same verb that gave us constant, which prices aren’t.
      ~constant | English | standing firm
    restāre | Latin | to stay behind
      ~rest = restive | English | what is left standing | The rest of the soup, not the rest you need after it. That one is old English, and means peace. This is Latin for what stays standing when the others have gone.
    obstāre | Latin | to stand in the way
      ~obstacle | English | what stands in the way
      obstetrīx | Latin | midwife
        ~obstetrician = obstetric, obstetrics | English | one who stands before | A midwife: in Latin “she who stands in front”, ready to catch. It’s the same picture as an obstacle, and she’s the only one that everybody is glad to meet.
    superstitiō | Latin | a standing over
      ~superstition = superstitious | English | a standing over | “A standing over” something, in fear or amazement. That’s the best guess. The Romans weren’t sure about it either, and it seems to be bad luck to ask.
    sōlstitium | Latin | the sun standing still
      ~solstice | English | the sun standing still | “Sun-standstill.” Twice a year it stops climbing, or sinking, and rises for a few days at the same spot on the horizon. Then it turns round.
    *stantia | Vulgar Latin | a standing, a stop
      stanza | Italian | room, verse
        ~stanza | English | room | Italian for a room. A poem is a house, then, and you stop for a moment in each of them before going through to the next.
    estage | Old French | floor of a house
      ~stage | English | a standing place | A floor to stand on. A stagecoach went by stages, from one stopping place to the next, changing horses at each. Actors just got stuck on one.
    ~stay | English | to keep standing
    ~distance = distant | English | a standing apart
    ~instant = instance | English | standing upon you
    ~circumstance | English | what stands around
    ~substance = substantial | English | what stands beneath
    ~contrast | English | to stand against
    ~arrest | English | to make stand still
    sistere | Latin | to make stand
      ~exist = existence | English | to stand out
      ~resist = resistance | English | to stand back
      ~assist = assistant | English | to stand by
      ~insist | English | to stand on it
      ~consist | English | to stand together
      ~armistice | English | weapons standing still
  ἵστημι = histemi | Ancient Greek | to set up, to stand
    στάσις = stasis | Ancient Greek | a standing
      ~stasis = static | English | a standing still
      ἔκστασις = ekstasis | Ancient Greek | a standing outside
        ~ecstasy = ecstatic | English | standing outside yourself | “A standing outside”: you’re beside yourself, with joy or with terror. The Greeks used it for madness as well. So it’s the near opposite of having your feet on the ground.
      ~metastasis | English | change of place
    σύστημα = systema | Ancient Greek | what stands together
      ~system = systematic | English | what stands together | Things made to “stand together”. The Greeks used it for a chord, a flock and a military unit, which are all easier to keep standing than a train timetable.
    προστάτης = prostates | Ancient Greek | one who stands in front
      ~prostate | English | one who stands in front | A leader, or a guard: “one who stands in front”. It stands in front of the bladder. People keep putting an r in it, but prostrate is lying down, the very opposite.
    ἱστός = histos | Ancient Greek | loom, web
      ~histology = histamine | English | study of webs | The study of tissue. Greek looms stood upright, so a loom was a “stander”, then the cloth on it, then a spider’s web, and then, under a microscope, you.
    ἐπιστήμη = episteme | Ancient Greek | knowledge, a standing upon
      ~epistemology | English | study of knowledge
  stān = stan, ستان | Persian | place, land
    ~Afghanistan = Kazakhstan, Uzbekistan, Kurdistan, Hindustan | English | land of the Afghans | Persian -stan is a place to stand, so a land. It’s the same root as English stead, and Afghanistan and Hampstead are built to the same plan.
    ~Pakistan | English | land of the pure | Made up in Cambridge in 1933 by a student, Choudhry Rahmat Ali, from the letters of Punjab, Afghania, Kashmir, Sindh and Balochistan. It also happens to mean “land of the pure”.
+ standan | English | withstand, standstill, standpoint, outstanding, misunderstand, bystander
+ stāre | English | extant, stature, constable, stanchion, stamen, stamina
+ sistere | English | persist, desist, subsist, persistent, consistent, interstice
+ στάσις | English | apostasy, homeostasis, hypostasis, thermostat
+ ἵστημι | English | static, statistics, aerostat
! food = menu, waiter, chef, dinner, lunch, table, meal, soup, eat, kitchen, cook, dish, bistro, cafe, café, diner | Bon appétit. But the word isn’t about eating. It’s about how you felt after the soup.
! taurus = steer, Minotaur, toro, bull | Maybe! A bull may be “the sturdy one”, and some books do put him here. Others say his name came in from the Near East.
! star = stars, stare, start, Michelin | A place may have three of them. But they’re up in the sky, and the word is too.
! rust = roast, rent, aunt | A few of the same letters, and nothing on its feet.
! foot = feet, leg, legs, upright, up, rise | The right end of the body. What do you do on them?

# lunatic
? Look up on a clear night. People thought it got into your head.
*lewk- | PIE | light, bright
  *leuhtą | Proto-Germanic | light
    lēoht = leoht | Old English | light
      light | English | brightness
        gaslight | English | lamp light
          gaslighting | English | dimming the lamps | From Patrick Hamilton’s play Gas Light, 1938. A husband makes the lamps dim and tells his wife she’s imagining it. Merriam-Webster’s word of the year for 2022.
  *lauhaz | Proto-Germanic | a clearing
    lēah = leah | Old English | a clearing
      lea = ley, leigh, lee | English | a meadow | A lea is where the light gets in: a clearing in a forest. It hides in hundreds of names ending in -ley, and in everyone called Ashley, Stanley or Lee.
    lo = loo | Dutch | a grove
      ~Waterloo | English | watery clearing | “Watery clearing”. The -loo is the same word as lea: a gap in the trees where the light comes down. Then came Napoleon, then Abba.
  lūx = lucis | Latin | light
    Lūcifer | Latin | light-bringer
      ~Lucifer | English | light-bringer | The morning star, Venus, before he was anyone’s devil. Early matches were sold as Lucifers too, and for a hundred years that was simply the word for a match.
    Lūcia | Latin | Lucy
      ~Lucy = Lucia, Luke | English | light | A name for girls born at daybreak. Saint Lucy’s day, the 13th of December, used to fall around the darkest night of the year. Swedes still wear candles for it.
    lūcidus | Latin | clear
      ~lucid | English | clear
    lūcubrāre | Latin | to work by lamplight
      ~lucubrate = lucubration | English | to work by lamplight | To study by lamplight, late into the night. There’s no better word for finishing an essay at three in the morning.
    ~elucidate | English | to bring to light
    ~translucent | English | light shining through
  lūna | Latin | moon
    lūnāticus | Late Latin | moonstruck
      ~lunatic | English | moonstruck | “Moonstruck”. English law took it seriously, and spoke of lunatics with “lucid intervals”. The dark word and the clear one come from the same root.
    lūnāris | Latin | of the moon
      ~lunar | English | of the moon
  lūmen | Latin | light
    ~luminous | English | full of light
    illūmināre | Latin | to light up
      ~illuminate | English | to light up
  lūstrāre | Latin | to brighten
    ~lustre = luster | English | shine
    illūstrāre | Latin | to light up
      ~illustrate | English | to light up | A picture in a book throws light on the words. That’s all illustrate ever meant: to light up, then to make clear.
      ~illustrious | English | lit up
  λευκός = leukos | Ancient Greek | white, bright
    ~leukemia = leukaemia | English | white blood | “White blood”. The pathologist Rudolf Virchow named it in the 1840s, when the blood of his patients under the microscope was crowded with white cells.
    ~leukocyte | English | white cell
  λύγξ = lynx | Ancient Greek | lynx
    ~lynx | English | the bright-eyed cat | Named, it seems, for its shining eyes. Galileo belonged to a club of scientists called the Lynxes, because they meant to see what others couldn’t.
+ lūmen | English | luminary, bioluminescence, limn
+ lūx | English | pellucid, noctilucent, luciferase, lux, lucent, relucent
+ lēoht | English | enlighten, lightning, lantern-light
+ λευκός | English | melaleuca
+ lunatic | English | loony, looney
! lamp = lantern, lampoon | It has every right to be here, but Greek lampas comes from another root that also meant “to shine”.
! luxury = luxurious, deluxe, luxe | Dazzling, but no. That’s Latin luxus, “excess”, which only looks like the word you’re thinking of.
! moon = month | The right object but a different word. Moon belongs with month and measure: it was the sky’s clock.
! mad = crazy, insane, madness, asylum, maniac, wolf, werewolf | That’s the diagnosis. What did they say was the cause?
! lunch = lump, lunge | Full, perhaps, but only of food.
! star = night, sky, sun, bright, shine, tide | Wonderfully close, in the sky. Latin had one word for all this brightness.

# chess
? The whole game is named after one piece. He hardly moves, he’s always in trouble, and in Persia people shouted his title.
*tḱeh₁- | PIE | to rule, to gain
  xšāyaθiya | Old Persian | king
    šāh = shah, شاه | Persian | king
      ~shah | English | king
      šāh māt = shah mat, شاه مات | Persian | the king is helpless
        ~checkmate | English | the king is helpless | Persian shah mat, “the king is helpless”. Not dead, as it’s often put: he’s at a loss, and he’s never actually taken. Persians were the first to warn him before the blow.
      eschec | Old French | check! at chess
        ~check | English | king! | “King!”, shouted at a board in Persia. From a threat it became a stop, and from a stop a test, a tick, a restaurant bill and a pattern of squares. All that from one shah.
          ~cheque | English | a check | A check, as in a thing for stopping forgers. The British dressed it up like the Exchequer, with a q. Americans saw no reason to.
        ~chess | English | kings | The plural: eschecs, “kings”. So the whole game is named after the one piece that can hardly move.
        eschequier | Old French | chessboard
          ~exchequer | English | chessboard | A chessboard. The king’s treasurers counted on a table with a checkered cloth, moving counters from square to square. Britain’s finances are still run from it.
          ~checkers = checkered, chequered, checkerboard | English | like a chessboard
      ~padishah | English | master king | “Master king”: what the sultan of Turkey, the emperor in Delhi and the shah himself all called themselves. There were three of them at once.
        ~pasha | English | a great man | Perhaps padishah, shortened. A Turkish title that always comes after the name, with a cushion under it.
  xšaçapāvan | Old Persian | guardian of the kingdom
    ~satrap | English | guardian of the kingdom | “Guardian of the kingdom”: a Persian governor. He had a palace, a court, taxes to collect and a royal spy to watch him do it.
  kṣatrá = kshatra | Sanskrit | rule
    ~Kshatriya | English | of the ruling class | The caste of warriors and rulers in India. Kshatra, “rule”, is a cousin of the Persian word for a king. The Buddha was born one, and walked out.
+ eschec | English | checkpoint, checkbox, checklist, checkup, unchecked, checkbook, checkout
! rook = pawn, knight, bishop, queen, castle, gambit | On the board, but not on this tree. Think about the one who’s in trouble.
! king = kings, monarch, royal | That’s who. Now try saying it in Persian.
! matador = mat, mattress | A tempting one: Spanish matar, “to kill”, has been traced to the end of the game. It’s more likely from Latin.
! chest = cheese, chessman | A box, or lunch. He’s in neither.
! game = board, play, piece, move, player, clock, strategy, rules | Everything is on the table except the word you want. What do you say when he’s in danger?
! Sheikh = sheik, shake | An Arabic word for an old man. The one on the board is Persian.

# zodiac
? A ring of small creatures. The root is something that they have and stones don’t.
*gʷeyh₃- | PIE | to live
  *kwikwaz | Proto-Germanic | alive
    cwic | Old English | alive
      quick | English | alive | It meant “alive”. The quick and the dead are the living and the dead, and biting your nails to the quick is down to the living part. Being fast is just very obvious life.
      quicksilver | English | living silver | “Living silver”: mercury, the metal that runs away from you. Latin called it argentum vivum, and English translated it exactly.
  vīvus | Latin | alive
    vīvidus | Latin | lively
      ~vivid | English | lively
    vīpera | Latin | live-bearer
      ~viper | English | live-bearer | Probably vivi-pera, “bearing live young”. Most snakes lay eggs. Vipers don’t, and somebody with strong nerves looked closely enough to notice.
  vīvere | Latin | to live
    ~revive | English | to live again
    ~survive | English | to live beyond
    ~convivial | English | living it up together
    vīctuālia | Late Latin | provisions
      ~victuals = vittles | English | what you live on | Say “vittles”. The spelling got a c in the Renaissance, from scholars showing off the Latin. The pronunciation refused to budge.
  vīta | Latin | life
    vītālis | Latin | of life
      ~vital | English | of life
    ~vitamin | English | life-amine | A “vital amine”, coined by Casimir Funk in 1912. It soon turned out that most of them aren’t amines at all, so people dropped the final e and hoped nobody would notice.
    aqua vītae | Medieval Latin | water of life
      ~aquavit = akvavit | English | water of life
  βίος = bios | Ancient Greek | life
    ~biology | English | study of life
    ~biography | English | life-writing
    ἀμφίβιος = amphibios | Ancient Greek | living both ways
      ~amphibian | English | living both ways | “Both lives”: one in the water, one on land. A frog isn’t being indecisive. It has two careers.
    συμβίωσις = symbiosis | Ancient Greek | living together
      ~symbiosis | English | living together
    ~microbe | English | small life
    ~antibiotic | English | against life
  ζωή = zoe | Ancient Greek | life
    ~Zoe = Zoë | English | life
    ~azote | French | no life
      ~azotic | English | lifeless | Lavoisier’s name for nitrogen was azote, “no life”, because mice died in it. It’s still the French word, for a gas that every living thing is built from.
  ζῷον = zoon | Ancient Greek | living thing, animal
    ζῳδιακός = zodiakos | Ancient Greek | of little animals
      zōdiacus | Latin | circle of little animals
        ~zodiaque | Old French | circle of little animals
          ~zodiac | English | circle of little animals | Zodiakos kyklos, the “circle of little animals”: ram, bull, crab, lion, scorpion, goat, fish. Libra, the scales, is the only one that isn’t alive.
    ~zoo | English | animal garden | Short for zoological garden. Londoners clipped it in the 1840s, and a music-hall hit, “Walking in the Zoo”, made it stick. Purists were appalled.
    ~zoology | English | study of animals
    ~protozoa = protozoan | English | first animals
    ~Mesozoic = Cenozoic, Paleozoic | English | middle life
  ὑγιής = hygies | Ancient Greek | living well
    Ὑγίεια = hygieia, hygeia | Ancient Greek | goddess of health
      ~hygiene | English | living well | Hygieia was the goddess of health, daughter of the doctor-god Asclepius. Her name seems to mean “living well”, or perhaps “living long”. She’s the one feeding the snake.
  *biwos | Proto-Celtic | alive
    beatha | Irish | life
      uisce beatha | Irish | water of life
        ~usquebaugh = whiskey, whisky | English | water of life | The full name of whiskey, “water of life”. The beatha half is a cousin of bio- and vital, so a biologist drinking one is on familiar ground.
+ vīta | English | vitality, vitae, viable
+ vīvere | English | viva, vivacious, vivisection, viviparous, viand, revival, survivor
+ βίος | English | biosphere, aerobic, biopsy, macrobiotic, probiotic, amphibious
+ ζωή | English | Zoey
/ bio- | βίος | bios, biolog*, biograph*, biome, bionic*, biopsy, biosphere
/ zoo- | ζῷον | zoo, zoos, zoon, zoolog*
! life = live, alive, Leben, living | Not related, oddly. English life is cousin to leave: what remains, what stays behind.
! animal = animals | What most of the signs are! But an animal is a “breathing thing”, from Latin anima. A different way to be alive.

# corner
? Feel it: it’s where a thing comes to a point. A bull has two, a snail seems to, and one animal in the stories has only one.
*ḱerh₂- | PIE | horn, head
  *hurną | Proto-Germanic | horn
    horn | Old English | horn
      horn | English | what a bull has | The plain one, and still the thing itself. They were blown before brass was, which is why a car has one.
  *herutaz | Proto-Germanic | horned one
    heorot | Old English | stag
      hart | English | horned one | An old word for a stag: “the horned one”. Hertford and Hartlepool are named after them, and so is Heorot, the great hall in Beowulf with antlers on the roof.
  hreinn | Old Norse | horned one
    ~reindeer | English | horned animal | Nothing to do with reins, whatever Santa’s doing. Old Norse hreinn was probably “the horned one”, and deer just meant “animal”.
  *hurznutō | Proto-Germanic | hornet
    hyrnet | Old English | hornet
      hornet | English | the horned one | It’s “the horned one” too, for its feelers.
  cornū = cornus | Latin | horn
    ūnicornis | Latin | one-horned
      ~unicorne | Old French | one-horned beast
        ~unicorn | English | one-horn | One horn. The Greeks filed it under natural history, not myth: travelers swore it lived in India. They had probably heard about a rhinoceros from someone who had heard about a rhinoceros.
    cornū cōpiae | Latin | horn of plenty
      ~cornucopia | English | horn of plenty | The baby Zeus was raised by a goat, Amalthea, and snapped off one of her horns. To make up for it he had it pour out food for ever. Copia is plenty, as in copious.
    Capricornus | Latin | goat-horn
      ~Capricorn | English | goat-horn
    ~cornet | English | little horn
    ~corner | English | horn, point | A corner is where a thing comes to a horn. The Romans used cornu for the tip of almost anything: a moon, a bay, an army.
    ~corn = corns | English | a hard lump on the toe | The kind on your toe: a bit of horn. Popcorn and cornflakes come from a completely different corn, which meant “grain”.
    ~cornea | English | horny layer | Doctors called the front of your eye the “horny” layer, tela cornea. Try not to think about it while putting in contact lenses.
  cervus | Latin | deer
  cerebrum | Latin | brain
    ~cerebral = cerebellum | English | of the brain
  cervīx | Latin | neck
    ~cervix = cervical | English | neck
  κέρας = keras | Ancient Greek | horn
    ῥινόκερως = rhinokeros | Ancient Greek | nose-horn
      ~rhinoceros = rhino | English | nose-horn | “Nose-horn”, with the rhino- of rhinoplasty. When one arrived in Lisbon in 1515, Dürer drew it from a letter, in armor plate. His version was the standard picture for two centuries.
    ~triceratops | English | three-horned face
    ~keratin | English | horn-stuff
    κεράτιον = keration | Ancient Greek | little horn, carob seed
      ~qīrāṭ = qirat, قيراط | Arabic | a tiny weight
        ~carat = karat | English | little horn | The pod of a carob tree looks like a “little horn”, and its seeds were used as tiny weights. Through Arabic they became carats. A diamond is still measured in beans.
  κάρα = kara | Ancient Greek | head
    ~cara | Late Latin | face
      chiere | Old French | face
        ~cheer = cheerful | English | face | Your face. “Be of good cheer” meant “put on a good face”. Then just the good part was left, and then people started shouting it at football games.
  κρανίον = kranion | Ancient Greek | skull
    ~cranium = cranial | English | skull
    ἡμικρανία = hemikrania | Ancient Greek | half-skull
      hēmicrānia | Late Latin | half-skull
        ~migraine | English | half-skull | Hemi-crania: a pain in half your skull. French rubbed the he- off the front and the a off the end. English had it earlier as megrim.
  *kornu | Proto-Celtic | horn
    ~Cornwall = Cornish | English | horn of Britain | The horn sticking out of the bottom of Britain. The -wall is the same word as Wales: “foreigners”, which was rude of the English, who had just arrived.
! carrot | Maybe! It has the right shape, and Greek karoton has been put on this tree. But it may belong with caraway instead.
! ginger | A famous trap. The Sanskrit looks as if it describes the shape of the root, and people believed it. But the word came from southern India, and the shape was read into it later.
! popcorn = maize, cornflakes, kernel, grain | That’s the kind you eat, and it meant “grain”. The kind on your toe is worth a thought.
! crown = corona, coronation | That curves, and what you’re looking for sticks out. Latin corona came from Greek, and from a different root.
! coroner = corona | He’s an officer of the Crown. That’s a curve, and this is a point.
! angle = edge, square, street, box, room | The right place to stand. Now, what would a goat call it?
! coin = quoin, coign | Nice try! A quoin is a corner, and coin is the same word. But it’s Latin cuneus, a wedge.

# fairy
? They’re here because of something that was said, long ago, over your cradle.
*bʰeh₂- | PIE | to speak
  φωνή = phone | Ancient Greek | voice
    ~telephone | English | far voice | Older than Bell. In the 1830s a telephone could be a foghorn, or a way of sending messages with musical notes. “Far voice” was a name waiting for the right machine.
      phone | English | voice | The end of a word that once meant “far voice”. It’s about the only thing people don’t do with one any more.
        smartphone | English | stinging voice | Take both halves back far enough and you’re holding a “stinging voice”. Which, depending on who’s calling, is about right.
    ~symphony | English | voices together
    ~cacophony | English | bad sound
    ~phonetic = phonics | English | of the voice
    ~megaphone | English | big voice
    ~saxophone | English | Sax’s voice
  φήμη = pheme | Ancient Greek | talk
    ~euphemism | English | good talk
    βλασφημία = blasphemia | Ancient Greek | evil talk
      ~blasphemy | English | evil talk
      blasmer | Old French | to speak ill of
        ~blame | English | to speak ill of | It’s blasphemy, worn down by a thousand years in French mouths. Somewhere along the way the target changed from God to your brother.
  προφήτης = prophetes | Ancient Greek | one who speaks for
    ~prophet | English | one who speaks for
  fārī = fari | Latin | to speak
    fāma | Latin | talk
      ~fame | English | talk | Being talked about, for good or bad. Virgil made her a monster with an eye, a tongue and an ear for every feather. He’d never seen the internet.
      ~infamous | English | badly talked about
      ~defame | English | to talk down
    fātum | Latin | what has been spoken
      ~fate | English | what has been spoken | “What has been spoken”, by the gods. It’s a sentence, in both senses of the word.
      fae | Old French | enchantress
        ~fairy = fay, faerie | English | land of enchantment | The Fates, Latin fata, shrank into Old French fae, a lady with magic. Fairy was first the name of her country. Only later did people think it was one of the locals.
    īnfāns | Latin | not speaking
      ~infant | English | not speaking
      infante | Italian | youth
        ~infantry | English | foot soldiers | Foot soldiers, the lads too young and green to ride. Word for word it’s “the ones who don’t speak”, which any sergeant would approve of.
    fābula | Latin | tale
      ~fable | English | tale
      ~fabulous | English | told in tales
    ~affable | English | easy to speak to
    ~ineffable | English | unspeakable
    ~preface | English | a speaking before
    ~nefarious | English | against divine word
    profitērī | Latin | to declare in public
      ~profess = professor | English | to declare in public | To profess was to say it aloud in front of everybody, the way monks took their vows. A professor is someone who has announced it.
    cōnfitērī | Latin | to admit
      ~confess | English | to admit
  *bannaną | Proto-Germanic | to proclaim
    bannan | Old English | to summon
      ban | English | to proclaim | It only meant “to proclaim”. Wedding banns still do. But so many proclamations began with “nobody may” that the word took sides.
    *ban | Frankish | a lord’s command
      ~banal | English | under a lord’s command | The banal mill and the banal oven were the lord’s, and everyone on his land had to use them. What everybody shares is ordinary, and what’s ordinary is, well, banal.
      ~abandon | English | to put in someone’s power
      ~bandit | English | one proclaimed an outlaw | Italian bandito, a man whose name had been read out in the square: outlawed. Before he robbed anybody, he was simply announced.
      ~contraband | English | against the command
  bón | Old Norse | prayer
    ~boon | English | prayer | A boon was what you asked for, a prayer. By and by it became what you got.
+ φωνή | English | microphone, xylophone, homophone, polyphony, headphone, phoneme, antiphon, anthem
+ fārī | English | infancy, fateful, fatal, confession, profession, fabulist, famous
! profane = fanatic | Latin fanum, “temple”, has another root. Profane is “outside the temple door”.
! fair = fairness, fairly | The one who’s “fairest of them all” has an English word of her own. The ones with wings flew in from France.
! ferry = ferries | One letter out. That’s a word for traveling.
! magic = wand, wings, elf, witch, pixie, spell, sprite | Right part of the woods. But think of speech, not of spells.

# quarantine
? How many days did a ship have to wait outside Venice? Start from a smaller number.
*kʷetwóres | PIE | four
  *fedwōr | Proto-Germanic | four
    fēower | Old English | four
      four = fourth | English | a number
      fourteen | English | a number
        fortnight | English | fourteen nights | “Fourteen nights.” The old Germanic peoples counted nights, not days. Tacitus noticed it, and Americans have never quite got used to it.
      forty | English | a number
      fēorþing = feorthing | Old English | a fourth part
        farthing | English | a fourth part | A quarter of a penny. People once made them by cutting pennies up. The last was struck in 1956, with a wren on it: the smallest coin, the smallest bird.
    vierdekijn | Middle Dutch | a small fourth
      ~firkin | English | a small fourth | A quarter of a barrel, in Dutch. It’s nine gallons of ale, or 56 pounds of butter, because nothing about these measures was going to be easy.
  quattuor | Latin | four
    quadrāgintā | Latin | forty
      quarantina | Italian | forty or so
        ~quarantine | English | forty days | “Forty days”. In the 1370s Ragusa made ships wait thirty days for fear of plague. Later it was forty, perhaps because that’s how long everything takes in the Bible.
    quārtus | Latin | fourth
      ~quart | English | a fourth
      ~quarter = quarters, headquarters | English | a fourth
      ~quartet | English | a group of four
    quadrum | Latin | a square
      ~square | English | four sides
      ~squad = squadron | English | a square of soldiers | Italian squadra, “a square”: soldiers drawn up four-sided, with the pikes pointing out. Then any small group that gets things done, or takes pictures of itself.
      ~cadre | English | a frame | A picture frame, square, in French. Then the frame of a regiment: the officers who are left when everyone else has gone home.
      ~quarry | English | where stones are squared | “The place where stones are squared.” The quarry that a hunter chases is another word. It was what the dogs were given to eat, on a hide.
      ~quadrant | English | a fourth part
    quaternī | Latin | four each
      ~quire | English | four sheets | Four sheets of parchment, folded. It’s an old word for a little book, and the French have made it cahier, the notebook every pupil carries.
      ~carillon | English | a set of four bells | Perhaps “a set of four” bells. They kept adding more, and some towers now have over seventy.
    ~quatrain | English | four lines
  τέτταρες = tettares | Ancient Greek | four
    ~Tetris | English | fours | Every piece is made of four squares. Alexey Pajitnov, Moscow, 1984, put the Greek for that number together with his favorite sport, tennis.
    ~tetrahedron | English | four faces
    τράπεζα = trapeza | Ancient Greek | four-foot, table
      ~trapeze | English | little table | A little “four-foot”, a table. Its shape gave geometry the trapezium, and the circus swing with its ropes makes that shape in the air. In Greece today a trapeza is a bank.
      ~trapezoid | English | table-shaped
    ~tessellate | English | to set with small squares | The little cubes of a mosaic are tesserae, from the Greek for four: four corners each.
  catúr = chatur | Sanskrit | four
    ~chaturanga | English | four limbs | “Four limbs”: an army of foot, horse, elephants and chariots. That was the name of the Indian game that became chess. It’s also the hard bit of a yoga class.
    chārpāī | Hindi | four feet
      ~charpoy | English | four feet | A bed with a string mattress, carried into the yard when it’s too hot indoors. “Four feet”, as plain as that.
/ quadr- | quattuor | quadrant*, quadrangle*, quadrille*, quadrat*, quadroph*
/ tetra- | τέτταρες | tetrahedr*, tetragon*
+ quadrum | English | squarish, quarrel
+ quattuor | English | quarto, quadruple, quadruplet
! plague = virus, isolation, lockdown, mask, disease | That’s what it was for. But the word itself only counts.
! cage = jail, prison | It feels like it. But all the word does is count days.
! quaint = queen, quiet, quit | Beware of q. There aren’t many of them, and they’re mostly not related.

# nest
? Somebody comes in to land, and then what? The root is for taking the weight off your feet.
*sed- | PIE | to sit
  *nizdós | PIE | a place to sit down
    nest | Old English | nest
      nest | English | a place to sit down | Ni-, down, and the root of sit: a “sit-down”. It’s one of the oldest words on any tree here, and birds haven’t changed the design.
        nestle | English | to make a nest | What you do in a blanket with a book. In Old English it was only for birds. Nestlé the chocolate maker had a name that means “little nest”, and put one on the label.
    nīdus | Latin | nest
      nicher | French | to nest
        ~niche | English | a nest? | A hollow in a wall for a statue, probably from French nicher, “to nest”. Whoever says they’ve found their niche has found, roughly, somewhere to sit on their eggs.
  *sitjaną | Proto-Germanic | to sit
    sittan | Old English | to sit
      sit = sitting, sat | English | to take a chair
  *satjaną | Proto-Germanic | to make sit
    settan | Old English | to put
      set = setting, setter, upset | English | to make sit | To set is to make something sit, as to lay is to make it lie. It has more meanings than any other word in some dictionaries: the sun does it, and jelly, and bones.
      beset | English | to sit all round
    setzen | German | to put
      ersetzen | German | to put in its place
        ~ersatz | English | put in its place | German for “replacement”. Ersatz coffee was made from acorns and chicory in two world wars, and the word has never got the taste out of its mouth.
  *sadulaz | Proto-Germanic | saddle
    sadol | Old English | saddle
      saddle | English | a seat on a horse | A thing to sit on, as plain as that. Nobody asked the horse. Nobody asked the lamb either, whose saddle is for eating.
  *setlaz | Proto-Germanic | seat
    setl | Old English | seat
      settle = settler, settlement | English | to find a seat | It was a seat first, and an English pub may still have one: a long wooden settle by the fire. Settlers, dust and arguments all do the same thing in the end. They sit down.
  *sōtą | Proto-Germanic | what settles
    sōt | Old English | soot
      soot = sooty | English | what settles | What sits. It goes up the chimney, thinks better of it, and comes to sit on everything you own.
  sæti | Old Norse | seat
    ~seat | English | a thing to sit on
  sedēre = sedeo | Latin | to sit
    ~sedentary | English | sitting
    ~sediment | English | what settles
    ~session | English | a sitting
    seoir | Old French | to sit
      séance | French | a sitting
        ~séance = seance | English | a sitting | Just “a sitting”. In French you can have one at the dentist’s. English kept it for the kind with the curtains drawn, when somebody’s late uncle knocks on the table.
    obsidēre | Latin | to sit before, to besiege
      ~obsess = obsession, obsessive, obsessed | English | to besiege | “To sit in front of” a town, with an army. Evil spirits did it to people next. Now a song can do it, and it doesn’t even need a ladder.
    assidēre | Latin | to sit beside
      ~assess = assessment, assessor | English | to sit beside | An assessor sat beside the judge and worked out how much you had to pay. He isn’t as close to you now, but he still knows what your house is worth.
      ~assiduous | English | always sitting at it
      assise | Old French | a sitting, a rule
        ~size = assize | English | a ruling | From a court’s “sitting”, the assize, which laid down how much a loaf had to weigh. From the rule to the measure, and from the measure to the label in your collar.
    praesidēre | Latin | to sit in front
      ~president = preside, presidency | English | one who sits in front | The one who “sits in front”. Americans picked the word in 1787 for being modest. Some wanted “His Highness”, and John Adams fretted that a cricket club had presidents.
    residēre | Latin | to sit back, to stay
      ~reside = resident, residence | English | to stay sitting
      ~residue | English | what stays behind
    dissidēre | Latin | to sit apart
      ~dissident | English | one who sits apart
    subsidium | Latin | troops in reserve
      ~subsidy = subsidize, subsidiary | English | troops in reserve | In Rome, the soldiers who “sat behind” and waited until they were needed. Then it was help of any kind, and then help with a government stamp on it.
    supersedēre | Latin | to sit above
      ~supersede | English | to sit above | Everybody wants a c in it, because of precede and concede. But those are about going, and this is about sitting: super-sedere, to sit on top. It’s the only English word in -sede.
    īnsidiae | Latin | an ambush
      ~insidious | English | lying in wait | From Latin insidiae, an ambush: men “sitting in” the bushes. An insidious disease does the same, and is just as patient.
    sēdāre | Latin | to settle
      ~sedate = sedative, sedation | English | settled
    sēdēs | Latin | seat
      ~see | English | a bishop’s seat | Only the holy one. The Holy See is the Pope’s “holy seat”. It has nothing to do with looking, though visitors do little else.
    *sedicum | Vulgar Latin | seat
      ~siege = besiege | English | seat | A chair! There was a Siege Perilous at King Arthur’s table, which killed whoever wasn’t good enough for it. An army before a city just sits there too, for as long as it takes.
  ἕδρα = hedra | Ancient Greek | seat
    καθέδρα = kathedra | Ancient Greek | chair
      cathedra | Latin | chair
        ~cathedral | English | church with a chair | It isn’t the size that counts. It’s the furniture: a church is a cathedral if the bishop’s chair, his cathedra, is in it.
        chaiere | Old French | chair
          ~chair = chairman | English | a thing to sit on | Greek kathedra, sat on by French speakers for a thousand years until it gave way in the middle. Around 1500 some Parisians began to say their r as a z, so a long one is a chaise.
            ~chaise = chaise longue | English | chair
    συνέδριον = synedrion | Ancient Greek | a sitting together
      ~Sanhedrin | English | a sitting together | The high court of ancient Jerusalem sounds as Hebrew as can be, and it’s Greek: syn-hedrion, “a sitting together”. It sat in a half circle, so that they could all see each other.
    ~polyhedron = tetrahedron, octahedron, dodecahedron | English | many-seat | A solid with “many seats”: any side it can sit on. That’s what a die is for.
  eistedd | Welsh | to sit
    ~eisteddfod | English | a sitting | Welsh for “a sitting”: a festival of poems and songs. The prize for the best poem is a chair, made specially every year, and the winner has to sit in it.
  *sīdos | Proto-Celtic | seat, mound
    síd | Old Irish | fairy mound
      ~banshee | English | woman of the mounds | Irish bean sidhe, “woman of the mounds”, where the fairies live. The mound is probably their “seat”. She wails when somebody in the house is about to die.
  upaniṣad = upanishad, उपनिषद् | Sanskrit | a sitting down near
    ~Upanishad = Upanishads | English | a sitting down near | “A sitting down near”: pupils at their teacher’s feet, hearing what isn’t said out loud to everyone. The middle of it, ni-shad, is the same two pieces as in nest.
+ sittan | English | sitter, babysitter, sit-in
+ settan | English | reset, setback, offset, outset, sunset, mindset
+ sedēre | English | dissidence, preside, possess
! bird = egg, eggs, birds, hatch, branch, twig, twigs, tree, wasp, eagle, cuckoo | They’re all at home. But what do they do there?
! site = situation, situated, situate, sitar | Latin situs, “left lying there”. Close, but that’s another root. And a sitar is Persian for “three strings”.
! nexus = next, net, knit, neat | A different family. Those tie things together.
! city = citizen, civil, stand, squat, perch | Keep it simple. What does a hen do on her eggs?

# demon
? He had nothing to do with evil. He cut up the cake and decided who got which piece, and your life was the cake.
*deh₂- | PIE | to divide
  δῆμος = demos | Ancient Greek | district, people
    πάνδημος = pandemos | Ancient Greek | of all the people
      ~pandemic | English | of all the people | “Of all the people.” In Greek it could be something good: there was an Aphrodite Pandemos, the love that belongs to everybody. Medicine took it up in the 1600s.
    ~democracy = democrat, democratic | English | rule by the people | Rule by the demos. That was first a slice of land, then whoever lived on it. In Athens it meant about one person in seven or eight, and no women.
    ~epidemic | English | upon the people | “Upon the people.” In Homer it’s said of somebody who is at home, among his own. It was the doctors, a few centuries later, who saw what else could come to stay.
    ~endemic | English | in the people
    ~demagogue | English | leader of the people | “Leader of the people.” It took the Athenians about one generation to make an insult of it.
    ~demographic = demography | English | describing the people
  δαίμων = daimon | Ancient Greek | one who deals out fate
    ~demon = daemon, demonic | English | one who deals out fate | A spirit who “deals out” your lot. Socrates had a helpful one. The background programs on a computer are daemons too, after an imaginary one that sorted molecules.
  *tīdiz | Proto-Germanic | a division of time
    tīd | Old English | time, hour
      tide | English | time | It meant “time”, as in Yuletide. Time and tide wait for no man is the same thing said twice. The sea got it because it comes and goes on the hour, more or less.
        tidy | English | timely | “Timely.” A tidy person was one who did things at the right moment. Putting the socks away came later.
        betide | English | to happen
  *tīmô | Proto-Germanic | time
    tīma | Old English | time
      time = timely, sometimes | English | a piece cut off | A slice: the root is “to divide”. It’s the most used noun in English, and there’s never enough of it.
  δαίω = daio | Ancient Greek | to divide
    ~geodesic = geodesy | English | earth-dividing | “Earth-dividing”: surveying. A geodesic is the shortest way over a curved world, which is why the plane to Tokyo goes past Alaska.
! devil = hell, evil, Satan, angel, spirit, ghost, exorcist, hellish | That’s who he fell in with later. Before that he was only dividing things.
! lemon = demean, demand, domain | It has most of the right letters. That’s all.
! monster = demonstrate, demonstration, monstrous | The de- comes off there: those belong with Latin “to warn”.
! divide = slice, share, part, cut, piece, divine | That’s the very idea. Now what do we slice up every day, all day long?
! damn = condemn, damage | He’d like you to think so. It’s Latin for a loss.

# shirt
? Take a long piece of cloth and a pair of scissors. The root is what the scissors do.
*(s)ker- | PIE | to cut
  carō = carnem | Latin | flesh, a cut of meat
    carnelevāre | Medieval Latin | taking away the meat
      carnevale | Italian | carnival
        ~carnival | English | taking away the meat | “Taking away the meat”: the last big party before the forty thin days of Lent. People like to explain it as carne vale, “meat, farewell!” It’s wrong, and much nicer.
    ~carnal | English | of the flesh
    ~carnage | English | heaps of flesh
    ~carnivore | English | flesh-eater
    ~incarnation = incarnate, reincarnation | English | a taking on of flesh
    ~carnation | English | flesh color | Perhaps for its flesh-pink petals. Painters called the skin in a portrait the carnation too.
    ~charnel | English | flesh house
    ~carrion | English | dead flesh
    ~crone | English | carcass | A carcass. Northern French carogne was carrion, then an old sheep, then an insult for an old woman. Few words have been so rude for so long.
  curtus | Latin | cut short
    ~curt | English | cut short
    ~curtail | English | to cut short | No tail in it. It was curtal, a horse whose tail had been docked, from French court, “short”. But everybody looked at the horse, and wrote what they saw.
  cortex | Latin | bark
    ~cortex | English | bark | Tree bark, the part you can cut off. The thinking part of your brain is named after the outside of an oak.
  *skeraną | Proto-Germanic | to cut
    scieran | Old English | to cut
      shear | English | to cut | The plain old verb, now kept mostly for sheep, hedges and bolts. Nearly everything else on this tree fell off its blades.
    scearu | Old English | a cutting
      share | English | a cut
    *skurtaz | Proto-Germanic | short
      sceort | Old English | short
        short | English | cut off | It means that somebody has been at it with a blade. Latin curtus has the same blade in it, and the same result.
      scyrte | Old English | short garment
        shirt | English | a thing cut short | A shirt and a skirt are the same word, “a thing cut short”. The English kept it for the top half. The Vikings brought it back for the bottom.
      skyrta | Old Norse | shirt
        ~skirt | English | a thing cut short
    skor | Old Norse | a notch
      ~score | English | a notch | A notch on a stick. Shepherds cut one for every twenty sheep, so a score is twenty. Tavern keepers cut them for drinks, and you had to settle the score.
    *skarpaz | Proto-Germanic | cutting
      scearp | Old English | sharp
        sharp | English | able to cut
+ carō | English | carnality, chilli-con-carne, carnitas
+ *skeraną | English | shard, sherd, shore
! cart = car, cargo, naval, navy | Some have seen a carrus navalis here, a “ship on wheels” in a Roman parade. It’s a lovely picture without much evidence.
! blouse = tie, collar, sleeve, button, dress, pants, trousers, clothes, jacket | They hang in the same closet. Think of how the thing was made.
! cut = cutting, scissors, knife, tailor, slice | Just what the root means! The word itself turned up late, and nobody knows from where.
! shirk = shirker | Nobody’s sure where that one came from. It was probably avoiding the question.

# history
? In Greek it was “finding out”. You asked somebody who had been there and watched.
*weyd- | PIE | to see, to know
  *witaną | Proto-Germanic | to know
    witan | Old English | to know
      wit = witty, unwitting | English | what you know
      witness | English | one who knows
  *wīsaz | Proto-Germanic | wise
    wīs | Old English | wise
      wise = wisdom | English | having seen much
      wizard | English | a wise man | Wise, plus the -ard of drunkard and coward: not a compliment. It started out as a mocking word for a know-all, and only later got a hat.
  *wītaną | Proto-Germanic | to look after, to blame
    ætwītan = aetwitan | Old English | to blame
      twit | English | to blame, to tease | To twit someone was to taunt them: Old English at-witan, “to look at”, so to blame. The silly person may be the same word, or may be just a good noise.
    *wītan | Old French | to show the way
      ~guide = guidance | English | to show the way | A Germanic word that took a detour through France. The Franks said witan, the French couldn’t say w and put gu instead, and we bought it back.
  *wīsǭ | Proto-Germanic | way of looking
    ~guise = disguise | English | way of looking
  vidēre = video | Latin | to see
    voir | French | to see
      ~voyeur | English | one who looks
      ~clairvoyant | English | clear-seeing
    vedere | Italian | to see
      ~belvedere | English | fine view
    ~video | English | I see
    vīsiō | Latin | sight
      ~vision = visible, visit, visual | English | sight
    ~visa | English | things seen
    ~evident = evidence | English | plain to see
    ~view = interview, review | English | a sight
    ~survey | English | to look over
    ~advice = advise | English | as it seems to me
    invidia | Latin | the evil eye
      ~envy = invidious | English | the evil eye | In-videre, to look at somebody the wrong way. It’s the evil eye. Dante sewed the eyelids of the envious shut with wire, and he knew his Latin.
    prōvidēre | Latin | to see ahead
      ~provide = provision | English | to see ahead
      ~prudent | English | seeing ahead
      ~improvise | English | not foreseen | Im-pro-visus, “not seen ahead”. Jazz, in other words. Provide, prudent and Providence are all the opposite: somebody looked ahead.
  ἵστωρ = histor | Ancient Greek | one who knows
    ἱστορία = historia | Ancient Greek | inquiry
      historia | Latin | inquiry, account
        ~estoire | Old French | tale
          ~history = historic | English | finding out | An “inquiry”. Herodotus opened his book with it: here is what I found out by asking. He was asking people who had been there and seen it, which is what the root says.
          ~story | English | finding out | This is history with the front knocked off, and for centuries the two meant the same thing. Other languages never split them: an histoire can be either.
  ἰδέα = idea | Ancient Greek | look, form
    ~idea = ideal | English | look, form | To the Greeks an idea was something you see: the look of a thing. Plato put the perfect looks, or Forms, outside the world, and ideas have been invisible ever since.
  εἶδος = eidos | Ancient Greek | form
    εἴδωλον = eidolon | Ancient Greek | image, ghost
      ~idol | English | image
    ~idyll = idyllic | English | little picture
    ~kaleidoscope | English | beautiful-shape-looker | David Brewster built it from three Greek bits in 1817: beautiful, shape, look at. He patented it badly, and London was full of copies within weeks.
  Ἅιδης = haides, hades, aides | Ancient Greek | the Unseen
    ~Hades | English | the unseen | Probably a-wid-, “the Unseen One”. He owned a cap that made him invisible. Greeks didn’t like to say his name, so they called him Pluto, “the Rich”.
  véda = veda | Sanskrit | knowledge
    ~Veda | English | knowledge
  *druwits | Gaulish | oak-knower
    ~druid | English | oak-knower | Dru- is an oak or something as firm as one; -wid is this root. “Oak-knower” or “deep knower”. They wrote nothing down, so we have it mostly from Caesar, who was killing them.
+ vidēre | English | providence, revise, supervise, television, envisage, vista, visage, vis-à-vis, purvey, surveillance, invidious, déjà-vu
+ εἶδος | English | android, asteroid, humanoid, spheroid, eidetic
+ witan | English | witenagemot
+ ἵστωρ | English | polyhistor
/ -oid | εἶδος
/ -wise | *wīsǭ
! herstory = his, hers, him | A good joke, but the his- has nothing to do with him.
! hysteria = hysterical, hysterectomy | That’s hystera, “womb”. Greek doctors blamed wandering ones for nearly everything.
! witch | Surprisingly uncertain, unlike the Slavic ones.
! see = seen, sight, saw | You’re thinking the right way, but it’s a different root. It may be a cousin of sequel: following with your eyes. English has other words from this one.

# cursor
? Right now it’s blinking. In Rome it was a man in a hurry with a message.
*ḱers- | PIE | to run
  currere = curro | Latin | to run
    currentia | Medieval Latin | a running
      ~currency | English | a running | Money is current when it runs from hand to hand. If everybody kept it under the mattress, it would stop being currency in every sense.
        cryptocurrency | English | hidden running | “Hidden running”: Greek for secret, Latin for run. The word turned up around 2009, with Bitcoin. Nobody has found out who hid behind the name Satoshi Nakamoto.
    ~current | English | running | What runs: in a river, in a wire, and in the news this week. Raisins are another story. Those are from Corinth.
    cursus | Latin | a running
      ~course | English | a running
        coarse | English | ordinary | It’s course, spelled differently. What happens “in the usual course” is ordinary, what’s ordinary is common, and common cloth is rough. The two spellings only parted in the 1700s.
      ~concourse | English | a running together
      ~discourse | English | a running about
      cursārius | Medieval Latin | raider
        ~corsair | English | raider | A sea-robber out on a “run”. The word seems to have raced on through the Balkans and Hungary, changed into boots and a fur cap, and come back as hussar.
        ~hussar | English | raider on horseback
    ~cursor | English | runner | In Rome, a running messenger. Then it was the clear slider that ran along a slide rule. Then it ran on to our screens, where it mostly stands still and blinks.
    ~cursive | English | running hand
    ~curriculum | English | a race | A race, or the light chariot you raced in. So a curriculum vitae is “the race of your life”, two pages, no typos.
    ~corridor | English | runner | Italian corridore, “runner”: a long passage for getting somewhere. Teachers have been shouting at children for using it as intended ever since.
    ~courier | English | runner
    ~excursion | English | a running out
    ~occur | English | to run to meet
    ~succor = succour | English | to run to help
  carrus | Latin | wagon
    ~car | English | wagon | The Gauls built better wagons than the Romans, so the Romans took the word along with the wagon. It’s probably a “runner”, from the same root.
    ~chariot | English | wagon
    ~carry | English | to cart
    ~career | English | wagon road | First a racecourse, then a gallop. To career downhill is the old sense. The kind with a pension came last.
    carricāre | Late Latin | to load a wagon
      ~charge | English | to load
      ~cargo | English | load
      ~caricature | English | an overloading | Italian caricare, “to load a cart”. A caricature is an overloaded portrait, and the extra weight usually goes on the nose.
  *hrussą | Proto-Germanic | horse
    hors | Old English | horse
      horse | English | runner? | Very likely “the runner”. If so, then a horse, a car and a career in banking all set off from the same starting line.
    ros | Dutch | horse
      ~walrus | English | whale-horse | Dutch for “whale-horse”. Old English had it the other way round, horse-whale. Nobody, apparently, could think of a third animal.
+ currere | English | concur, incur, recur, recurrent, precursor, intercourse, incursion, recourse
! hurry = scurry, hurried | It sounds as if it should run on this tree, but nobody knows where it came from. It may just be the noise of somebody doing it.
! curse = cursed, curses | Easily muttered at one, but nobody knows where that comes from.
! mouse = click, screen, pointer, arrow, computer, blink, type | It follows one about all day. The word is older than both.
! run = runner, running, race, fast, speed, messenger | That’s what it means! Now try it in Latin, or on four wheels.
! curl = curve, curb | Round things. This tree only goes straight ahead.

# guru
? Sanskrit for something you’d have trouble lifting. English has it in mood, in physics and in a low voice.
*gʷréh₂us | PIE | heavy
  gurú = guru | Sanskrit | heavy, weighty
    ~guru | English | weighty | It means “heavy”. A teacher is someone with weight. Popular books say it’s gu, darkness, plus ru, remover: a lovely lesson, but not where the word comes from.
  gravis | Latin | heavy
    ~grave | English | heavy | Only the serious kind. The kind in a churchyard is from dig, and the accent on è is this one again: the “heavy” accent.
    ~gravity = gravitate, gravitas | English | heaviness
    ~aggravate | English | to make heavier | Strictly, to make a bad thing heavier. People have been using it for “annoy” since about 1600, and it has been aggravating other people ever since.
    grief | Old French | burden, wrong
      ~grief = grieve, grievance, grievous | English | a weight | It’s a weight. Anyone who has carried it could have told you that without a dictionary.
  brūtus | Latin | heavy, dull
    ~brute = brutal | English | heavy, dull
    ~brut | English | raw | On a bottle of champagne: dry, with nothing done to sweeten it. It’s the French for raw, and the same word as the brute who drinks it from the neck.
    ~Brutus | English | the dull one | The first famous one played dumb until it was time to throw out Rome’s last king. Playing “the Dull” saved his life. His descendant knew Julius Caesar.
  βαρύς = barys | Ancient Greek | heavy
    ~baritone | English | deep-sounding | “Heavy-toned.” A voice between a bass, who plays the father, and a tenor, who gets the girl.
    ~barium | English | the heavy metal | From barytes, “heavy stone”. It’s so heavy that X-rays can’t get through, so if you drink it, a doctor can watch it go down.
    ~baryon | English | heavy particle | The “heavy” particles, such as protons. You, the Earth and everything you can drop on your foot are made of them. All that is about a twentieth of what’s out there.
    βάρος = baros | Ancient Greek | weight
      ~barometer = barometric | English | weight-measurer
      ~isobar | English | equal weight | “Equal weight.” A line on the weather map joining places where the air weighs the same. When they crowd together, hold on to your hat.
      ~hyperbaric | English | overweight
      ~bariatric | English | weight medicine
  *kwernō | Proto-Germanic | millstone
    cweorn | Old English | hand-mill
      quern | English | a heavy stone | The “heavy stone” for grinding corn by hand, round and round, for some thousands of years. It was usually somebody’s daughter doing the rounds.
+ gravis | English | gravid, graviton
+ βαρύς | English | barysphere, barycenter, barycentre
! engrave = engraving, gravel, graveyard, groove | That’s to dig or scratch, a Germanic word. It has landed on the same spelling as one you may be looking for.
! teacher = master, mentor, expert, yogi, coach | That’s who it is. But what does the word weigh?
! bar = barrier, barrister | Nobody knows where that one’s from. It isn’t from here, except on a weather map.

# noun
? Your teacher said it was a person, a place or a thing. Really it’s just what you call them.
*h₁nómn̥ | PIE | name
  *namô | Proto-Germanic | name
    nama | Old English | name
      name | English | what you’re called | Latin nomen, Greek onoma, Sanskrit nama, Persian nam, Russian imya. Children learn it first, so it gets passed on whole: one of the safest words there is.
      ekename | Old English | extra name
        nickname | English | an extra name | An eke-name, an “also-name”. People heard “an ekename” as “a nekename”. Newts got their n the same way, and adders lost one, from “a nadder”.
  nōmen = nominis | Latin | name
    nom | French | name
      ~noun = pronoun | English | name | French nom, from Latin nomen. Every noun is a name, then, and a pronoun stands in for one. Roman schoolboys had to learn it too.
      renom | Old French | fame
        ~renown = renowned | English | fame
      mesnommer | Old French | to misname
        ~misnomer | English | a wrong name | Originally a lawyer’s trick: your charge sheet had the wrong name on it, so you went home. It’s a mistake in naming, not just any mistake.
    ~nominate = nominee, nominal, nominative | English | to name
    ~denomination | English | a naming
    ignōminia | Latin | loss of one’s name
      ~ignominy = ignominious | English | loss of one’s name | To lose your good name: in + nomen, “no-name”. A Roman in disgrace was struck off the lists. It’s the darker twin of anonymous.
    nōmenclātor | Latin | name-caller
      ~nomenclature | English | name-calling | A nomenclator was a slave with a superb memory, who walked behind a politician in Rome and whispered the names of the people coming towards him.
  ὄνομα = onoma, onyma | Ancient Greek | name
    ἀνώνυμος = anonymos | Ancient Greek | nameless
      ~anōnymus | Late Latin | nameless
        ~anonymous = anonymity | English | nameless | “Nameless”: an- as in anemia, plus onoma. Virginia Woolf guessed that Anon, who wrote so many poems without signing them, was often a woman.
    συνώνυμον = synonymon | Ancient Greek | same-name
      ~synonym | English | same-name
    ~antonym | English | opposite-name
    ~homonym | English | same-sounding name
    ~pseudonym | English | false name
    ~acronym | English | tip-name | “Tip-name”, built from the tips of words. It’s younger than it sounds, from about 1940. So if you hear that a medieval word was one, posh, for instance, don’t believe it.
    ἐπώνυμος = eponymos | Ancient Greek | named upon
      ~eponymous = eponym | English | giving one’s name
    πατρωνυμικός = patronymikos | Ancient Greek | from father’s name
      ~patronymic | English | from father’s name
    ὀνοματοποιία = onomatopoiia | Ancient Greek | name-making
      ~onomatopoeia | English | name-making | “Name-making”: the poeia is the same making as in poem. Bang, buzz, cuckoo. It’s the one way of inventing a word that needs no ancestors at all.
    Ἱερώνυμος = hieronymos | Ancient Greek | holy name
      ~Jerome = Hieronymus | English | holy name | Hieronymos, “holy name”. In Spanish it’s Jerónimo, and Mexicans called a great Apache leader Gerónimo, though nobody is sure why. Paratroopers shout it on the way down.
      ~Geronimo = Jerónimo, Gerónimo | English | holy name
    μετωνυμία = metonymia | Ancient Greek | change of name
      ~metonymy | English | change of name
    παρονομασία = paronomasia | Ancient Greek | a naming beside
      ~paronomasia | English | a pun | The proper word for a pun: calling something by a name that’s standing next to it. Use it on anybody who groans.
+ ὄνομα | English | onomastic, Onomasticon, anonymity, toponym, retronym, antonomasia, demonym
+ nōmen | English | nomenklatura, surname, cognomen, praenomen, agnomen, noms
+ anonymous | English | anon
+ nōmen | English | denominator, denominate
! unanimous = animosity, animal, unanimity | Those have Latin animus, “spirit”. Unanimous is “of one mind”.
! moniker | It’s a mystery! Guesses include monk, monogram, and a joke in back slang.
! enormous = normal, ominous | It sounds like a cousin and isn’t one.
! verb = adjective, grammar, adverb, word, sentence, language, proper | The rest of the class. What does this one do that they don’t?
! none = no, not, nun, noon | It looks like the word for nothing at all. This one is for everything.
! know = knowledge, known | You’d have to, to call it by this. Another root, though.
! number = nimble, numb | Said fast, it’s close. That one is about sharing out.

# wheel
? What does it do? The root says only that. Think of round things, and of what your head does on your neck.
*kʷel- | PIE | to turn
  *hwehwlaz | Proto-Germanic | wheel
    hwēol | Old English | wheel
      wheel | English | what goes round | Say the root twice, kwel-kwel, and you get the old word for it: “turn-turn”. English wheel and Greek kyklos are the same noise, after a few thousand years on the road.
  *halsaz | Proto-Germanic | neck
    ~hauberk | English | neck-guard
  colere = colo | Latin | to till, to dwell
    colōnus | Latin | farmer
      colōnia | Latin | settlement
        ~colony | English | a farming settlement
        ~Cologne = Koln, Köln | English | the Colony | Simply “the Colony”, founded for the empress Agrippina, who was born there. The scent is eau de Cologne, “Colony water”. Lincoln has one too: Lindum colonia.
    cultūra | Latin | tilling
      ~culture | English | tilling | Plowing, at first. Cicero talked about cultura animi, “farming the soul”, and it was such a good metaphor that people forgot about the mud.
      ~agriculture | English | field-tilling
    ~cultivate | English | to till
    cultus | Latin | care, worship
      ~cult | English | care, worship
  collum | Latin | neck
    col | French | collar
      ~décolletage = decolletage, décolleté | English | neck taken off
    collāre | Latin | neck-band
      ~collar | English | neck-band
    *accollāre | Vulgar Latin | to hug round the neck
      ~accolade | English | a hug round the neck | A hug. It was the embrace given to a new knight, arms about the neck, then the tap of a sword near it. The neck is the thing your head turns on.
  κύκλος = kyklos, kuklos | Ancient Greek | wheel, circle
    ἐγκύκλιος = enkyklios | Ancient Greek | in a circle, all-round
      ~encyclopaedia | Latin | all-round education
        ~encyclopédie | French | all-round knowledge
          ~encyclopedia = encyclopaedia, encyclopedic | English | all-round education | A typo. The Greek was two words, enkyklios paideia, an “all-round education”. A copyist ran them together, the Renaissance took it for a real word, and here we are.
      ~encyclical | English | a circular letter
    ~cycle = recycle, motorcycle | English | wheel
    ~bicycle | English | two-wheel
    ~cyclone | English | a coiling wind | Coined in Calcutta in the 1840s by Henry Piddington, who said the storms moved like “the coil of the snake”. He warned against building a port in their path, was ignored, and was right.
    ~Cyclops | English | round-eye
  πόλος = polos | Ancient Greek | pivot
    ~pole = polar, Polaris | English | the pivot of the sky
    *polidion | Ancient Greek | little pivot
      ~poulie | Old French | pulley
        ~pulley | English | little pivot | It has nothing to do with pulling! It’s a “little pole”, a pivot, the same word as the North Pole. English speakers saw a rope and thought they knew.
  πάλιν = palin | Ancient Greek | back again
    παλίνδρομος = palindromos | Ancient Greek | running back
      ~palindrome | English | running back | “Running back again”, with the -drome of hippodrome. The word itself isn’t one, which many people feel was a missed opportunity.
    παλίμψηστος = palimpsestos | Ancient Greek | scraped again
      ~palimpsest | English | scraped again | “Scraped again.” Parchment was dear, so monks rubbed out old books and wrote new ones. A lost work by Archimedes turned up in 1906 underneath a prayer book.
  τέλος = telos | Ancient Greek | end, the turning point
    ~teleology | English | study of purposes
    τέλεσμα = telesma | Ancient Greek | completed rite
      ~ṭilasm = tilasm, طلسم | Arabic | charm
        ~talisman | English | a completed rite | A Greek rite “brought to its end”, carried through Arabic into French. The plural is talismans. There was never a talisman-and-talismen about it.
  βουκόλος = boukolos | Ancient Greek | cow-turner
    ~bucolic | English | of cowherds
  cakrá = chakra | Sanskrit | wheel
    ~chakra | English | wheel | The same word as wheel, near enough sound for sound: both repeat the k-l, “turn-turn”. Seven of them spin in the body, says yoga, and there’s one on the flag of India.
    chakkar = चक्कर | Hindi | a turn
      ~chukker | English | a turn of polo
  *kolo | Proto-Slavic | wheel
    kolo | Czech | wheel
      koláč | Czech | round cake
        ~kolache | English | round cake | A round Czech pastry named after a wheel. Settlers brought it to Texas, where it filled up with sausage and is now eaten at gas stations, with love.
+ κύκλος | English | unicycle, tricycle, cyclist, cyclamen, hemicycle, megacycle, epicycle
+ colere | English | horticulture, inquiline, incult
+ τέλος | English | telic, entelechy, Aristotle
+ κύκλος | English | cyclical, cyclic, cyclically
/ cyclo- | κύκλος | cyclon*, cyclops, cyclopaedia
! colonel = column | Those are pillars, not farmers: a column of soldiers, and the man in front of it.
! circle = circus, circa, ring, search | Latin circus is a circle from another root, the turning-and-bending one.
! clown | Maybe! It could be a Latin word for a farmer, so a bumpkin. Too shaky to count.
! car = tire, road, spoke, hub, drive, rubber, axle, cart | They’re all attached to one. The root is only about going round.
! turn = spin, rotate, round, roll | The very meaning! Try it in Greek, where the same root begins with a k.
! while = whale, whelk, wheal | They begin with the same puff of air, and go nowhere.
! wheeze | Older cars do. No relation.

# ferret
? He walks off with your socks. The root is what he does with them, before he hides them.
*bʰer- | PIE | to carry
  *beraną | Proto-Germanic | to carry
    beran | Old English | to carry
      bear | English | to carry | What you do with a load, a grudge, fruit or children. Not the animal, though that’s spelled the same: he’s “the brown one”.
      burden | English | what you carry
    burðr = burdr | Old Norse | a carrying
      ~birth | English | a carrying
  ferre = fero | Latin | to carry
    trānsferre = transfero | Latin | to carry across
      ~transfer | English | to carry across | Metaphor’s exact twin. Greek meta + pherein, Latin trans + ferre: both “carry across”. One moves meaning, the other moves your money.
      ~translate = translation | English | carried across | “Metaphor” in Latin, piece for piece. The -late half was lent by another verb, because ferre had no past tense of its own, just as English go borrows went.
    Lūcifer | Latin | light-bringer
      ~Lucifer | English | light-bringer | “Light-bringer” was simply the planet Venus, rising before the sun. A line in Isaiah about a fallen morning star turned it into a name for the devil.
    offerre | Latin | to bring before
      ~offer | English | to bring before
    sufferre | Latin | to bear up under
      ~suffer | English | to bear up under
    fertilis | Latin | able to bear
      ~fertile | English | able to bear
    ~conifer | English | cone-bearer
    fors | Latin | chance, what is brought
      fortūna | Latin | luck
        ~fortune | English | what luck brings | Fortune is whatever gets carried to your door, good or bad. The goddess Fortuna kept a wheel, and it’s still on television.
  fūr | Latin | thief
    fūrtīvus | Latin | stolen
      ~furtive | English | thief-like
    *fūrittus | Vulgar Latin | little thief
      ~ferret | English | little thief | The “little thief”. Latin fur, thief, is “one who carries things off”, and anyone who has kept a ferret will check their socks.
  φέρω = phero | Ancient Greek | I carry
    μεταφορά = metaphora | Ancient Greek | carrying across
      ~metaphora | Latin | figure of speech
        ~métaphore | French | figure of speech
          ~metaphor | English | a carrying across | It carries a meaning across from one thing to another. In Athens today, the vans that say ΜΕΤΑΦΟΡΕΣ on the side are moving furniture.
    ἀμφορεύς = amphoreus, amphiphoreus | Ancient Greek | carried on both sides
      amphora | Latin | two-handled jar
        ~amphora | English | two-handled jar | Amphi-phoreus, “carried on both sides”: a handle for each hand. People got tired of saying “phiphor” about three thousand years ago.
        ampulla | Latin | little jar
          ~ampoule = ampule | English | little jar
    εὐφορία = euphoria | Ancient Greek | bearing well
      ~euphoria | English | bearing well | Doctors’ Greek for “bearing up well”. It described a sick patient who felt surprisingly good, sometimes just before getting much worse.
    φωσφόρος = phosphoros | Ancient Greek | light-bringer
      ~phosphorus | English | light-bringer | Greek for Lucifer: “light-bringer”. Hennig Brand found it in 1669 while boiling down vats of urine in search of gold. It glowed in the dark, which must have been some consolation.
    Χριστόφορος = christophoros | Ancient Greek | Christ-bearer
      ~Christopher | English | Christ-bearer | The legend was built to fit the name, “Christ-bearer”. A giant carries a child over a river, and the child grows heavier and heavier, because he is holding the world.
    Βερενίκη = berenike, berenice | Ancient Greek | victory-bringer
      ~Veronica = Berenice, Bernice | English | victory-bringer
      ~varnish | English | from the town of Berenice | Berenice means “bringer of victory”. A town in Libya had the queen’s name, the town sold a fine resin, and the resin became varnish. Veronica is the same name, better traveled.
    περιφέρεια = periphereia | Ancient Greek | carrying round
      ~periphery | English | carrying round
    παράφερνα = parapherna | Ancient Greek | beyond the dowry
      ~paraphernalia | English | beyond the dowry | In law, the things a bride brought besides her dowry, which were hers to keep. That’s how a wedding word ended up meaning fishing tackle.
    ~semaphore | English | sign-bearer
    ~pheromone | English | bringer of excitement
+ beran | English | forbear, unbearable, bier, wheelbarrow
+ ferre | English | differ, refer, confer, infer, defer, prefer, vociferous, circumference, aquifer, crucifer, opprobrium
+ φέρω | English | anaphora, tocopherol, diaphoresis
+ metaphor | English | metaphorical, metaphorically
! ferry = fare, wayfarer, welfare | It ought to be, but no. Ferry belongs with fare, from an old word for traveling.
! berserk | Nobody’s carrying anything there. It’s probably a shirt made out of a large furry animal.
! transport = carry, porter, import, export, portable | Right idea, wrong carrier. Those are Latin portare, and carrus, a cart. This tree uses an older verb for it.
! simile = similar, analogy, allegory | Same trade, but no relation.
! weasel = stoat, polecat, rabbit, mink, rodent, pet, sock | Right family, for zoologists. We’re after what he does for a living.
! thief = steal, burglar, robber, theft | That’s who he is! In Latin he’s a “carrier off”. Who else carries?
! ferrous = iron, ferric, Ferrari, Ferris | There’s iron in those. He only looks as if he had some in him.
! fur = furry, fury | He has it on, and the Latin for a thief is spelled just like it. But they aren’t related.

# spice
? It’s from Latin for how a thing looks. Then it was a kind of thing, then goods, then what’s in the rack by the stove.
*speḱ- | PIE | to look
  specere = specio | Latin | to look
    speciēs = species | Latin | appearance, kind
      espice | Old French | spice
        ~spice | English | a kind of goods | Late Latin species had come to mean goods, wares. Four kinds were worth the long trip from the East: saffron, cloves, cinnamon and nutmeg. So the wares became the flavor.
      ~species | English | a kind
      ~special = especially, specialty, especial | English | of its kind
      ~specific = specify | English | of one kind
      ~specimen | English | a thing to look at
      ~specious | English | good-looking | “Good-looking.” A specious argument is a handsome one. Don’t marry it.
    spectāre | Latin | to watch
      ~spectacle | English | a thing to watch
      ~spectator | English | a watcher
      ~expect | English | to look out for | “To look out” for something, at the window, for the third time in ten minutes.
      ~spectrum | English | an appearance | Latin for an apparition. Newton took it for the band of colors that his prism threw on the wall. The other sort still walks at night as a specter.
      ~specter = spectre, spectral | English | an apparition
    ~inspect | English | to look into
    ~suspect = suspicion | English | to look at from below
    ~prospect | English | to look ahead
    ~perspective | English | a looking through
    ~aspect | English | a looking at
    ~conspicuous | English | easily seen
    respectus | Latin | a looking back
      ~respect | English | a looking back
      ~respite | English | a looking back | It’s respect, worn smooth in Old French. To “look back” at a thing was to consider it, and considering takes time, and a little time is all you wanted.
    dēspicere | Latin | to look down on
      ~despise | English | to look down on
      ~spite = despite | English | a looking down | It’s despite with the front gone, from Latin for “looking down on”. In spite of everything, it has kept its nose in the air.
    auspex | Latin | watcher of birds
      ~auspicious = auspices | English | seen in the birds | Auspex, a “bird-watcher”. Before a war or a wedding a Roman priest looked at how the birds were flying. Auspicious birds flew on the right side, whichever that was.
    ~frontispiece | English | a look at the front | No piece in it. It’s frontispicium, “a look at the forehead”: the face of a building, then of a book. People heard “piece” and spelled what they heard.
    ~speculate | English | to look out from a tower
  *spehōną | Proto-Germanic | to look
    espier | Old French | to watch
      ~spy = espy | English | to watch
      ~espionage | English | spying
  σκέπτομαι = skeptomai | Ancient Greek | to look closely
    ~skeptic = sceptic, skeptical | English | one who looks closely | “One who looks closely.” The Greek Skeptics never said that nothing is true. They said they were still looking.
    σκοπός = skopos | Ancient Greek | watcher, target
      ~scope | English | a target
      ~telescope = microscope | English | far-watcher
      ~horoscope | English | hour-watcher | “Hour-watcher”: what was rising in the sky at the hour you were born. It took real geometry. Now it takes a paragraph, in the back pages.
      ἐπίσκοπος = episkopos | Ancient Greek | overseer
        biscop | Old English | bishop
          bishop | English | overseer | Greek epi-skopos, “overseer”, with both ends knocked off by people who couldn’t read it. Keep the ends on and you get episcopal.
        ~episcopal | English | of the overseer
+ spectāre | English | spectacular, unexpected, expectation, introspection
+ σκοπός | English | stethoscope, kaleidoscope, periscope, stroboscope, gyroscope
+ specere | English | transpicuous, perspicacious, retrospect, circumspect, special-effects, haruspex
! pepper = cinnamon, saffron, ginger, salt, nutmeg, cumin | In the rack, yes. On this tree, no. Think about looking, not about tasting.
! spike = spine, spiky, aspic | No, that’s a thorn. Sharp in another way.
! space = spacious | Latin spatium. Only the consonants agree.

# hostile
? A stranger is at the door. This is how it goes if nobody lets him in. What if somebody does?
*gʰóstis | PIE | stranger, guest
  *gastiz | Proto-Germanic | guest
    giest | Old English | guest, stranger
      ~guest | English | one who comes to stay | Guest and host are the same word. Five thousand years ago it named both sides of a deal: I take you in, and one day you’ll take me in.
  hostis | Latin | stranger, enemy
    hostīlis | Latin | of an enemy
      ~hostile = hostility | English | of an enemy | The stranger at the gate, on a bad day. In Latin, hostis began as a foreigner with rights and ended as the enemy. The same word that fed you as a guest.
    ~host | English | an army
  hospes = hospitis | Latin | host, guest
    oste | Old French | host, guest
      ~host = hostess | English | one who takes you in
      ostage | Old French | lodging
        ~hostage | English | a lodger? | Possibly a lodger: you “stayed with” the other side until the promise was kept. Others think it was first a Latin word for a person left sitting as a pledge.
    hospitālis | Latin | of a guest
      hospitāle | Late Latin | guest-house
        ~hospital | English | guest-house | A guest-house. The first ones took in pilgrims, the poor and the old, and only some of them were ill. Doctors came later, and the bill much later.
        hostel | Old French | lodging
          hôtel | French | hotel
            ~hotel | English | guest-house | Hospital with the middle sucked out: hospital, hostel, hôtel. The little roof on the French ô marks the grave of a missing s.
          ~hostel = hostelry | English | guest-house | It died out around Shakespeare’s time. Walter Scott dug it up for his novels, where knights had to sleep somewhere, and then came the young people with backpacks.
          ~ostler = hostler | English | inn-keeper | The man at the inn who took your horse. He was first the inn-keeper himself, a hosteler, but somebody has to go out in the rain.
    hospitium | Latin | hospitality
      ~hospice | English | shelter | A shelter for travelers, run by monks. The one on the Great St Bernard pass had the dogs. In 1967 Cicely Saunders opened one in London for people on the last part of the road.
    ~hospitable = hospitality | English | good to guests | What you are when you open the door. It has the same stranger in it as hostile. It’s all in what you decide to do about him.
  *gospodь | Proto-Slavic | lord of guests
    ~hospodar | English | Slavic lord | The “lord of guests”: a title of princes in Romania and Ukraine. Russian still says gospodin for Mister, so everyone is in charge of the visitors.
! xenophobia = xenos, xenon, xenophobe, Xena | Maybe! Greek xenos has all the right meanings, stranger among them. But linguists can’t make the sounds fit.
! ghost = Geist, ghastly | One letter off, and no relation. Though neither can be relied on to leave.
! gazpacho = gas, hose | No. Good lunch, though.
! enemy = enemigo, foe | Latin inimicus, “not a friend”. Then again, a word on this tree went from “stranger” to just that.
! Eucharist = wafer | The wafer is another word, Latin hostia, a sacrifice.
! angry = mean, unfriendly, aggressive, war, attack, fight | That’s the mood. But the root was only about someone you don’t know yet.

# avatar
? A god who comes down to earth, or your picture on a website. The root is about getting across to the other side.
*terh₂- | PIE | to cross over, to get through
  tárati = tarati | Sanskrit | crosses over
    avatāra | Sanskrit | a crossing down
      ~avatar | English | a crossing down | A “crossing down”: a god, usually Vishnu, comes to earth in a body. In the 1980s game designers saw that this was just what a player does, and the gods have been sharing the word since.
  *þurhw | Proto-Germanic | through
    þurh = thurh | Old English | through
      through | English | from side to side
      thorough | English | all the way through | It’s through, said in two syllables. Doing a thing thoroughly is going all the way through, and a thoroughfare still lets you.
    þȳrel = thyrel | Old English | a hole
      þȳrlian | Old English | to pierce
        thrill | English | to pierce | “To pierce.” A thrill goes right through you. The old word for the hole it makes is still there in nostril.
      nosþȳrel | Old English | nose-hole
        nostril | English | nose-hole | A “nose-thrill”, really: thyrel was a hole, something bored right through. You’re wearing two of them.
  trāns | Latin | across
    trānsīre | Latin | to go across
      ~trance | English | a crossing over | A crossing over: from life to death at first, and then halfway there and back. Transit is the same trip with luggage.
      ~transit = transition, transient | English | a going across
    trādere | Latin | to hand over
      ~tradition | English | a handing over
      ~treason | English | a handing over | The same Latin word as tradition. Hand over your grandmother’s recipes, and that’s one of them. Hand over the keys to the city, and that’s the other.
      ~traitor | English | one who hands over
    ~trespass | English | to pass across
    travestire | Italian | to disguise
      ~travesty | English | cross-dressed | “Cross-dressed”, Italian travestire. It was a comic word for putting a noble poem into silly clothes, before it was what losing managers call the result.
    ~trajectory | English | a throw across
  terminus | Latin | boundary
    ~terminal = terminus, terminate | English | at the boundary
    ~term | English | boundary
    ~determine | English | to set boundaries
    ~exterminate | English | to drive over the border | In Latin it was only “to drive out, beyond the boundary”. Then it was said of people, and then nobody came back over the line. Then came the Daleks.
  νέκταρ = nektar | Ancient Greek | beating death
    ~nectar | English | beating death | Perhaps nek-tar, “getting across death”: the same nek- as in necropolis. It was what the gods drank, and it’s why they were still there in the morning.
    ~nectarine | English | like nectar
/ trans- | trāns | transit*, transien*, transom
+ trāns | English | betray, traduce, traverse
+ terminus | English | terminology
! tar = star, start | It’s at the end there by chance.
! blue = movie, film, icon, profile | James Cameron borrowed it too, for minds sent down into other bodies. He’d read the Sanskrit correctly.

# robe
? It wasn’t always his. The root is a crash: something has been smashed, and somebody has got away with the clothes.
*Hrewp- | PIE | to break
  rumpere | Latin | to break
    rotta | Italian | broken
      banca rotta | Italian | broken bench
        ~bankrupt = bankruptcy | English | broken bench | Italian banca rotta, “broken bench”. They say that when a moneylender couldn’t pay, his bench in the market was smashed. English then mended the spelling, if not the bench.
    ruptus | Latin | broken
      ~rupture | English | a break
      ~abrupt | English | broken off | “Broken off.” It was said of a cliff before it was said of a person, and it suits both of them.
      ~corrupt | English | broken up
      ~disrupt | English | to break apart | “To break apart.” In the old days you were sent out of the room for it. Now they give you money.
      ~erupt = eruption | English | to break out
      ~interrupt | English | to break between
    rupta via | Latin | broken road
      ~route | English | a broken road | Via rupta, a road somebody had “broken” through the woods. English breaks new ground and blazes trails, and it’s the same job.
        ~routine | English | the beaten road | A “little route”: the way you always go. It was an insult and a comfort from the start.
        ~rut | English | wheel track
      ~rout | English | a breaking up
  *raubōną | Proto-Germanic | to rob
    berēafian | Old English | to rob
      bereave = bereft | English | to rob | “To rob.” To be bereaved is to have had somebody taken from you, and bereft is the same word in the past tense.
    *rauba | Frankish | loot
      ~robe | English | loot | Loot! When you robbed a man, what you got was mostly his clothes. So the judge, the king and the bishop are all dressed in stolen goods.
      ~rob = robber, robbery | English | to take loot
      ~wardrobe | English | guard-the-robes
      ~rubato | English | stolen time | Italian tempo rubato, “stolen time”. The pianist takes a little from one bar and, if she’s honest, gives it back in the next.
    rōver | Middle Dutch | robber
      ~rover | English | pirate | Dutch for a pirate. Nobody is sure how it got mixed up with roving, but by the time one was on Mars, it had calmed down.
+ ruptus | English | disruptive, irruption, incorruptible, corruption, interruption
! broke = break, broken, breach, bust | In meaning, exactly. But that’s another root: the Romans used a word with an r and a p.
! gown = dress, judge, cloak, bathrobe, coat, clothes, garment, toga, kimono | That’s what it looks like from the outside. Who had it before?
! steal = thief, theft, loot, pirate, plunder | You’re on to it! Now, which English words for that sound most like this one?
! rope = ribbon | It’s a letter away, and it has never done anything wrong.
! Robin = Robert, robot | Hood would have liked that. But the name is Germanic for “bright fame”.

# selfie
? It’s about number one. The root turns up in families, in habits, and in the Greek for somebody who minds his own business.
*swé | PIE | self
  *selbaz | Proto-Germanic | self
    self | Old English | self
      self | English | one’s own person
        selfie | English | little self | First seen in 2002 on an Australian forum, under a photo of a split lip: “sorry about the focus, it was a selfie”. He had fallen down some steps at a birthday party.
        selfish | English | self-ish | Scottish Presbyterians are said to have made it up around 1640. People had been it for some time before that.
  *sibjō | Proto-Germanic | kinship
    sibb | Old English | kin
      sibling | English | little kin | An Old English word that had been dead for centuries. A scientist dug it up around 1900, because he was tired of writing “brother or sister”.
      godsibb | Old English | godparent
        gossip | English | god-kin | A “god-sib”, a godparent. Then a close friend, above all one of the women at a birth. Then whatever it was they were all talking about.
  sveinn | Old Norse | one’s own man, boy
    ~swain | English | lad
      boatswain = bosun | English | boat-lad | Said “bosun”, and if you say it the way it’s spelled, sailors will know all about you. The swain is an Old Norse lad, perhaps “one’s own man”.
  Swēon | Old English | the Swedes
    ~Sweden | English | our own people | Perhaps “our own people”. Half the nations on the map call themselves something like that, and their neighbors something else.
  *swestēr | Proto-Germanic | sister
    sweostor | Old English | sister
      sister | English | one’s own woman? | Perhaps “a woman of one’s own”. Whatever she was, she has kept her s, her t and her r for five thousand years.
  soror | Latin | sister
    ~sorority | English | sisterhood
    cōnsōbrīnus | Latin | a mother’s sister’s child
      ~cousin | English | a sister’s child | Strictly, your mother’s sister’s child. Latin had other words for the other three kinds. English never bothered.
  sē | Latin | oneself, apart
    ~suicide | English | self-killing
    ~secede | English | to go apart
    ~secret | English | set apart
    ~secure | English | apart from care | Se cura, “without a care”. Sure is the same word after a few centuries in France. Shakespeare still uses secure as a warning: careless.
    ~sober | English | not drunk | Se-ebrius, “apart from drunk”. The Romans had to define it by its opposite.
    ~seduce | English | to lead apart | “To lead aside.” At first it was soldiers being led away from their duty.
    ~separate | English | to set apart
    ~segregate | English | to set apart from the flock
    sōlus | Latin | alone
      ~solo | English | alone
      ~sole | English | alone
      ~solitude | English | aloneness
      ~desolate | English | left alone
      ~sullen | English | alone | From French for “alone”. If you know any teenagers, no more needs to be said.
    cōnsuētūdō | Latin | habit, one’s own way
      ~custom | English | habit
      ~costume | English | habit | Custom by way of Italy: what it’s your habit to wear. Habit took the same walk, from what you do to what a nun has on.
  ἴδιος = idios | Ancient Greek | one’s own
    ἰδιώτης = idiotes | Ancient Greek | private person
      ~idiot | English | private person | In Athens, a private person, who kept out of politics and minded his own business. The Athenians didn’t think much of that.
    ~idiom | English | one’s own way of speaking
    ~idiosyncrasy | English | one’s own mixture
  ἔθνος = ethnos | Ancient Greek | one’s own people
    ~ethnic | English | of a people
  ἦθος = ethos | Ancient Greek | custom
    ~ethics | English | customs
    ~ethos | English | character
  svāmin = svami | Sanskrit | one’s own master
    ~swami | English | one’s own master | Sanskrit for owner, master, literally “he who has his own”. Someone who owns nothing at all but himself is the best kind.
+ sē | English | select, seclude, secretary, sever, several, sure, sedition, sinecure
+ ἔθνος | English | ethnicity, ethnography
! single = singular, simple, same, some | Those all go back to a root for “one” or “together”. Lonely, but not this kind of lonely.
! me = my, mine, ego, I | That’s who’s in it. The word you want can be anybody’s.
! elf = elves, shelf | It’s hiding in there, but only by accident.

# organ
? The Greeks would have used it for a hammer. Then it was for pipes in a church, and for a kidney. What does a tool do?
*werǵ- | PIE | to work
  *werką | Proto-Germanic | work
    weorc | Old English | work
      work | English | what you do all day
    bolwerk | Dutch | plank-work
      ~bulwark | English | plank-work
      boulevard | French | rampart
        ~boulevard | English | rampart | A bulwark, as said by a Frenchman. When Paris pulled down its old ramparts, it laid wide tree-lined walks on top, and kept the name of the fortifications.
  *wurhtijô | Proto-Germanic | worker
    wyrhta | Old English | maker
      wright = playwright, wainwright, Wright, cartwright, shipwright | English | maker | Why isn’t it playwrite? Because plays, like carts and ships, are wrought: hammered together by a wright. Ben Jonson seems to have meant it as an insult.
  *wurkijaną | Proto-Germanic | to work
    worhte | Old English | worked
      wrought | English | worked | The old past tense of work. Wrought iron is simply “worked” iron. If something “wreaks havoc”, though, that’s another verb.
    yrkja | Old Norse | to work
      ~irk | English | to weary
  ἔργον = ergon | Ancient Greek | work
    χειρουργός = kheirourgos | Ancient Greek | hand-worker
      chīrurgus | Latin | surgeon
        ~surgeon = surgery | English | hand-worker | A “hand-worker”. Physicians had degrees and Latin; surgeons had saws, and often a barber’s shop. In Britain surgeons still call themselves Mister, and they’re rather proud of it.
    γεωργός = georgos | Ancient Greek | earth-worker
      ~George = Georgia | English | earth-worker | “Earth-worker”, so a farmer: the geo- of geography plus ergon. England’s patron saint, king after king, and a beetle in a jar, all digging turnips.
    ἐνέργεια = energeia | Ancient Greek | being at work
      ~energy = energetic | English | being at work | Aristotle’s word, as far as anyone can tell: en-ergeia, “at-work-ness”, being busy at what you’re for. Physics got hold of it in the 1800s.
    ἀργός = argos | Ancient Greek | idle
      ~argon | English | idle | A-ergos, “not working”. It’s about one per cent of the air you’re breathing, and nobody noticed until 1894, because it does nothing with anything.
      λήθαργος = lethargos | Ancient Greek | forgetful
        ~lethargy = lethargic | English | forgetful idleness
    ~allergy = allergic | English | other-work | Coined in Vienna in 1906: allos, other, plus ergon. The body works “otherwise” than it should. There have been sneezes for ever, but the word is younger than the airplane.
    λειτουργία = leitourgia | Ancient Greek | public work
      ~liturgy | English | public work | In Athens a “liturgy” was a job for the people, paid for by the rich: fit out a warship, put on a play. Christians used it for worship, the public work of all.
    δημιουργός = demiourgos | Ancient Greek | craftsman
      ~demiurge | English | craftsman
    ὄργανον = organon | Ancient Greek | tool
      ~organ = organic, organize | English | tool | Just “a tool”: a thing that does work. So a kidney, a newspaper and the big machine in the church are all the same word, tools with a job to do.
        organism | English | a body with tools
          cyborg | English | steered body | Cybernetic organism, 1960. Two scientists were thinking about how to change an astronaut to suit space, rather than bringing a bit of Earth along.
    ὄργια = orgia | Ancient Greek | secret rites
      ~orgy | English | secret rites | Secret rites, in honor of Demeter or Dionysus. The root is probably the same: things “performed”. What people imagined they were performing changed the meaning.
    ~synergy | English | working together
    ~metallurgy | English | metal-work
    ~dramaturge = dramaturgy | English | play-maker
    ~ergonomic = ergonomics, erg | English | laws of work
    ~zymurgy | English | yeast-work | “Yeast-work”, the science of brewing. It owes its fame to being the last word in several dictionaries, which is a fine place for a drink.
    ~thaumaturge | English | wonder-worker
+ ἔργον | English | adrenergic, exergy, theurgy, anergy
+ ὄργανον | English | organelle, organist
+ χειρουργός | English | chirurgical, chirurgeon
! urge = urgent | No. It looks like the ending of some words here, but Latin urgere is “to push”.
! surge = resurgence, insurgent, source | That’s Latin surgere, “to rise”.
! orgasm = orgasmic | It sits right beside a cousin in the dictionary, and nowhere near it in the family. In Greek it was “to swell”.
! opera = operate, operation, cooperate, maneuver, manoeuvre | Latin opus is the same idea, so you’re thinking the right way. But it’s a different root.
! robot = android, machine, bot | A cousin in spirit only. That’s Czech robota, “forced labor”, from a play of 1920. Yours was coined by two men with slide rules.
! piano = church, pipe, music, keyboard, Bach, hymn | Right building! Now walk round behind it, and ask what it’s for.
! kidney = heart, liver, lung, body, donor, transplant, skin | Yes, each of them is one. But why are they called that?
! tool = hammer, instrument, job, labor, labour | Exactly what it meant. What do you do with one?
! orange = origin, organza | It’s all in the first few letters.

# souvenir
? In French it’s a verb: to remember. Literally it creeps up on you from below. The root is about getting from one place to another.
*gʷem- | PIE | to go, to come
  jágat = jagat | Sanskrit | all that moves, the world
    jagannātha | Sanskrit | lord of the world
      ~juggernaut | English | lord of the world | A title of Vishnu. Every summer in Puri his image is pulled through the streets on a car as tall as a house. European visitors went home with wild tales of pilgrims under the wheels.
  *kwemaną | Proto-Germanic | to come
    cuman | Old English | to come
      come | English | to arrive
      become | English | to come about
      wilcuma | Old English | wished-for guest
        welcome | English | wished-for guest | It isn’t “well” plus “come”. It was wil-cuma, a guest somebody wished for, with the will of willing. Later people misheard it politely.
  venīre | Latin | to come
    ~venue | English | a coming
    ~avenue | English | a way to come to | “A way to come to” a house: the drive, with trees down both sides. Then New York had twelve of them and lived in the gaps.
    ~revenue | English | what comes back
    ~souvenir | English | what comes to mind | French for “to remember”: it comes up from below, sub-venire, into your mind. And then on to your fridge.
    ~event | English | what comes out
    ~invent | English | to come upon | “To come upon.” It was finding before it was making. In old churches, the Invention of the Cross is the day it was dug up.
    ~advent = adventure | English | a coming to
    ~prevent | English | to come before | Just “to come before”. An old prayer asks God to prevent us in all our doings, and means it kindly.
    ~convene = convention | English | to come together
    ~convent | English | a coming together
    ~convenient | English | coming together
    ~covenant | English | a coming together
    ~parvenu | English | one who has arrived
    ~intervene | English | to come between
    ~provenance | English | where it comes from
  βαίνω = baino | Ancient Greek | to go
    βάσις = basis | Ancient Greek | a step
      ~base = basis, basic, basement | English | a step
    ἀκροβάτης = akrobates | Ancient Greek | one who goes on tiptoe
      ~acrobat | English | tiptoe-goer | “One who goes on tiptoe”, or up high: the acro- of an acropolis, a city on a hilltop.
    διαβήτης = diabetes | Ancient Greek | a going through
      ~diabetes | English | a going through | “A going through”, also the Greek for a siphon. One ancient doctor wrote that the flesh seems to melt away into urine, and the patient never stops drinking.
    ἀμφίσβαινα = amphisbaina | Ancient Greek | going both ways
      ~amphisbaena | English | going both ways | A snake with a head at each end, so that it can “go both ways”. There are real ones, sort of: burrowing lizards with a tail that looks like a face.
    ~anabasis | English | a going up
+ venīre | English | misadventure, inventory, adventurer, eventual, conventional, contravene, circumvent, convenience, uneventful
+ βαίνω | English | acrobatics, hyperbaton
+ βάσις | English | abase, debase, baseless
! memory = remember, remind, memento, memorial, reminder | That’s what it’s for! But the word itself only describes a movement: something is on its way up.
! gift = present, fridge, magnet, shop, postcard | On the fridge, certainly. On the tree, no.
! go = walk, travel, trip, journey, vacation | The right idea. Now think of the same thing in Latin, or on tiptoe in Greek.
! vein = vain, venom, Venus, venison | It starts the same way, but nobody in it is moving.

# dungeon
? It was never under the castle. It was the tower of the man in charge, who was named for his house.
*dem- | PIE | to build; house
  *timrą | Proto-Germanic | building
    timber | Old English | building
      timber | English | building material | In Old English timber was the building, not the wood. Germans took it indoors: a Zimmer is a room, and a Zimmermann a carpenter. Bob Dylan was born one.
  domus | Latin | house
    ~dome | English | house | Italians called a cathedral the Lord’s house, duomo. Florence’s had such an astonishing lid that the word climbed up the outside and settled on the roof.
    domesticus | Latin | of the house
      ~domestic = domesticate | English | of the house
    ~domicile | English | dwelling
    ~major-domo = majordomo | English | chief of the house
  dominus | Latin | master of the house
    *dominiō | Vulgar Latin | lordship
      donjon | Old French | the lord’s tower
        ~dungeon = donjon | English | the lord’s tower | The best room in the castle! The donjon was the great tower where the lord lived. It was also the strongest place to lock people up, and you can guess which use people remembered.
    *dominiārium | Vulgar Latin | a lord’s power
      dangier | Old French | power
        ~danger | English | a lord’s power | Being in someone’s danger was being in his power: he could fine you, or worse. The risk came after the lord. Damage has leaned on it a bit as well.
    ~dominate = dominant, predominant | English | to lord it
    ~dominion = domain | English | lordship
    ~condominium = condo | English | joint lordship | A territory ruled by two countries at once. It took a property lawyer to see that this also described a apartment building in Florida.
    ~domino = dominoes | English | a master’s hood | A priest’s black hood, then a black carnival mask with two eye-holes. The game is perhaps named for it: white spots, black face. Or the winner shouted it.
    don | Spanish | sir
      ~don = Don | English | sir | The same little word for a Spanish gentleman, a Mafia boss and an Oxford professor. All of them were lords of the house.
    Dominicus | Late Latin | of the Lord
      ~Dominic = Dominican, Dominica | English | of the Lord | Born on a Sunday, perhaps. The Dominican friars enjoyed a pun on themselves: Domini canes, “the hounds of the Lord”. Look for the black and white dogs in their paintings.
    domina | Latin | lady of the house
      dame | French | lady
        ~dame | English | lady
        ~madam = madame, ma’am | English | my lady | Ma dame, “my lady”. It starts as mea domina, five syllables of Latin, and is now worn down to a single “’m”, as in “yes’m”.
        ~damsel = mademoiselle | English | little lady
      donna | Italian | lady
        ~Madonna | English | my lady
        ~prima donna | English | first lady
  δόμος = domos | Ancient Greek | house
    δεσπότης = despotes | Ancient Greek | master of the house
      ~despot | English | master of the house | House-master: the des- is “of the house” and the -pot is power, as in potent. Eastern bishops are still hailed as despota in church, quite kindly.
+ dominus | English | domineer, predominate, Domingo, demesne, duenna
+ domus | English | domal
! belladonna = bella donna | “Beautiful lady” is what people made of an older plant name, and then used its juice to widen their eyes, to match.
! tame = wild, untamed, domitable, indomitable, daunt | Very close, but it’s a twin root, “to tame”. Scholars have argued for a century over whether it belongs in the house.
! doom = Domesday, doomed | That’s “a judgment”, from do. The Domesday Book was the book of judgment day.
! damage = damn, condemn, indemnity | Those are Latin damnum, “loss”. It did push a word on this tree in its own direction, though.
! house = home, Haus, huis | The right idea, but the English word has no certain relatives outside Germanic. How would a Roman say it?
! lord = master, king | That’s the right idea. But a lord was a “loaf-keeper”, Old English hlafweard, and master is Latin magister.
! tower = castle, prison, cell | That’s what it was: the lord’s great tower. Only later did it sink into the cellar.

# pony
? It isn’t a kind of horse so much as a size. The root is for whatever is little, young, or not enough.
*peh₂w- | PIE | small, few, young
  παῖς = pais, paidos | Ancient Greek | child
    παιδεία = paideia | Ancient Greek | upbringing
      ~encyclopaedia | Latin | all-round education
        ~encyclopédie | French | all-round knowledge
          ~encyclopedia = encyclopaedia, encyclopedic | English | all-round education | A typo. The Greek was two words, enkyklios paideia, an “all-round education”. A copyist ran them together, the Renaissance took it for a real word, and here we are.
    παιδαγωγός = paidagogos | Ancient Greek | child-leader
      ~pedagogue = pedagogy, pedagogical | English | child-leader | Not the teacher. In Athens the paidagogos was the slave who walked the boy to school, carried his things, and saw to it that he behaved.
    ~orthopedic = orthopaedic, orthopedics, orthopaedics | English | straight child | “Straight child”. Nicolas Andry, a French doctor, made it up in 1741 for a book on keeping children’s backs straight. His picture of a crooked tree tied to a post is still the surgeons’ badge.
    ~pediatrician = paediatrician, pediatrics, paediatrics, pediatric | English | child-healer
  *fawaz | Proto-Germanic | few
    fēaw = feaw | Old English | few
      few | English | not many | Latin p, English f: paucus and few are the same word, and so is the front of pauper. There were never many of them.
  paucus | Latin | few
    ~paucity | English | fewness
  pauper | Latin | earning little
    ~pauper | English | earning little
    ~poor = poverty | English | earning little | “Earning little”: Latin pauper has the pau- of paucus, few, at the front. English few is the same word again. It’s one family, and not a rich one.
  Paulus | Latin | small
    ~Paul = Paula, Pablo, Pavel | English | small | “Small”, so really a nickname, like Shorty. Paula, Pablo and Pavel are all the same joke. The apostle was Saul at home, and Paulus to the Romans.
  puer | Latin | boy
    ~puerile | English | boyish
  pullus | Latin | young animal
    ~poultry = pullet | English | chickens
    ~pony | English | little foal | Probably French poulenet, “little foal”, from the Latin for any young animal, which also gave us pullet and poultry. So a pony and a chicken are cousins, at least in the dictionary.
    ~pool | English | stakes in a game | The money kind, not the water kind. French poule is a hen. Players are said to have thrown things at one, and the winner took her home.
  putrá = putra | Sanskrit | son
    ~Rajput | English | king’s son
+ pool | English | carpool
! pupil = puppet, puberty, pupa | Latin pupus was a little boy, and pupa a girl or a doll. They could well be cousins, but nobody can prove it.
! child = children, kid, school, education, teach, learn, knowledge | You’re on to the second half! Now say it in Greek. Who looks after their health, or their lessons?
! horse = mare, saddle, colt, stable, gallop, stallion, ride, tail, Shetland | The right paddock. But the word only tells you how big it is.
! small = little, tiny, mini, short, young | That’s the meaning, on the nose. Now in Latin, and for chickens.
! foal = filly | Very possibly! The sounds match, f for p, and many books put them here. Others keep them apart, so they don’t count.
! phony = pond, bony | Just a rhyme, more or less.

# nirvana
? Somebody has put out a candle, with a puff.
*h₂weh₁- | PIE | to blow
  *windaz | Proto-Germanic | wind
    wind | Old English | wind
      wind | English | moving air | The English one. What puts out the candle in Sanskrit is the same thing that takes your umbrella.
      windwian | Old English | to fan grain
        winnow | English | to let the wind sort it | Toss the grain up, and the wind takes the chaff and leaves you the dinner. It’s just “to wind” something, in the blowing sense.
    vindr | Old Norse | wind
      vindauga | Old Norse | wind-eye
        ~window | English | wind-eye | A “wind-eye”: a Viking word for the hole in the wall that let smoke out and weather in. Glass came later.
  *wedrą | Proto-Germanic | weather
    weder | Old English | weather
      weather | English | what the wind brings | Old English weder was the air, a breeze or a storm, and it was mostly mentioned when it was bad. Sailors still weather one, if they’re lucky.
  *wēingijaz | Proto-Germanic | wing
    vængr | Old Norse | wing
      ~wing | English | what beats the air | Probably “the thing that beats the air”, from the same root as wind. It’s another gift from the Vikings. Before they came, English speakers said “feathers” and meant both.
  ventus | Latin | wind
    ~vent | English | to let the air out
    ventilāre | Latin | to fan
      ~ventilate = ventilation, ventilator | English | to fan | Latin for tossing grain in the air. Then you could toss a question about as well, and people did ventilate their grievances, long before there were windows that don’t open.
  vannus | Latin | winnowing basket
    ~fann | Old English | winnowing basket
      fan | English | a maker of wind | First a basket for tossing grain into the wind, Latin vannus, which is probably a cousin of wind itself. A football fan is another matter: that’s short for fanatic.
  nirvāṇa = nirvana, निर्वाण | Sanskrit | blown out
    ~nirvana | English | blown out | “Blown out”, the way you’d blow out a candle. What goes out is wanting, hating and fooling yourself. The puff that does it is the same one that’s in window.
+ fan | English | turbofan, fanlight, fantail, fan-belt, fanfold
! air = aria, aerial | Maybe! It could well be from the same root as half of this word. But dictionaries aren’t sure, so neither are we.
! fenestra = defenestrate, defenestration, fenêtre, Fenster, finestra, fenster | English said fenester too, from Latin fenestra, until the Vikings’ word blew it out. Not a relative, though.
! Buddha = Buddhism, karma, heaven, paradise, bliss, zen, peace, meditation, enlightenment, yoga | That’s where you’re heading. But the word describes what happens to a flame.
! nerve = nervous | It’s the end of those, in a way. No relation.
! Cobain = grunge, rock, band, teen spirit | He said he wanted a name that was beautiful, not rude and angry. So do we. Think of moving air.
! veil = vanish, vanity, vain, van | No. Nothing’s blowing in there.

# scandal
? A Greek trap that springs. The root is about jumping, and it goes up and down a ladder.
*skend- | PIE | to jump, to climb
  σκάνδαλον = skandalon | Ancient Greek | trap, stumbling block
    scandalum | Late Latin | stumbling block
      ~scandal | English | stumbling block | The trigger of a trap, the bit that jumps up when you touch it. The Bible used it for anything that trips people up. The newspapers found a wider use.
      esclandre | Old French | scandal
        ~slander | English | stumbling block | It’s scandal again, after a rough time in medieval France. One of them you do, the other is done to you.
  scandere | Latin | to climb
    ~scan | English | to climb | To beat out a line of verse, lifting your foot and putting it down. Then to go through it closely. Then to glance over it quickly, which is the opposite.
    ~ascend = ascent, ascension | English | to climb up
    ~descend = descent | English | to climb down
      descendant | English | one who comes down from
    ~transcend | English | to climb across
    ~condescend | English | to climb down to someone | “To climb down to” somebody’s level. It was a compliment once. In Jane Austen, Mr. Collins can’t praise Lady Catherine’s enough.
    scālae = scala | Latin | ladder
      ~scale | English | ladder | A ladder of notes, or of miles on a map, or a thing to do to a wall. The ones on a fish, and the ones you stand on in the bathroom, are a different word: shells.
      ~escalator | English | moving ladder | A brand name, shown off in Paris in 1900. The verb escalate came afterward, from the machine: to go up without any effort and without being able to stop.
        escalate | English | to go up like an escalator
      ~escalade | English | climbing with ladders | Storming a castle with ladders. It’s also a very large Cadillac, for those who’d rather arrive at the castle by the front door.
      ~echelon | English | rung | French for the “rung” of a ladder. Troops or planes in echelon are placed like steps, each a little behind and to the side.
+ scandere | English | scansion, scanner
! gossip = rumor, rumour, shame, libel | It’s what comes after. The word begins with something you step on.
! sandal = vandal, sandalwood | It rhymes, and you may well trip over one. No relation.
! candle = candid, candidate | Take the s off and you get Latin “to shine”. A different family, though it does go well with this one.

# fashion
? It was first a way of making something. The root is one of the busiest there is: to put a thing down, and so to get it made.
*dʰeh₁- | PIE | to put, to set
  *dōmaz | Proto-Germanic | judgment
    dōm | Old English | law, judgment
      doom | English | judgment | Just a law, something “set down”, good or bad. But the judgment everyone thought about was the last one, on Doomsday, and the word has been gloomy ever since.
        doomscroll | English | judgment on a torn strip | To read one bad headline after another in bed, thumb going, eyes burning. It took off in the spring of 2020, when there was plenty to read.
      cynedōm | Old English | royal power
        kingdom | English | a king’s law
    dēman | Old English | to judge
      deem | English | to judge
    дума = duma | Russian | thought, council
      ~Duma | English | council | Russia’s parliament. Slavic probably borrowed the Germanic word for a judgment, doom, very long ago, and made “thought” out of it, and then “council”.
  *dōną | Proto-Germanic | to do
    dōn | Old English | to do
      do | English | to put into action | It’s the root itself with hardly anything on it: to put, and so to act. From here to Parisian shops and Italian carnivals it’s one verb, dressed up.
        don | English | to do on | Do on your hat, do off your boots: don and doff. The fire you do out, or dout, if you live in the right village.
        doff | English | to do off
    dǣd | Old English | deed
      deed | English | a thing done
  facere = facio | Latin | to make, to do
    factum | Latin | a thing done
      ~fact | English | a thing done | “A thing done.” For a long time it meant a deed, usually a wicked one. An accessory after the fact still helped after the crime.
      ~feat | English | a thing done
    factiō | Latin | a making
      ~faction | English | a making
      ~fashion | English | a making | The same word as faction, by way of France. Both are people doing the same thing at the same time so as not to be mistaken for the others.
    ~factory | English | making place
    ~facile | English | easy to do
    ~difficult | English | not easy to do
    ~defect | English | an undoing
    ~infect | English | to put in
    ~perfect | English | done through
    ~confetti | English | sweets | Sugared almonds, thrown at Italian carnivals. Then plaster pellets, because they were cheaper. Then paper, because people complained. Confectionery is the part you can still eat.
    ~affair | English | to do
    ~forfeit | English | done outside
    ~hacienda | English | things to be done | Spanish for “things to be done”, from Latin facienda. The farm is named after the list of chores.
    ~benefit | English | well done
  τίθημι = tithemi | Ancient Greek | to put
    θέσις = thesis | Ancient Greek | a putting
      ~thesis | English | a thing put forward
      ~hypothesis | English | a putting under
      ~parenthesis | English | a putting in beside
      ~synthesis | English | a putting together
    θέμα = thema | Ancient Greek | a thing put down
      ~theme | English | a thing put down
    ἀνάθεμα = anathema | Ancient Greek | a thing set up
      ~anathema | English | set up for the gods | An offering, “set up” in a temple. Then one given over to be destroyed. Then simply the thing you can’t stand, like cilantro.
    ἀποθήκη = apotheke | Ancient Greek | storehouse
      apothēca | Latin | storehouse
        ~apothecary | English | keeper of a storehouse
        ~boutique | English | storehouse | Greek apotheke, a storehouse, knocked its head off on the way west. It opened in Paris as a boutique and in Spain, then New York, as a bodega.
        ~bodega | English | storehouse
+ facere | English | fashionable, effect, affect, sufficient, efficient, profit, defeat, counterfeit, facsimile, faculty, satisfy, magnificent, feature, manufacture, artifact
! style = clothes, dress, vogue, trend, chic, clothing, model, mode | That’s what it’s about now. Think of it as a way of making things.
! face = facial, facet, surface | Quite possibly! Latin facies may be the “make” of a person. But not everyone agrees, so it doesn’t count here.
! passion = ration, cushion | It rhymes, and that’s all.

# waltz
? One, two, three, and round you go. The root is about turning and rolling.
*welH- | PIE | to turn, to roll
  ἕλιξ = helix, helikos | Ancient Greek | something twisted
    ~hélicoptère | French | spiral wing
      ~helicopter | English | spiral wing | “Spiral wing”: helix + pteron. A French coin collector coined it in 1861, long before anyone left the ground in one. English cut it in the wrong place, and got copters and helipads.
      ~quadcopter = copter, helipad, heliport, gyrocopter | English | four-something | A word built on a mistake. The joint in helicopter is helico-pter, but people heard heli-copter, and now there are quadcopters, with a beheaded spiral stuck to a wing.
    ~helix = helical, helices | English | a twist | DNA is two of them, and nothing to do with the sun. You have one on each side of your head as well: it’s the curled rim of your ear.
    ~Helicobacter | English | twisted rod | The corkscrew germ behind most stomach ulcers. Hardly anyone believed it, so in 1984 the doctor Barry Marshall drank some, fell ill, and in the end got a Nobel Prize.
  volvere = volvo | Latin | to roll
    volūmen | Latin | a roll
      ~volume | English | a roll | A scroll: a thing you roll up. A big book had a big volume, so it came to mean size, and only after that how loud the neighbors are.
    ~revolve = revolver, revolution | English | to roll back
    ~evolve = evolution | English | to unroll | “To unroll”, like a scroll. Darwin hardly touched the word: in the first edition of On the Origin of Species, its one appearance is the very last word, “evolved”.
    ~involve | English | to roll up in
    ~revolt | English | to turn back
    *volta | Vulgar Latin | a turn
      ~vault | English | a turned roof
  valva | Latin | leaf of a door
    ~valve | English | leaf of a door
  *walwijaną | Proto-Germanic | to roll
    wealwian | Old English | to roll
      wallow | English | to roll about
  *waltaną | Proto-Germanic | to roll over
    walzan | Old High German | to turn
      Walzer | German | turning dance
        ~waltz | English | turning dance | It means “turning”. In 1816 The Times was shocked to find this “indecent foreign dance” at the English court, and warned every parent against it. The dancers held each other.
  *walkaną | Proto-Germanic | to roll, to toss
    wealcan | Old English | to roll, to toss
      walk | English | to roll along | In Old English it meant “to roll and toss”, and it was often the sea that did it. Then it meant wandering about, and only later just going on foot.
+ volvere | English | convolution, convoluted, devolve, voluble
! willow | It bends and twists, and some scholars do put it on this tree. Others aren’t so sure.
! heliotrope = helium, helios, heliocentric, sun | That helio- is the sun. This tree doesn’t shine. It turns.
! dance = ballroom, polka, tango, Vienna, Strauss, ball, partner | That’s where you do it. What are your feet doing?
! wall = Walter, Wales, waist | It stands still, which is the last thing this tree does.
! turn = spin, twirl, round, rotate, roll, circle | That’s the meaning exactly. Now think of things you roll up, like a scroll.
! whirl = world, whorl | So near! But that’s a different old verb for going round.

# bugle
? It was named after the animal it was cut from. Look for it in fields, on menus, and in the middle of Istanbul.
*gʷṓws | PIE | cow
  *kūz | Proto-Germanic | cow
    cū | Old English | cow
      cow | English | the animal | English cow and French boeuf are the same word, which takes some believing. The old sound was gw-: some peoples kept the g end of it, some the w, and Latin turned it into b.
      kine | English | cows
  bōs = bovis, bovem | Latin | ox
    boef | Old French | ox
      ~beef | English | ox meat | In the field it was an English cow; on the table it was Norman French boeuf. The same with sheep and mutton, pig and pork. You can tell who did the farming and who did the eating.
    būculus | Latin | young ox
      ~bugle | English | young ox | A young bull. The instrument was a bugle-horn, made from one, and then somebody dropped the horn and kept the animal.
    bovīnus | Latin | of cattle
      ~bovine | English | of cattle
  βοῦς = bous | Ancient Greek | ox, cow
    βούτυρον = boutyron | Ancient Greek | cow-cheese
      būtȳrum | Latin | butter
        ~butere | Old English | butter
          butter = buttery | English | cow-cheese | “Cow-cheese”. Greeks and Romans cooked in olive oil and thought butter was something northern barbarians ate, or rubbed in their hair. They used it as ointment.
    βουλιμία = boulimia | Ancient Greek | ox-hunger
      ~bulimia | English | ox-hunger | “Ox-hunger”: hungry enough to eat an ox, or as hungry as one. It was the Greek army’s word for men who dropped from lack of food in the snow.
    βούβαλος = boubalos | Ancient Greek | wild ox
      ~buffalo | English | wild ox | First a Greek word for an antelope. It’s since been used for Asian buffalo, African buffalo and American bison, and, as “buff”, for their yellow leather and for fans of anything.
    Βόσπορος = bosporos | Ancient Greek | ox-ford
      ~Bosporus = Bosphorus | English | ox-ford | “Ox-ford.” Zeus turned his girlfriend Io into a cow, and she swam across here to get away from a gadfly. So Istanbul stands on the Greek Oxford.
    ἑκατόμβη = hekatombe | Ancient Greek | a hundred oxen
      ~hecatomb | English | a hundred oxen | A sacrifice of a hundred oxen. Homer’s heroes offer them constantly, though a dozen often seems to have done. Word got round among the gods, or it didn’t.
    βουστροφηδόν = boustrophedon | Ancient Greek | as the ox turns
      ~boustrophedon | English | as the ox turns | Writing that goes left to right, then right to left, like an ox plowing a field. Early Greek did it. So does a lawnmower, and an inkjet printer.
    Βουκέφαλος = boukephalos | Ancient Greek | ox-head
      ~Bucephalus | English | ox-head
    ~bucolic | English | of cowherds
  gáu = go, gaus | Sanskrit | cow
    gāy = gaay, gai, गाय | Hindi | cow
      nīlgāy = nilgay, नीलगाय | Hindi | blue cow
        ~nilgai | English | blue cow | “Blue cow”. It’s an antelope, and more gray than blue, but the name has helped it: nobody in India wants to harm anything called a cow.
    gorakṣa = goraksha | Sanskrit | cow-protector
      ~Gurkha = Gorkha | English | cow-protector | “Cow-protector”, from a Hindu saint, Gorakhnath, whose town gave its name to the kingdom and its soldiers. The knife they’re known for isn’t for the cows.
! vaca = vache, vaccine, vacca, vaquero, buckaroo, vaccination | That’s from some other field. Nobody knows which.
! bulldoze = bull, bulldozer, bullock, ox, oxen | Not this bull, nor ox. Both are separate old words.
! taurus = toro, taureau, Stier | He has a name of his own, shared with Semitic languages. This tree is about the other half of the herd.
! trumpet = horn, brass, trombone, army, music, reveille, sound | That’s the tune. Who carried it on its head?
! bug = beagle, bagel, bungle, boggle | Only a few letters shared. There’s nothing on four legs in there. Well, one of them has.
! cheese = milk | It goes with one of the answers, and it’s hidden in one too. But it’s a word of its own.

# bus
? It’s only the tail end of a Latin word, and it means “for everybody”. The root is about getting things done.
*h₃ep- | PIE | to work, to produce
  omnis | Latin | all, every
    omnibus | Latin | for all
      ~omnibus | English | for all | “For all.” The first were horse-drawn, in Nantes in the 1820s. People liked to say it was because they stopped outside a hatter called Omnès: Omnès Omnibus.
        bus | English | the end of a Latin word | Nothing but an ending. It’s as if we called it a “-fore-all” and then just an “-all”. No other vehicle is named after a case of the Latin plural.
          minibus | English | little bus
        busboy | English | omnibus-boy | He has nothing to do with driving. An omnibus was also a waiter’s helper, a boy who did everything, for everybody.
    ~omnivore = omnivorous | English | eater of all
    ~omnipotent | English | able to do all
    ~omniscient | English | knowing all
  opus = opera, operis | Latin | a work
    ~opera | English | works | It’s simply “works”, or work. Everything else, the furs, the death by dagger and the twelve curtain calls, we added.
    ~operate = operation, operator, cooperate | English | to work
    ~opus | English | a work
    ~oeuvre | English | a life’s work
    manūoperāre | Medieval Latin | to work by hand
      ~maneuver = manoeuvre | English | hand-work
      ~manure | English | to work by hand | “To work by hand.” You manured a field by digging it. People used the word for the thing you dug in because it was nicer than the old one.
    ūre | Old French | work, habit
      inure | English | to put to work | To get used to something by doing it: in ure meant “in practice”, from opera, work. One gets inured to early trains.
    officium | Latin | work-doing, duty
      ~office = officer, official | English | work-doing | Opi-ficium, “work-doing”: a duty. Then the place where it’s done. Then the place where people talk about it.
      ~officious | English | dutiful
  ops | Latin | wealth, power
    ~opulent = opulence | English | rich
    cōpia | Latin | plenty
      ~copious | English | plentiful
      ~copy | English | plenty | “Plenty.” If you copy something, there’s more of it. Monks did it one letter at a time, and complained in the margins about the cold.
      ~cornucopia | English | horn of plenty
    optimus | Latin | best
      ~optimum = optimal, optimize, optimise | English | the best
      ~optimist = optimism, optimistic | English | one who expects the best | Coined to tease Leibniz, who said that this is the best, optimus, of all possible worlds. Voltaire wrote Candide to check.
/ omni- | omnis | omniv*, omnip*, omnisc*, omnib*
+ opus | English | cooperation, operative, operand, magnum-opus, co-op, hors-d'oeuvre, inoperable
+ cōpia | English | copyright, photocopy, copier, copycat
! business = busy, busybody, busyness | So close, and not it at all. That’s Old English bisig, and nobody knows where that came from.
! rebus = syllabus, incubus, Columbus, nimbus, abacus | Well spotted. A rebus has the very same ending, “by things”. It’s a relative by its tail only.
! train = car, coach, tram, truck, taxi, vehicle, driver, ticket | It’s on the road all right. But the word isn’t about wheels, it’s about passengers.

# vegan
? Cut out of the middle of a longer word for someone who won’t eat meat. Further back it’s all about being full of life.
*weǵ- | PIE | to be lively, awake
  vegetus | Latin | lively
    vegetābilis | Late Latin | able to live and grow
      ~vegetable | English | full of life | “Full of life”, from the same root as wide awake. Then someone lay on a couch for a week, and the word changed sides.
        vegetarian | English | plant-eater
          vegan | English | the beginning and end of vegetarian | Donald Watson and friends made it in 1944 from the beginning and the end of vegetarian. Other ideas were dairyban, vitan and benevore.
    ~vegetate | English | to grow | It meant “to grow, to flourish”. It still does, if you’re a turnip.
  vigor | Latin | liveliness
    ~vigor = vigour, vigorous | English | liveliness
    ~invigorate | English | to liven up
  vigil | Latin | awake
    ~vigil | English | a staying awake | A night spent awake on purpose, before a feast day or before a knight got his sword.
    ~vigilant | English | awake
    ~vigilante | English | watchman | Spanish for “watchman”. American towns without a sheriff organized their own, and some of those didn’t wait for a judge either.
    veiller | French | to watch
      ~surveillance | English | a watching over | Sur-veiller, “to watch over”. During the French Revolution, the committees of surveillance kept an eye on the neighbors. You know the rest.
      ~reveille | English | wake up! | French réveillez, “wake up!” It’s an order, played on a bugle, and it’s the only French word that all soldiers hate.
  *wakaną | Proto-Germanic | to be awake
    wacan | Old English | to wake
      wake = awake, waken, awaken | English | to be awake | The party round the coffin is a night spent awake beside the dead. The wake behind a ship is somebody else: a hole in the ice, from Old Norse.
    wæċċan | Old English | to stay awake
      watch | English | to stay awake | The watch on your wrist is named after men who stayed up all night. A watch was a guard’s turn of duty, and then the thing that told him it was over.
    *wahtwō | Proto-Germanic | a guard
      waitier | Old French | to keep guard
        ~wait | English | to keep guard | To wait was to watch, like a sentinel. You can still lie in wait. The one at your table is watching too, in theory.
      ~bivouac | English | extra night-watch | Swiss German Biwacht, the citizens who turned out to help the night guard. They slept, when they slept, under the stars.
+ vigil | English | vigilance, surveil, surveille
+ vegetus | English | vegetation
! week = weak, weekend | Sounds just like one of them. It isn’t.
! plant = salad, tofu, cabbage, carrot | On the plate, yes. Think about sleep instead, and not getting any.
! meat = dairy, milk, egg, cheese | Not on this menu.

# nemesis
? A goddess who makes sure that everyone gets what’s coming to them, and no more. The root is about sharing out, and about taking.
*nem- | PIE | to share out, to take
  νόμος = nomos | Ancient Greek | law, custom
    οἰκονομία = oikonomia | Ancient Greek | household management
      ~economy = economics, economic, economical | English | housekeeping | “Housekeeping.” It was about jars of oil and who was minding the goats. Only in the 1600s did people begin to speak of a whole country as one large, badly run home.
    ~astronomy | English | law of the stars
    ~autonomy | English | one’s own law | “One’s own law.” A Greek city had it until the Romans arrived. A teenager is promised it, some time next year.
    ~metronome | English | measure-law | The “law of the beat”. Johann Maelzel patented it in 1815, and Beethoven used it at once. The idea was another man’s, Winkel’s, who has been a beat behind ever since.
    ~gastronomy | English | law of the stomach | “The law of the stomach”, from the title of a French poem of 1801. France has been enforcing it since.
    ~antinomy | English | law against law
    νόμισμα = nomisma | Ancient Greek | what is customary, a coin
      ~numismatic = numismatist | English | of coins | Greek nomisma, a coin. Aristotle explains it: money is worth something only because we have all agreed on it, by nomos, law and custom. That’s still how it works.
  νέμεσις = nemesis | Ancient Greek | what is dealt out
    ~nemesis | English | what is dealt out | The goddess who “deals out” what you deserve, mostly when things are going a little too well. She wasn’t your enemy. She was your accountant.
  νομάς = nomas | Ancient Greek | wandering for pasture
    ~nomad = nomadic | English | wanderer for pasture | Greek for someone who lets his flocks graze, and so moves on when the grass does. It had nothing to do with laptops.
  numerus | Latin | number
    ~number = numeral, numerous, numerical | English | what is dealt out
  *nemaną | Proto-Germanic | to take
    niman | Old English | to take
      numb | English | taken | “Taken.” The feeling has been taken from your foot. The b was never said by anyone. Somebody just thought it looked nice.
      nimble | English | quick to take | “Quick to take”: light-fingered at first, then light on your feet. Shakespeare’s thieves are nimble. So is Jack.
+ numerus | English | enumerate, innumerable, supernumerary
+ νόμος | English | autonomous, taxonomy, agronomy, Deuteronomy
! name = nominal, anonymous, nominate, noun | Right letters, wrong family. This half is about sharing things out.
! money = cash, finance, bank, budget, market | That’s what it’s about now. It began at home, with the laundry.
! enemy = rival, foe, opponent, Batman, archenemy | That’s what she has turned into. She used to be in charge of fair shares.
! revenge = vengeance, justice, punishment, fate, karma, goddess | That’s the job description. Look for other things that get counted or handed out.
! Nemo = nobody | Latin for “no one”. He’s hiding from a different goddess.
! amnesia = amnesty | You’ve forgotten: that’s the mind. It only sounds as if she’s in there.

# pioneer
? A soldier with a shovel, who didn’t have a horse. So how did he get there?
*pṓds | PIE | foot
  pā = pa, پا | Persian | leg, foot
    pāy-jāma = payjama, پیژامه | Persian | leg garment
      ~pajamas = pyjamas, pajama, pyjama, pjs, jammies | English | leg garment | Persian for “leg garment”: loose trousers that the British met in India, and took to bed. Before that a gentleman slept in a long shirt.
  *fōts | Proto-Germanic | foot
    fōt = fot | Old English | foot
      foot = feet | English | what you stand on
    *feterō | Proto-Germanic | foot-chain
      feter | Old English | foot-chain
        fetter | English | foot-chain
    ~fetlock | English | hair at the foot
  pēs = pedis, pedem | Latin | foot
    pié de grue = pied de grue | Old French | crane’s foot
      ~pedigree | English | crane’s foot | “Crane’s foot”. The three thin lines that old family trees used to show children branching from a parent looked like a bird’s footprint. This game draws them too.
    avantpié | Old French | front of the foot
      ~vamp | English | front of the foot | The front part of a shoe. Cobblers “vamped up” old shoes with new fronts, and pianists patched up an accompaniment the same way. The seductive vamp is just short for vampire.
    pedālis | Latin | of the foot
      ~pedal | English | of the foot
    pedester | Latin | on foot
      ~pedestrian | English | on foot | It means “on foot”, and so also “dull”: Romans used the same word for prose, which walks, while poetry rides.
    pedō | Late Latin | foot soldier
      ~pawn | English | foot soldier
      ~pioneer | English | foot soldier | A foot soldier with a shovel. Pioneers marched ahead of the army to dig and clear the road. Same word as the pawn in chess, which also goes first and also doesn’t usually come back.
      ~peon | English | foot soldier
    impedīre | Latin | to shackle the feet
      ~impede | English | to shackle the feet
    impedicāre | Late Latin | to fetter
      ~impeach | English | to fetter | No peaches. It’s im-pedicare, “to catch by the feet”. An impeached president has, etymologically, been tripped up.
    expedīre | Latin | to free the feet
      ~expedite = expedition | English | to free the feet
    ~centipede = millipede | English | hundred-foot
    ~pedestal | English | foot of the stand
  πούς = pous, podos | Ancient Greek | foot
    πόδιον = podion | Ancient Greek | little foot
      podium | Latin | raised place
        ~podium | English | little foot
        ~pew | English | little foot | It’s podium, worn down. In a Roman theater the podium was the raised front row for important people, and so was a pew in church.
    ὀκτώπους = oktopous | Ancient Greek | eight-foot
      ~octopus | English | eight-foot | “Eight-foot”, in Greek. That’s why octopi is wrong: it treats a Greek foot as a Latin noun. Say octopuses, or octopodes, if you’d like to be left alone at parties.
    Οἰδίπους = oidipous | Ancient Greek | swollen-foot
      ~Oedipus | English | swollen-foot | “Swollen-foot”. His parents pinned his ankles and left him on a mountain. The answer to the Sphinx’s riddle, four feet, two feet, three feet, was about feet as well.
    ἀντίποδες = antipodes | Ancient Greek | opposite-footed
      ~antipodes | English | opposite-footed | The people whose feet are opposite yours, sole to sole through the globe. Medieval scholars argued hotly about whether they could exist. Australians have settled it.
    πολύπους = polypous | Ancient Greek | many-footed
      ~polyp | English | many-footed
    τράπεζα = trapeza | Ancient Greek | four-foot, table
      ~trapeze | English | little table
    ~platypus | English | flat-foot
    ~podiatrist | English | foot doctor
    ~tripod | English | three feet
  πηδόν = pedon | Ancient Greek | oar blade
    ~pilot | English | steersman | From a word for an oar: the foot of a boat. A pilot was the man at the steering oar for centuries before anybody flew.
! pediatrician = pedagogue, pediatrics, encyclopedia, pedantic, pedant | Wrong ped-, easily done. Those have Greek pais, “child”. This one is something lower down.
! first = explorer, wagon, frontier, settler, leader, early, new | That’s where he ended up: out in front. The word only says how he traveled.
! pie = pine, peony, pi | It starts the same way, but there’s no soldier in it.
! soldier = army, infantry, troops, march, shovel | Yes, the kind without a horse. What was he standing on?

# courage
? The French thought you kept it in your chest.
*ḱérd- | PIE | heart
  *hertô | Proto-Germanic | heart
    heorte | Old English | heart
      heart = hearty | English | what beats
  cor = cordis | Latin | heart
    *corāticum | Vulgar Latin | heart-stuff
      corage | Old French | heart, spirit
        ~courage | English | heart | Heart, and whatever is in it. Chaucer’s courage could be love, or anger, or simply a mood. Only later did it settle on the one that gets you up on the high board.
    cordiālis | Latin | of the heart
      ~cordial | English | of the heart | A drink to warm the heart, meant medically: cordials were heart medicine. That’s why a friendly handshake and a bottle of blackcurrant syrup share a word.
    recordārī | Latin | to call back to the heart
      ~record | English | to call back to the heart | To have it by heart, literally: re-cord. For the Romans, memory lived in the chest. Every vinyl record is a thing learned by heart.
    concordia | Latin | hearts together
      ~concord = Concorde | English | hearts together
    ~discord | English | hearts apart
    *accordāre | Vulgar Latin | to bring heart to heart
      ~accord = according | English | heart to heart
        ~accordion | English | a squeezebox in tune | An accord is hearts agreeing, then notes agreeing. The inventor of the squeezebox patented it in Vienna in 1829 for playing whole chords with one finger.
    misericordia | Latin | pity
      ~misericord | English | pity | “A heart for the wretched.” It’s the ledge under a folding choir seat, so that tired monks could perch while looking as if they stood. It was also a dagger for putting knights out of their pain.
    ~encourage | English | to put heart in
  crēdere = credo | Latin | to put heart in
    ~credit | English | to trust | Latin credo, “I believe”, seems to be “I place my heart”. Sanskrit says the same thing with the same two roots. So a credit card is an act of faith, mostly the bank’s.
    ~creed = credo | English | I believe
    ~credible = incredible, credence | English | believable
    *crēdentāre | Vulgar Latin | to make believe
      granter | Old French | to promise
        ~grant | English | to promise | Creditors, credentials and grants: to grant was first to make someone believe you, so to promise. The c went soft and heavy on its way through France.
    mescreant | Old French | misbeliever
      ~miscreant | English | misbeliever | A “mis-believer”, what crusaders called the other side. It slid from heretic to villain, and now it mostly means whoever let down your tires.
  καρδία = kardia, cardia | Ancient Greek | heart
    ~cardiac | English | of the heart
    ~cardiology = cardiologist | English | heart study
    ~pericardium | English | around the heart
  croí | Irish | heart
    mo chroí | Irish | my heart
      ~machree | English | my heart | “My heart”, mo chroí, as spelled by English songwriters who were going by ear. Mother Machree is “mother, my heart”.
+ cor | English | cordate, cordially, discordant, concordance, precordial, courageous, discourage
+ crēdere | English | credential, incredulous, credulous, accredit, recreant, credenza, discredit
/ cardio- | καρδία | cardio, cardiolog*
! core = corps, corpse | It’s the middle of an apple, and it feels right, but nobody has been able to prove it.
! cardinal = cardigan, card | Cardinal is from a hinge, and cardigan from an earl.
! cord = chord, cordon | That’s Greek khorde, a gut string. The h in chord is a spelling accident.
! quarry = carnal | The hunter’s quarry was the dogs’ share, served up on the hide. The word is mostly “skin”, whatever else got mixed in.
! believe = belief, love | Believe belongs with love. What the Romans said instead, though, is on this tree.
! mercy = merci, merchant | That’s Latin merces, “wages”: what you’re owed, then what you’re spared.
`;

// Trees for the title screen. None of them may be about a puzzle word, or they'd give answers away.

export const DEMO = String.raw`

# wolf
*wĺ̥kʷos | PIE | wolf
  *wulfaz | Proto-Germanic
    wulf | Old English
      wolf | English
    wolf | Old High German
      Wolf | German
    ulfr | Old Norse
      ulv | Danish
  lupus | Latin
    lobo | Spanish
    loup | French
    lupo | Italian
  λύκος = lykos | Ancient Greek
  *vьlkъ | Proto-Slavic
    волк = volk | Russian
    wilk | Polish
  vilkas | Lithuanian

# eight
*oḱtṓw | PIE | eight
  *ahtōu | Proto-Germanic
    eahta | Old English
      eight | English
    ahto | Old High German
      acht | German
  octō | Latin
    ocho | Spanish
    huit | French
    otto | Italian
    ~October | English
  ὀκτώ = okto | Ancient Greek
    ~octopus | English | eight-foot
  *osmь | Proto-Slavic
    восемь = vosem | Russian
  aṣṭā́ | Sanskrit
    āṭh | Hindi

# daughter
*dʰugh₂tḗr | PIE | daughter
  *duhtēr | Proto-Germanic
    dohtor | Old English
      daughter | English
    tohter | Old High German
      Tochter | German
    dóttir | Old Norse
      dotter | Swedish
  θυγάτηρ = thygater | Ancient Greek
  *dъkti | Proto-Slavic
    дочь = doch | Russian
    dcera | Czech
  *dʰugHtā́ | Proto-Indo-Iranian
    duhitṛ́ | Sanskrit
    dokhtar | Persian
  duktė | Lithuanian

# ear
*h₂ṓws | PIE | ear
  *ausô | Proto-Germanic
    ēare | Old English
      ear | English
    ōra | Old High German
      Ohr | German
  auris | Latin
    auricula | Latin | little ear
      oreja | Spanish
      oreille | French
      orecchio | Italian
  οὖς = ous | Ancient Greek
  *uxo | Proto-Slavic
    ухо = ukho | Russian
  ausis | Lithuanian

# mead
*médʰu | PIE | honey
  *meduz | Proto-Germanic
    meodu | Old English
      mead | English
    metu | Old High German
      Met | German
  μέθυ = methy | Ancient Greek | wine
    ~amethyst | English | not drunk
  *medъ | Proto-Slavic
    мёд = myod | Russian | honey
    miód | Polish | honey
  mádhu | Sanskrit | honey
  medus | Latvian | honey

# night
*nókʷts | PIE | night
  *nahts | Proto-Germanic
    niht | Old English
      night | English
    naht | Old High German
      Nacht | German |
    nacht | Dutch |
    nátt | Old Norse
      natt | Swedish |
      natt | Norwegian |
      nat | Danish |
      nótt | Icelandic |
  nox = noctem | Latin |
    noche | Spanish |
    nuit | French |
    notte | Italian |
    noite | Portuguese |
    noapte | Romanian |
    nit | Catalan |
    nocturnus | Latin | of the night
      ~nocturnal | English |
      ~nocturne | French | night piece
    aequinoctium | Latin | equal night
      ~equinox | English | equal night
  νύξ = nyx, nix, nux | Ancient Greek |
    νύχτα = nychta, nihta, nixta, nykhta, nikhta | Greek |
  *noťь | Proto-Slavic
    ночь = noch, noč, noc | Russian |
    noc | Polish |
    noc | Czech |
    noć | Serbo-Croatian |
    ніч = nich | Ukrainian |
  *noxts | Proto-Celtic
    anocht | Irish | tonight
    nos | Welsh |
  naktis | Lithuanian |
  nakts | Latvian |
  nákt = nakta | Sanskrit |
  natë | Albanian |

# brother
*bʰréh₂tēr | PIE | brother
  *brōþēr | Proto-Germanic
    brōþor | Old English
      brother | English
    bruoder | Old High German
      Bruder | German |
    broer = broeder | Dutch |
    bróðir | Old Norse
      bror = broder | Swedish |
      bror = broder | Danish |
      bror | Norwegian |
      bróðir | Icelandic |
  frāter | Latin |
    frere | Old French
      frère | French |
      ~friar | English |
    frate | Italian | friar
      fratello | Italian |
    frate | Romanian |
    frāternus | Latin | brotherly
      ~fraternal | English |
    frāternitās | Latin | brotherhood
      ~fraternity | English |
  φράτηρ = phrater | Ancient Greek | clan member
  *bratrъ | Proto-Slavic
    брат = brat | Russian |
    brat | Polish |
    bratr | Czech |
    brat | Serbo-Croatian |
  *brātīr | Proto-Celtic
    bráthair = dearthair | Irish |
    brawd | Welsh |
  *bʰráHtā | Proto-Indo-Iranian
    bhrā́tṛ = bhrata, bhratar | Sanskrit |
      bhāī = bhai, भाई | Hindi |
    barādar = baradar, biradar, birader, bradar, برادر | Persian |
  brolis | Lithuanian |
  brālis | Latvian |
  ełbayr = yeghbayr, eghbayr, եղբայր | Armenian |

# seven
*septḿ̥ | PIE | seven
  *sebun | Proto-Germanic
    seofon | Old English
      seven | English
    sibun | Old High German
      sieben | German |
    zeven | Dutch |
    sjau | Old Norse
      sju | Swedish |
      syv | Danish |
      sju = syv | Norwegian |
      sjö | Icelandic |
  septem | Latin |
    siete | Spanish |
    sept | French |
    sette | Italian |
    sete | Portuguese |
    șapte | Romanian |
    set | Catalan |
    September | Latin | seventh month
      ~September | English | seventh month (of the Roman year)
  ἑπτά = hepta, epta | Ancient Greek |
    επτά = epta, efta, εφτά | Greek |
    ~heptagon | English |
  *sedmь | Proto-Slavic
    семь = sem | Russian |
    siedem | Polish |
    sedm | Czech |
    sedam | Serbo-Croatian |
  *sextam | Proto-Celtic
    seacht | Irish |
    saith | Welsh |
  *saptá | Proto-Indo-Iranian
    saptá = sapta | Sanskrit |
      sāt = saat, सात | Hindi |
    haft = هفت | Persian |
  septyni | Lithuanian |
  septiņi | Latvian |
  shtatë | Albanian |

# sun
*sóh₂wl̥ | PIE | sun
  *sunnǭ | Proto-Germanic
    sunne | Old English
      sun | English
    sunna | Old High German
      Sonne | German |
    zon | Dutch |
  *sōwulō | Proto-Germanic
    sól | Old Norse
      sol | Swedish |
      sol | Danish |
      sól | Icelandic |
  sōl | Latin |
    sol | Spanish |
    sol | Portuguese |
    sole | Italian |
    *soliculus | Vulgar Latin | little sun
      soleil | French |
    soare | Romanian |
    sōlāris | Latin | of the sun
      ~solar | English |
    sōlstitium | Latin | sun standing still
      ~solstice | English | sun standing still
  ἥλιος = helios, ilios | Ancient Greek |
    ήλιος = ilios, helios | Greek |
    ~helium | English |
  *sъlnьce | Proto-Slavic
    солнце = solntse, solnce, sontse, solntce | Russian |
    słońce | Polish |
    slunce | Czech |
    sunce | Serbo-Croatian |
  *sāwol | Proto-Celtic
    haul | Welsh |
  *súHar | Proto-Indo-Iranian
    sū́rya = surya | Sanskrit |
      sūraj = suraj, सूरज | Hindi |
    khorshid = khorshed, xorshid, خورشید | Persian |
  saulė | Lithuanian |
  saule | Latvian |

# tooth
*h₃dónts | PIE | tooth
  *tanþs | Proto-Germanic
    tōþ | Old English
      tooth | English
    zand | Old High German
      Zahn | German |
    tand | Dutch |
    tǫnn | Old Norse
      tand | Swedish |
      tand | Danish |
      tann | Norwegian |
      tönn | Icelandic |
    tūsc | Old English
      tusk | English |
  dēns = dentem, dentis | Latin |
    diente | Spanish |
    dent | French |
      ~dentiste | French | dentist
        ~dentist | English |
    dente | Italian |
    dente | Portuguese |
    dinte | Romanian |
    dent | Catalan |
    ~dental | English |
    dent-de-lion | Old French | lion's tooth
      ~dandelion | English | lion's tooth
    tridēns | Latin | three-toothed
      ~trident | English | three-toothed
  ὀδούς = odous, odontos | Ancient Greek |
    δόντι = donti, dondi | Greek |
    ~orthodontist = orthodontics | English |
    ~mastodon | English | breast-tooth
  *dantom | Proto-Celtic
    déad | Irish |
    dant | Welsh |
  *Hdánts | Proto-Indo-Iranian
    dánta | Sanskrit |
      dā̃t = daant, dant, daat, दाँत | Hindi |
    dandān = dandan, دندان | Persian |
  dantis | Lithuanian |
  atamn = ատամն | Armenian |

# nose
*néh₂s | PIE | nose
  *nusō | Proto-Germanic
    nosu | Old English
      nose | English
      nosþyrl | Old English | nose-hole
        nostril | English | nose-hole
    nasa | Old High German
      Nase | German |
    neus | Dutch |
    nǫs | Old Norse
      näsa | Swedish |
      næse | Danish |
      nese | Norwegian |
  nāsus | Latin |
    nez | French |
    naso | Italian |
    nas | Romanian |
    nas | Catalan |
    ~nasal | English |
  nārēs = naris | Latin | nostrils
    nariz | Spanish |
    nariz | Portuguese |
  *nosъ | Proto-Slavic
    нос = nos | Russian |
    nos | Polish |
    nos | Czech |
    nos | Serbo-Croatian |
  nā́sā = nasa, nas | Sanskrit |
  nosis | Lithuanian |
  nāss | Latvian | nostril

# snow
*snóygʷʰos | PIE | snow
  *snaiwaz | Proto-Germanic
    snāw | Old English
      snow | English
    snēo | Old High German
      Schnee | German |
    sneeuw | Dutch |
    snær | Old Norse
      snö | Swedish |
      sne | Danish |
      snø | Norwegian |
      snjór | Icelandic |
  nix = nivem, nivis | Latin |
    nieve | Spanish |
    *nivicāre | Vulgar Latin | to snow
      neige | French |
    neve | Italian |
    neve | Portuguese |
    neu | Catalan |
    nea | Romanian |
    nevada | Spanish | snow-covered
      ~Nevada | English | snow-covered
  νίφα = nifa, nipha | Ancient Greek |
  *sněgъ | Proto-Slavic
    снег = sneg | Russian |
    śnieg | Polish |
    sníh | Czech |
    snijeg = sneg | Serbo-Croatian |
    сніг = snih | Ukrainian |
  *snig- | Proto-Celtic
    sneachta | Irish |
  sniegas | Lithuanian |
  sniegs | Latvian |

# sweet
*swéh₂dus | PIE | sweet
  *swōtuz | Proto-Germanic
    swēte | Old English
      sweet | English
    suozi | Old High German
      süß = suess, süss | German |
    zoet | Dutch |
    sœtr | Old Norse
      söt | Swedish |
      sød | Danish |
      søt | Norwegian |
      sætur | Icelandic |
  suāvis | Latin | pleasant
    soave | Italian | gentle
    ~suave | Spanish | soft
    ~suave | French | mild
    ~suave | English |
  suādēre | Latin | to make pleasant, to urge
    ~persuade | English |
    ~dissuade | English |
  ἡδύς = hedys, hedus, idys | Ancient Greek |
    ἡδονή = hedone, hedoni, idoni | Ancient Greek | pleasure
      ~hedonism = hedonist, hedonistic | English |
  svādú = swadu | Sanskrit |
    ~svād = swad, svaad, swaad, स्वाद | Hindi | taste

# red
*h₁rewdʰ- | PIE | red
  *raudaz | Proto-Germanic
    rēad | Old English
      red | English
    rōt | Old High German
      rot | German |
    rood | Dutch |
    rauðr | Old Norse
      röd | Swedish |
      rød | Danish |
      rød | Norwegian |
      rauður | Icelandic |
  *rustaz | Proto-Germanic
    rūst | Old English
      rust | English |
    rost | Old High German
      Rost | German | rust
  ruber | Latin |
    rubeus | Latin | reddish
      rouge | French |
        ~rouge | English |
      rubio | Spanish | blond
      roig | Catalan |
    rubīnus | Medieval Latin | red stone
      ~ruby | English | red stone
    rubrīca | Latin | red chalk
      ~rubric | English | red heading
  russus | Latin |
    rosso | Italian |
    roux | French | red-haired
    russeus | Latin | reddish
      rojo | Spanish |
      roxo | Portuguese | purple
    ~russet | English |
  ἐρυθρός = erythros, eruthros | Ancient Greek |
    ~erythrocyte | English | red cell
  *rudъ | Proto-Slavic
    рыжий = ryzhiy, ryzhy, ryzhij, ryzhyy | Russian | red-haired
    rudy | Polish | red-haired
    rudý | Czech |
  *roudos | Proto-Celtic
    rua | Irish | red-haired
    rhudd | Welsh |
  raudonas | Lithuanian |
  ruds | Latvian | reddish brown
  rudhirá | Sanskrit |
`;

// The round that "How to play" goes through. What it says about these words is in text.js, under `learn`.

export const LEARN = String.raw`

# muscle
*múh₂s | PIE | mouse
  *mūs | Proto-Germanic | mouse
    mouse | English
  mūs | Latin | mouse
    mūsculus | Latin | little mouse
      ~muscle | English
      ~mussel | English
  mūṣ = moosh | Sanskrit | mouse
    muṣká = mushka | Sanskrit | testicle, little mouse
      mušk = mushk, مشک | Persian | musk
        ~musk | English
`;
