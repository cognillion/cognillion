// The word list. This is the file to edit when you want to add or fix words.
//
//   # eye                             starts a puzzle; the word the player is shown
//   ? The root sees. Look for {a hole in a wall = window} and {a spring flower = daisy}.
//                                     the hint. First what the root is about, which is in view while its meaning can't be
//                                     on the tree yet because it would give an answer away, then the
//                                     clues, each in braces with its answer. They open in this order,
//                                     the first with the bonus, and one more for each leaf that is lost in it. Each is shown by itself, with the start of its sentence:
//                                     "Look for a spring flower." has to read well
//   *h₃ekʷ- | PIE | to see            one word per line: form | language | meaning | card
//     oculus | Latin | eye            indent by two spaces to hang a word under its ancestor
//     ὤψ = ops | Ancient Greek | eye  after "=": how to say it, or other spellings the player may type
//     bœuf = “buf” | French | ox      in quotes after "=": how it sounds, where say.js gets it wrong
//       ~autopsy | English | ... | “Seeing for yourself”...   "~" marks a borrowing
//   + oculus | English | ocular       quick way to add more answers under a word already on the tree.
//                                     Write "ne (Latin)" if it has several words spelled ne, and "ocular/oculars" to
//                                     give the other forms of a new word
//   / dis- | *dwís | dismal*          a common prefix or suffix (see below)
//   ! widow | why not                 a tempting wrong answer, with something worth knowing about it
//   !! mono | why not // try Latin    the same for a false friend: it looks or sounds like family, and surely isn't.
//                                     The questions offer it as a wrong answer, and say why. After " // " comes what only helps
//                                     somebody who types; that is left out there. Every
//                                     puzzle needs two of these at least
//   ! light | not heavy | why not      a twin: spelled like a word on this tree but another word. It counts as the one on the tree
//                                     was meant (the tree's word, or this one). If both are on the tree, both count.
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
// Only English words are answers, and only single words: nobody should have to think of every phrase and saying that a
// word is part of. The others show how the English ones hang together, so a foreign word needs an English one somewhere
// below it. "*" marks a reconstructed form, which nobody wrote down.
// Meaning: keep it to a word or two, since a foreign word's meaning stands under it on the drawing. If it
// runs on, put the best part first and the rest after a comma, where it can be cut.
// Hints and notes must never contain an answer. The tests check this.
// Card: two or three sentences, shown when the word is found and after the round. A word with a card of its own is worth
// a bonus, and these are the ones on the whole tree after the round. Say so when scholars aren't sure.
// Every English word written here needs its year or its century in dates.js, and every tree its questions in questions.js.
// A "/" line is for a prefix or suffix so common that sharing it proves nothing: after "/ tri- | *tréyes | triple*",
// tricycle earns no points, as long as it's on the tree under *tréyes. The words at the end of the
// line count all the same; "triple*" means everything that starts with triple.
//
// Accents, capitals and punctuation are ignored when a guess is checked. Puzzles are served three a
// day, in the order they appear here. Add new ones at the end, then run tools/build_lexicon.py,
// which measures how common each word is and adds thousands of extra answers.
//
// The trees are simplified: many real intermediate stages are skipped.

export const WORDS = String.raw`

# king
? The root is about being born. Look for {a garden full of small children = kindergarten ~ nursery, preschool, playgroup, daycare}, {a spirit trapped in a lamp = genie ~ djinn, jinn}, and {a machine that pulls the seeds out of cotton = gin}.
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
!! genuflect = knee, diagonal | There’s a knee at the front of that one. Romans may have mixed up the two: a father is said to have put a newborn on his knee to show that it was his.
!! know = gnosis, cognition | Almost the same sounds, but a different root. You’re not the first to wonder.
!! juniper = Geneva, genever | That’s the drink! It’s Dutch genever, “juniper”.
! queen | Married into the king’s family, but not born to it: a very old word that meant simply “woman”.
! royal = reign, regal, rule, ruler, crown, throne, prince, monarch, rex, castle, duke | Right room in the palace. But Latin rex was someone who kept things straight. This one is here because of his parents.

# onion
? The root is the smallest number you can count to. Look for {a horse with a horn on its forehead = unicorn}, {a twelfth of a foot = inch}, {making your peace with God = atone ~ repent, reconcile, confess}, {a group of workers that can call a strike = union}, and {everything there is, stars and all = universe ~ cosmos}.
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
/ uni- | *óynos | unicorn*, unio*, unit*, uniqu*, univers*
!! mono = monologue, monopoly, monarch, monk, monocle, monotone, monogamy | Greek monos is the right number, but from a different root. // Try it in Latin.
! garlic = leek, shallot, chive, vegetable, tears, soup, peel, layer, cry | Into the pan with it. The word is about how many pieces it’s in.
!! ion = lion, million | It’s in there, letter by letter, and that’s all it is.
! pearl = bulb, round, single, whole | You must have read the old farmers. Now say “single” in Latin.
! two = three, first, number | You’ve started counting. Good. Go back by a step.

# journal
? The root is the bright sky, and what it brings you every morning. {A few gods live up there too = Jupiter}.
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
!! day = daily, days, Tag, dag, today | The most famous false friends in the language. The Latin for it looks like a twin, and isn’t related at all. The English word seems to come from one for burning.
!! devil = diabolic, diablo, diabolical | No god in the devil: Greek diabolos is “one who throws things across”, a slanderer.
!! theology = theos, atheist, theism, enthusiasm, atheism | It means “god”, and so does a Latin word that looks very like it. But the two aren’t related. Scholars were amazed as well.
! July = Julius, Julia, julio, juillet | Maybe! The month is named for Julius Caesar, and his name may mean “descended from the king of the gods”. That would put it here, but it’s only a theory.

# eye
? Look for {an eye in a wall = window}, {a flower that closes at dusk on the lawn = daisy}, and {a body cut open by doctors who want to look for themselves = autopsy ~ necropsy, postmortem, dissection}.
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
!! I = aye | It sounds just right. Nothing else about it does.
! lash = brow, lid, tear, iris, pupil, retina, blink, wink | All within half an inch of it. But not on this tree.
!! egg = egg on | Round and white, and from a bird’s root.

# yoga
? The root harnesses two animals side by side. English has its own version, and {an ox used to wear it = yoke}. Look for {a group of officers who have seized power = junta}, {the big vein in the neck that vampires go for = jugular}, {a duel on horseback with lances = joust}, and {an egg the moment after it is fertilized = zygote ~ embryo}.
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
!! yogurt = yoghurt | It’s in the same café, but that’s Turkish, “to thicken”.
! adjust = just, justice | That one’s mostly Latin iustus, “right”, though a word from this tree did lean on it.
! stretch = exercise, mat, pose, meditation | That’s how it looks from outside. From inside it’s about harnessing something.
!! yolk = yolks | The yellow of an egg, from Old English geolu, yellow. One letter makes all the difference.

# escape
? The root is something you wear over your shoulders. Look for {a friar’s hood floating on your coffee = cappuccino}, and {a small church, named after half a saint’s cloak = chapel}.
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
  ~chapeau = chapeaux | English | a hat | French for a hat, which began as the hood of a cloak. Cyclists say it to a rival who has ridden well, as if they had taken theirs off.
  ~chaperone = chaperon | English | hood | A hood. She covered up the young lady, just as a hood does, and had about as much conversation.
  cappuccio | Italian | hood
    ~capuchin | English | friar with a hood | Friars with a pointed hood. A brown monkey with a dark patch on its head reminded somebody of them.
    ~cappuccino | English | little hooded friar | The brown of a Capuchin friar’s robe, with milk in it. So there’s a hood in the name, and the foam has nothing to do with it.
  ~caparison | English | a horse’s cloak | A horse’s best clothes: the big embroidered cloth that it wore at a tournament, down to the knees.
  ~kepi | English | little cap | The flat-topped hat of the French Foreign Legion. They got it from the Swiss, Käppi, a little cap.
+ cappa | English | capelet, mobcap, madcap, ice-cap, kneecap, escapee, escapologist, inescapable
! capital = captain, chapter, chef, chief, cattle, decapitate, achieve, mischief | Latin caput, “head”. A hood does go on one, and the two may well be family. But nobody has proved it.
!! landscape = seascape, cityscape | Dutch landschap, with the -ship of friendship. Nobody is getting away in it.
! exit = leave, run, prison, jail, freedom, flee | That’s the idea. Now, what were you wearing?
! cloak = clock, coat, jacket | Yes! That’s what he’s left holding. Now say it in Latin.
! cope = copes, coped, coping | to manage | Plain English cope, to deal with something hard, from French couper, to strike: another word, spelled the same.
!! escalate = escalator | Latin scala, a ladder. A way up, not a way out.

# villain
? The root is a household and the houses around it. Look for {the running of a household’s money = economy ~ budget, housekeeping}, {a London district that ends in -wich = Greenwich ~ Woolwich, Dulwich}, and {the whole inhabited world = ecumenical ~ world, earth, globe}.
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
!! echo = eco-friendly | She was a nymph who pined away for Narcissus. Nothing left of her but the voice.
!! vile = vilify, revile, evil, vill | The French thought so too, and it made him worse. But Latin vilis was “cheap”, another word.
! hero = bad, crook, criminal, enemy, wicked, Joker | That’s his part in the film. Where did he live before that?
! farm = peasant, farmer, house, home, town, hamlet | You’re walking up to the door. Now in Latin, or in Greek.
!! violin = villi, villus | Vibrating strings, or very small hairs. Nobody lives there.

# feather
? The root flies, or rushes at something. Look for {what wrote most of the world’s books before ink came in tubes = pen ~ quill}, {a reptile with wings on its fingers = pterodactyl}, and {a hungry rush at your dinner = appetite ~ hunger, craving}.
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
!! pencil = pencils, penicillin | It’s Latin penicillus, a “little tail”, for a paintbrush. So is penicillin. // It isn’t a smaller version of what you’d think.
!! plume = plumage, pluma | That’s another family, related to fleece. // But it’s just the right idea.
! wing = wings, fly, flight | Pter means exactly that, but English wing comes from something like “to blow”. Its real English cousin is on every bird.
! hippopotamus = potamos, Mesopotamia | Perhaps! Greek potamos, river, may be “the rushing one”. Nobody’s sure.
!! father = leather, weather | It rhymes with one and looks like another. No.
! down = bird, quill, duck, goose, nest, pillow, boa, beak | All soft, and all from somewhere else.
! pen = pens | for animals | Plain English pen, a small yard for sheep or pigs: another word, spelled the same.

# monster
? The root is about what goes on in your head. Look for {the place where coins are struck = mint}, {the nine goddesses of the arts = muse}, and {an insect that seems to be praying = mantis}.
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
!! amuse = amusing, bemuse, amusement | It looks like the work of a Greek goddess, but it’s French for “to stand about gaping”.
! mathematics = math, maths | A good guess, but Greek manthanein, “to learn”, is usually given a root of its own.
! man = woman, human | People have tried: man, the thinking animal. Most dictionaries don’t dare.
!! moment = momento, momentum | Those are from Latin movere, to move. // But change the last few letters, and you may have something.
! show = shows | That’s what the Latin means, so you’re close. But the English word is another one, and once meant “to look”.
!! Minotaur | Every inch a monster, but the name is “the bull of Minos”: Minos plus taurus.
! memory = remember, memorial, commemorate, mémoire, memorable | It feels right, but most dictionaries give it a root of its own. A keepsake would be another matter.
! mint = mints | the herb | Plain English mint, the herb, from Latin mentha: another word, though the coin one is Latin too.

# soccer
? The root follows. Look for {the film that comes after the first one = sequel}, {a set of hotel rooms in a row = suite}, and {a servant who agrees with everything = obsequious ~ sycophant, lackey, flunky, toady}.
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
!! sock = socket, socks, suck | Worn for it, by everybody. It isn’t where it comes from.
!! rugby = rugger, cricket | The same students called that one rugger. It’s named after a school.
! sack = sucker, success, succeed | Those are all after something else.

# dress
? The root draws a straight line, and leads. Look for {the priest in charge of a parish = rector ~ vicar, pastor, parson, priest}, {a balloon you can steer = dirigible ~ blimp, zeppelin, airship}, and {the last bit of the gut = rectum ~ colon, anus}.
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
!! press = mattress, trespass, tress | It only rhymes.
! naked = undress, undressed | Getting out of one doesn’t get you off the tree. Try to think of things that are straight.
! straight = line, lead, leader, king, stretch, reach | That’s just what the root means. Now say it in Latin, or think of who sits on a throne.
! rail = rails | to complain | Plain English rail, to scold, from French railler, to tease: another word, spelled the same.
!! distress = stress | Latin stringere, to draw tight. Getting into one may cause it, but it’s another root.

# vodka
? The root is what comes out of the tap. Look for {a playful river animal = otter}, {the red pipe on a street corner that firefighters open = hydrant}, and {a clock that told the hours by dripping = clepsydra}.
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
!! aqua = agua, acqua, aquarium, aquatic, eau, aquavit, água, aqueduct | The Romans said that, yes, but it’s not this word. // The ancients had two: one for the stuff, and one, perhaps, for the stuff on the move.
! winter | Maybe “the rainy season”! It’s an old suggestion, but far from certain.
! votka | Close, but check the spelling.
!! wade = wading | It takes a pond or a puddle, but the root is about going: the same as in Latin vadere.

# true
? The root is wood that stands firm, like an oak. Look for {the nymph who lives inside one = dryad}, {the priests who knew the oaks = druid}, and {a promise to marry = betroth ~ engagement}.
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
!! through = threw | Only the sound. That’s a word for crossing over.
!! trunk = trunks | Latin truncus, lopped off: what’s left standing when the rest has been cut away.

# punch
? The root counts every digit on one hand. Look for {an Indian land of rivers = Punjab}, {the element that outranks the other four = quintessence ~ ether, aether}, and {a girl’s coming-of-age party in Mexico = quinceañera}.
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
!! punchline = puncture, point, pungent, puncheon, punctual, pinch | That’s the one that leaves a bruise or a hole, from Latin for “to prick”. // Put the kettle on and count again.
! drink = bowl, rum, party, lemon, sugar, brandy, cocktail | All very good things, and each of them is only one of the ingredients. How many were there?
!! Punchinello = puppet, Judy | Mr. Punch is an Italian, Pulcinella, perhaps a “little chick” for his nose. He’d enjoy a glass.

# restaurant
? The root is what your feet do when you aren’t walking. Look for {a horse kept for breeding = stallion ~ mare, sire}, {the day the sun seems to stop = solstice}, and {the doctor who delivers babies = obstetrician ~ midwife, gynecologist}.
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
!! star = stars, stare, start, Michelin | A place may have three of them. But they’re up in the sky, and the word is too.
!! rust = roast, rent, aunt | A few of the same letters, and nothing on its feet.
! foot = feet, leg, legs, upright, up, rise | The right end of the body. What do you do on them?
! rest = rests | to relax | Plain English rest, to lie quiet, from Old English ræst: another word, spelled the same.

# lunatic
? The root shines. Look for {a fallen angel who once carried it = Lucifer ~ Satan, devil}, {a wild cat with bright eyes = lynx ~ bobcat, ocelot, caracal}, and {a battle fought in a wet clearing in Belgium = Waterloo}.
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
!! lamp = lantern, lampoon | It has every right to be here, but Greek lampas comes from another root that also meant “to shine”.
!! luxury = luxurious, deluxe, luxe | Dazzling, but no. That’s Latin luxus, “excess”, which only looks like the word you’re thinking of.
!! moon = month | The right object but a different word. Moon belongs with month and measure: it was the sky’s clock.
! mad = crazy, insane, madness, asylum, maniac, wolf, werewolf | That’s the diagnosis. What did they say was the cause?
!! lunch = lump, lunge | Full, perhaps, but only of food.
! star = night, sky, sun, bright, shine, tide | Wonderfully close, in the sky. Latin had one word for all this brightness.
! light = lights | not heavy | Plain English light, the opposite of heavy: another word, though it is spelled the same.

# chess
? The root rules a kingdom. Look for {what you say when the king is under attack = check}, {the paper a bank pays out on = cheque}, and {the governor of an old Persian province = satrap}.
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
!! chest = cheese, chessman | Old English cest, a box, from Greek kistē. Any king in there is taking a nap.
! game = board, play, piece, move, player, clock, strategy, rules | Everything is on the table except the word you want. What do you say when he’s in danger?
!! Sheikh = sheik, shake | An Arabic word for an old man. The one on the board is Persian.

# zodiac
? The root is something animals have and stones don’t. Look for {a metal that runs like water = quicksilver ~ mercury}, {a snake that gives birth without laying eggs = viper ~ boa, anaconda, adder, rattlesnake}, and {the old Gaelic name for Scotland’s favorite spirit = usquebaugh}.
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
!! life = live, alive, Leben, living | Not related, oddly. English life is cousin to leave: what remains, what stays behind.
!! animal = animals | What most of the signs are! But an animal is a “breathing thing”, from Latin anima. A different way to be alive.

# corner
? The root grows in pairs on a bull’s head. {A snail seems to have them too = horn ~ antennae, tentacles, feelers}, {a creature nobody has ever seen has only one = unicorn}, and {a goat lends its name to a star sign = Capricorn}.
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
!! ginger | A famous trap. The Sanskrit looks as if it describes the shape of the root, and people believed it. But the word came from southern India, and the shape was read into it later.
! popcorn = maize, cornflakes, kernel, grain | That’s the kind you eat, and it meant “grain”. The kind on your toe is worth a thought.
!! crown = corona, coronation | Latin corona, a wreath, came from Greek, and from a different root. That one curves, and this one sticks out.
!! coroner = corona | He’s an officer of the Crown. That’s a curve, and this is a point.
! angle = edge, square, street, box, room | The right place to stand. Now, what would a goat call it?
!! coin = quoin, coign | Nice try! A quoin is a corner, and coin is the same word. But it’s Latin cuneus, a wedge.

# fairy
? The root speaks. Look for {a far-off voice in your pocket = telephone}, {a baby who can’t talk yet = infant ~ newborn}, and {something too holy to say out loud = ineffable ~ unspeakable, sacred}.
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
!! profane = fanatic | Latin fanum, “temple”, has another root. Profane is “outside the temple door”.
!! fair = fairness, fairly | The one who’s “fairest of them all” has an English word of her own. The ones with wings flew in from France.
!! ferry = ferries | One letter out. That’s a word for traveling.
! magic = wand, wings, elf, witch, pixie, spell, sprite | Right part of the woods. But think of speech, not of spells.

# quarantine
? The root is a number: count the legs under a table. Look for {two weeks of nights = fortnight}, {the blocks that fall in an old video game = Tetris}, and {the smallest coin England ever had = farthing ~ penny, halfpenny}.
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
!! quaint = queen, quiet, quit | Beware of q. This one came through French from Latin cognitus, “known”.
!! quay | Where the ships were kept waiting: from Gaulish, an enclosure. Only the q matches.

# nest
? The root is for taking the weight off your feet. Look for {a bishop’s great church = cathedral ~ minster}, {the black dust inside a chimney = soot ~ ash}, and {a gathering where the dead are called on = séance}.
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
!! site = situation, situated, situate, sitar | Latin situs, “left lying there”. Close, but that’s another root. And a sitar is Persian for “three strings”.
!! nexus = next, net, knit, neat | A different family. Those tie things together.
! city = citizen, civil, stand, squat, perch | Keep it simple. What does a hen do on her eggs?

# demon
? The root cuts things up and shares them out. Look for {a sickness that reaches all the people = epidemic ~ plague, pestilence}, {what the sea does twice a day = tide}, and {a room where everything is in its place = tidy}.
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
!! lemon = demean, demand, domain | It has most of the right letters. That’s all.
!! monster = demonstrate, demonstration, monstrous | The de- comes off there: those belong with Latin “to warn”.
! divide = slice, share, part, cut, piece, divine | That’s the very idea. Now what do we slice up every day, all day long?
!! damn = condemn, damage | He’d like you to think so. It’s Latin for a loss.

# shirt
? The root is what scissors do. Look for {a party before Lent when the meat is taken away = carnival}, {a flower named for the color of flesh = carnation}, and {the wrinkled outer layer of the brain = cortex}.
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
!! cut = cutting, scissors, knife, tailor, slice | Just what the root means! The word itself turned up late, and nobody knows from where.
!! shirk = shirker | Nobody’s sure where that one came from. It was probably avoiding the question.

# history
? The root sees, and so it knows. Look for {the god of the unseen underworld = Hades}, {a fortune-teller who sees clearly = clairvoyant ~ psychic, seer, medium}, and {the evil eye you turn on a neighbor’s luck = envy ~ jealousy}.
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
          ~history = historic, story, stories | English | finding out | An “inquiry”. Herodotus opened his book with it: here is what I found out by asking. He was asking people who had been there and seen it, which is what the root says.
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
!! herstory = his, hers, him | A good joke, but the his- has nothing to do with him.
!! hysteria = hysterical, hysterectomy | That’s hystera, “womb”. Greek doctors blamed wandering ones for nearly everything.
! witch | Surprisingly uncertain, unlike the Slavic ones.
! see = seen, sight, saw | You’re thinking the right way, but it’s a different root. It may be a cousin of sequel: following with your eyes. English has other words from this one.

# cursor
? The root runs. Look for {the money that runs from hand to hand = currency ~ cash}, {a raider of the Mediterranean = corsair ~ pirate, buccaneer}, and {a tusked sea animal of the Arctic = walrus}.
*ḱers- | PIE | to run
  currere = curro | Latin | to run
    currentia | Medieval Latin | a running
      ~currency | English | a running | Money is current when it runs from hand to hand. If everybody kept it under the mattress, it would stop being currency in every sense.
        cryptocurrency | English | hidden running | “Hidden running”: Greek for secret, Latin for run. The word turned up around 2009, with Bitcoin. Nobody has found out who hid behind the name Satoshi Nakamoto.
    ~current | English | running | What runs: in a river, in a wire, and in the news this week. Raisins are another matter. Those are from Corinth.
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
!! curse = cursed, curses | Easily muttered at one, but nobody knows where that comes from.
!! mouse = click, screen, pointer, arrow, computer, blink, type | It follows one about all day. The word is older than both.
! run = runner, running, race, fast, speed, messenger | That’s what it means! Now try it in Latin, or on four wheels.
!! curl = curve, curb | Round things. This tree only goes straight ahead.

# guru
? The root is hard to lift. English has it {in a solemn mood = grave}, {in what pulls apples down = gravity}, and {in a man’s low singing voice = baritone ~ bass}.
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
!! engrave = engraving, gravel, graveyard, groove | That’s to dig or scratch, a Germanic word. // It has landed on the same spelling as one you may be looking for.
! teacher = master, mentor, expert, yogi, coach | That’s who it is. But what does the word weigh?
! bar = barrier, barrister | Nobody knows where that one’s from. It isn’t from here, except on a weather map.
! grave = graves | where the dead lie | Plain English grave, a burial place, from Old English græf: another word, spelled the same.
!! goulash | Hungarian gulyás, a herdsman, and then his lunch.

# noun
? The root is what you’re called. Look for {a writer’s false one = pseudonym ~ alias}, {a letter with no signature = anonymous}, and {a word that sounds like what it means, like buzz = onomatopoeia}.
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
!! unanimous = animosity, animal, unanimity | Those have Latin animus, “spirit”. Unanimous is “of one mind”.
! moniker | It’s a mystery! Guesses include monk, monogram, and a joke in back slang.
!! enormous = normal, ominous | It sounds like a cousin and isn’t one.
! verb = adjective, grammar, adverb, word, sentence, language, proper | The rest of the class. What does this one do that they don’t?
!! none = no, not, nun, noon | It looks like the word for nothing at all. This one is for everything.
! know = knowledge, known | You’d have to, to call it by this. Another root, though.
! number = nimble, numb | Said fast, it’s close. That one is about sharing out.

# wheel
? The root turns. Look for {a ring of wind that tears roofs off = cyclone ~ tornado, hurricane, typhoon, twister}, {a word that reads the same backward = palindrome}, and {the spot in the sky the stars circle around = pole}.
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
!! colonel = column | Those are pillars, not farmers: a column of soldiers, and the man in front of it.
!! circle = circus, circa, ring, search | Latin circus is a circle from another root, the turning-and-bending one.
! clown | Maybe! It could be a Latin word for a farmer, so a bumpkin. Too shaky to count.
! car = tire, road, spoke, hub, drive, rubber, axle, cart | They’re all attached to one. The root is only about going round.
! turn = spin, rotate, round, roll | The very meaning! Try it in Greek, where the same root begins with a k.
!! while = whale, whelk, wheal | They begin with the same puff of air, and go nowhere.
!! wheeze | Older cars do. No relation.
! pole = poles | a long stick | Plain English pole, a long stick, from Latin palus: another word, spelled the same.

# ferret
? The root carries things. Look for {a tree that grows cones = conifer ~ pine, spruce, cedar, larch}, {a Greek jar with two handles = amphora}, and {the saint who carried a child across a river = Christopher}.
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
!! ferry = fare, wayfarer, welfare | It ought to be, but no. Ferry belongs with fare, from an old word for traveling.
!! berserk | Nobody’s carrying anything there. It’s probably a shirt made out of a large furry animal.
! transport = carry, porter, import, export, portable | Right idea, wrong carrier. Those are Latin portare, and carrus, a cart. This tree uses an older verb for it.
!! simile = similar, analogy, allegory | Same trade, but no relation.
! weasel = stoat, polecat, rabbit, mink, rodent, pet, sock | Right family, for zoologists. We’re after what he does for a living.
! thief = steal, burglar, robber, theft | That’s who he is! In Latin he’s a “carrier off”. Who else carries?
!! ferrous = iron, ferric, Ferrari, Ferris | There’s iron in those. He only looks as if he had some in him.
!! fur = furry, fury | He has it on, and the Latin for a thief is spelled just like it. But they aren’t related.
! bear = bears | the animal | Plain English bear, the big furry animal, from Old English bera: another word, spelled the same.

# spice
? The root looks. Look for {a ghost that appears at night = specter ~ phantom, apparition, spook}, {the church leader who watches over a diocese = bishop}, and {a chart of the hour you were born = horoscope}.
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
!! spike = spine, spiky, aspic | No, that’s a thorn. Sharp in another way.
!! space = spacious | Latin spatium. Only the consonants agree.

# hostile
? The root is a stranger at the door, who may be an enemy or may be welcomed in. Look for {a place that takes in the sick = hospital}, {someone held until a ransom is paid = hostage ~ captive, prisoner}, and {the man who looked after horses at an inn = hostler ~ groom, stableman}.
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
!! ghost = Geist, ghastly | One letter off, and no relation. Though neither can be relied on to leave.
!! gazpacho = gas, hose | No. Good lunch, though.
!! enemy = enemigo, foe | Latin inimicus, “not a friend”. Then again, a word on this tree went from “stranger” to just that.
!! Eucharist = wafer | The wafer is another word, Latin hostia, a sacrifice.
! angry = mean, unfriendly, aggressive, war, attack, fight | That’s the mood. But the root was only about someone you don’t know yet.

# avatar
? The root gets across to the other side. Look for {the holes in your nose = nostril}, {a sweet peach without fuzz = nectarine}, and {the friend who hands you over to the enemy = traitor ~ Judas}.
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
!! tar = star, start | It’s at the end there by chance.
! blue = movie, film, icon, profile | James Cameron borrowed it too, for minds sent down into other bodies. He’d read the Sanskrit correctly.
!! aviator = aviation | From Latin for a bird. He lands too, on wheels, with no blue skin.

# robe
? The root breaks things, and runs off with the spoils. Look for {a bench broken over a moneylender’s head = bankrupt}, {a pirate = rover ~ corsair, buccaneer, privateer}, and {the closet where clothes are kept = wardrobe ~ armoire}.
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
!! broke = break, broken, breach, bust | In meaning, exactly. But that’s another root: the Romans used a word with an r and a p.
! gown = dress, judge, cloak, bathrobe, coat, clothes, garment, toga, kimono | That’s what it looks like from the outside. Who had it before?
! steal = thief, theft, loot, pirate, plunder | You’re on to it! Now, which English words for that sound most like this one?
!! rope = ribbon | It’s a letter away, and it has never done anything wrong.
!! Robin = Robert, robot | Hood would have liked that. But the name is Germanic for “bright fame”.

# selfie
? The root is what belongs to you and nobody else. Look for {your parents’ other child = sibling ~ brother}, {a Hindu holy man who is his own master = swami ~ guru, yogi}, and {a fool who, to the Greeks, stayed out of public life = idiot}.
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
!! elf = elves | It’s hiding in there, but only by accident.
! sole = soles | under the foot | Plain English sole, the underside of a foot or a flat fish, from Latin solea, a sandal: another word, spelled the same.
!! shelf = shelve | A board split from a log, from another root. The h makes all the difference.

# organ
? The root gets things done. Look for {the doctor who operates with his hands = surgeon}, {a gas that does nothing at all = argon ~ neon, helium, krypton, xenon}, and {a party that got out of hand = orgy}.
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
!! urge = urgent | No. It looks like the ending of some words here, but Latin urgere is “to push”.
!! surge = resurgence, insurgent, source | That’s Latin surgere, “to rise”.
!! orgasm = orgasmic | It sits right beside a cousin in the dictionary, and nowhere near it in the family. In Greek it was “to swell”.
!! opera = operate, operation, cooperate, maneuver, manoeuvre | Latin opus is the same idea, so you’re thinking the right way. But it’s a different root.
! robot = android, machine, bot | A cousin in spirit only. That’s Czech robota, “forced labor”, from a play of 1920. Yours was coined by two men with slide rules.
! piano = church, pipe, music, keyboard, Bach, hymn | Right building! Now walk round behind it, and ask what it’s for.
! kidney = heart, liver, lung, body, donor, transplant, skin | Yes, each of them is one. But why are they called that?
! tool = hammer, instrument, job, labor, labour | Exactly what it meant. What do you do with one?
!! orange = origin, organza | It’s all in the first few letters.

# souvenir
? The root is about getting from one place to another. Look for {a huge truck named for a Hindu god’s chariot = juggernaut}, {a house where nuns live together = convent ~ nunnery, abbey, cloister}, and {a disease that runs straight through you = diabetes ~ diarrhea, dysentery}.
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
!! vein = vain, venom, Venus, venison | It starts the same way, but nobody in it is moving.
!! sovereign = sovereignty | Latin super, above: the one on top. Only the first letters match.

# dungeon
? The root builds, and keeps a house. Look for {the Italian name for Mary in old paintings = Madonna}, {a game of black tiles with white spots = domino}, and {a tyrant who started out as the master of a household = despot ~ dictator}.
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
      ~duenna | English | lady of the house | Spanish dueña, the lady of the house. In English she’s the aunt in black who sat between a young lady and her admirers, and never seemed to blink.
  δόμος = domos | Ancient Greek | house
    δεσπότης = despotes | Ancient Greek | master of the house
      ~despot | English | master of the house | House-master: the des- is “of the house” and the -pot is power, as in potent. Eastern bishops are still hailed as despota in church, quite kindly.
+ dominus | English | domineer, predominate, Domingo, demesne, duenna
+ domus | English | domal
!! belladonna = bella donna | “Beautiful lady” is what people made of an older plant name, and then used its juice to widen their eyes, to match.
! tame = wild, untamed, domitable, indomitable, daunt | Very close, but it’s a twin root, “to tame”. Scholars have argued for a century over whether it belongs in the house.
!! doom = Domesday, doomed | That’s “a judgment”, from do. The Domesday Book was the book of judgment day.
!! damage = damn, condemn, indemnity | Those are Latin damnum, “loss”. It did push a word on this tree in its own direction, though.
! house = home, Haus, huis | The right idea, but the English word has no certain relatives outside Germanic. How would a Roman say it?
!! lord = master, king | That’s the right idea. But a lord was a “loaf-keeper”, Old English hlafweard, and master is Latin magister.
! tower = castle, prison, cell | That’s what it was: the lord’s great tower. Only later did it sink into the cellar.

# pony
? The root is for whatever is little, young, or not enough. Look for {the doctor who treats children = pediatrician}, {chickens raised for the table = poultry}, and {the money everyone bets together = pool ~ kitty, jackpot}.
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
!! phony = pond, bony | Just a rhyme, more or less.
! pool = pools | for swimming | Plain English pool, where people swim, from Old English pol: another word, spelled the same.
!! poncho = ponchos | Spanish, probably from Mapuche, a language of Chile. Riders wear them, and that’s the only link.

# nirvana
? The root blows. Look for {the eye in a wall that lets the air in = window}, {what a bird flaps to stay up = wing}, {the rain or shine the air brings = weather}, {letting your feelings out loud = vent}, and {parting the wheat from the chaff = winnow ~ thresh, sift}.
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
!! fenestra = defenestrate, defenestration, fenêtre, Fenster, finestra, fenster | English said fenester too, from Latin fenestra, until the Vikings’ word blew it out. Not a relative, though.
! Buddha = Buddhism, karma, heaven, paradise, bliss, zen, peace, meditation, enlightenment, yoga | That’s where you’re heading. But the word describes what happens to a flame.
!! nerve = nervous | It’s the end of those, in a way. No relation.
! Cobain = grunge, rock, band, teen spirit | He said he wanted a name that was beautiful, not rude and angry. So do we. Think of moving air.
!! veil = vanish, vanity, vain, van | No. Nothing’s blowing in there.
! wind = winds | to coil or turn | Plain English wind, to twist or coil, as with the key of a clock: from Old English windan, another word, spelled the same.

# scandal
? The root jumps and climbs. Look for {moving stairs in a shopping mall = escalator}, {a rung in the chain of command = echelon ~ rank}, and {what you do to get down from a mountaintop = descend}.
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
!! sandal = vandal, sandalwood | It rhymes, and you may well trip over one. No relation.
!! candle = candid, candidate | Take the s off and you get Latin “to shine”. A different family, though it does go well with this one.
! scale = scales | for weighing | Plain English scale, for weighing or on a fish, from other roots: another word, spelled the same.

# fashion
? The root is one of the busiest there is: to put a thing down, and so to get it made. Look for {the final judgment = doom ~ Armageddon}, {sweets thrown at a wedding = confetti ~ rice}, and {a little shop of beautiful things = boutique}.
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
!! passion = ration, cushion | It rhymes, and that’s all.
!! fascinate = fascination | Latin fascinum, an evil spell. Shop windows still cast them, but it’s another root.

# waltz
? The root turns and rolls. Look for {a flying machine with a spinning wing = helicopter}, {the spiral staircase of DNA = helix}, and {a book that was once a roll of paper = volume}.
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
!! heliotrope = helium, helios, heliocentric, sun | That helio- is the sun. This tree doesn’t shine. It turns.
! dance = ballroom, polka, tango, Vienna, Strauss, ball, partner | That’s where you do it. What are your feet doing?
!! wall = Walter, Wales, waist | It stands still, which is the last thing this tree does.
! turn = spin, twirl, round, rotate, roll, circle | That’s the meaning exactly. Now think of things you roll up, like a scroll.
!! whirl = world, whorl | So near! But that’s a different old verb for going round.

# bugle
? The root chews grass and gives milk. Look for it {in fields = cow}, {on menus = beef}, and {in the strait that runs through Istanbul = Bosporus}.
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
!! bulldoze = bull, bulldozer, bullock, ox, oxen | Not this bull, nor ox. Both are separate old words.
!! taurus = toro, taureau, Stier | He has a name of his own, shared with Semitic languages. This tree is about the other half of the herd.
! trumpet = horn, brass, trombone, army, music, reveille, sound | That’s the tune. Who carried it on its head?
!! bug = beagle, bagel, bungle, boggle | Only a few letters shared. There’s nothing on four legs in there. Well, one of them has.
! cheese = milk | It goes with one of the answers, and it’s hidden in one too. But it’s a word of its own.

# bus
? The root is about getting things done. Look for {a play that is sung from start to finish = opera ~ musical}, {what a farmer spreads on the fields = manure ~ fertilizer, compost, muck}, and {someone who always expects the best = optimist}.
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
!! business = busy, busybody, busyness | So close, and not it at all. That’s Old English bisig, and nobody knows where that came from.
!! rebus = syllabus, incubus, Columbus, nimbus, abacus | Well spotted. A rebus has the very same ending, “by things”. It’s a relative by its tail only.
! train = car, coach, tram, truck, taxi, vehicle, driver, ticket | It’s on the road all right. But the word isn’t about wheels, it’s about passengers.

# vegan
? The root is lively and alert. Look for {a night of prayer with no sleep = vigil}, {the bugle call that gets soldiers out of bed = reveille}, and {a citizen who takes the law into his own hands = vigilante}.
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
!! week = weak, weekend | Sounds just like one of them. It isn’t.
! plant = salad, tofu, cabbage, carrot | On the plate, yes. Think about sleep instead, and not getting any.
! meat = dairy, milk, egg, cheese | Not on this menu.
!! vague = vagrant, vagabond | Latin vagus, wandering about. Three letters in common, and that’s all.

# nemesis
? The root shares things out, and takes. Look for {the study of the laws of the stars = astronomy}, {a wanderer who moves with the pasture = nomad}, and {a collector of coins = numismatist}.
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
!! name = nominal, anonymous, nominate, noun | Right letters, wrong family. This half is about sharing things out.
! money = cash, finance, bank, budget, market | That’s what it’s about now. It began at home, with the laundry.
! enemy = rival, foe, opponent, Batman, archenemy | That’s what she has turned into. She used to be in charge of fair shares.
! revenge = vengeance, justice, punishment, fate, karma, goddess | That’s the job description. Look for other things that get counted or handed out.
!! Nemo = nobody | Latin for “no one”. He’s hiding from a different goddess.
!! amnesia = amnesty | You’ve forgotten: that’s the mind. It only sounds as if she’s in there.

# pioneer
? The root is what you stand on. Look for {the chess piece that moves one square at a time = pawn}, {a family tree drawn like a crane’s toes = pedigree}, and {a creature with eight arms = octopus ~ squid}.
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
!! pediatrician = pedagogue, pediatrics, encyclopedia, pedantic, pedant | Wrong ped-, easily done. Those have Greek pais, “child”. This one is something lower down.
! first = explorer, wagon, frontier, settler, leader, early, new | That’s where he ended up: out in front. The word only says how he traveled.
!! pie = pine, peony, pi | It starts the same way, but there’s no soldier in it.
! soldier = army, infantry, troops, march, shovel | Yes, the kind without a horse. What was he standing on?

# courage
? The root beats in your chest. Look for {the instrument you squeeze to play = accordion ~ concertina, bagpipes}, {what a bank gives you when it trusts you = credit ~ loan, mortgage}, and {a drink that warms you up = cordial}.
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
!! cardinal = cardigan, card | Cardinal is from a hinge, and cardigan from an earl.
!! cord = chord, cordon | That’s Greek khorde, a gut string. The h in chord is a spelling accident.
!! quarry = carnal | The hunter’s quarry was the dogs’ share, served up on the hide. The word is mostly “skin”, whatever else got mixed in.
!! believe = belief, love | Believe belongs with love. What the Romans said instead, though, is on this tree.
!! mercy = merci, merchant | That’s Latin merces, “wages”: what you’re owed, then what you’re spared.

# garden
? The root grasps, and fences a place in. Look for {the trees planted in rows behind a farmhouse = orchard}, {the dancers who sing between the scenes of a Greek play = chorus}, and {a German city named for a horse farm = Stuttgart}.
*gʰer- | PIE | to grasp, to enclose
  *gardaz | Proto-Germanic | enclosure
    geard | Old English | enclosure
      yard = yards, backyard | English | enclosed ground | Garden’s twin, the one that stayed at home. Both were the fence before they were what it fenced in. The yard you measure with is another word altogether: a stick.
      orchard = orchards | English | garden-yard | Old English ortgeard: probably Latin hortus, “garden”, with geard, “yard”, added. If so, it says garden twice, once in each language.
    *gardō | Frankish | enclosure
      gardin = jardin | Old French | garden
        ~garden = gardens, gardener, gardening | English | enclosed ground | The Franks’ word for a fence, by way of northern France, which kept the hard g. Paris said jardin, and English borrowed that too, centuries later, for a fancy flowerpot: a jardinière.
    garto | Old High German | garden
      ~Stuttgart | English | stud garden | Old High German Stuotgarten, a mare garden: a stud farm. That’s why a black horse rears on the city’s arms, and on the badge of every Porsche, which is built there.
  *gurdijaną | Proto-Germanic | to gird
    gyrdan | Old English | to gird
      gird = girded, girding | English | to belt | To gird your loins was to hitch your robe up into your belt, so that you could run or fight. The belt is a girdle, and how far it has to go round is your girth.
    gjǫrð | Old Norse | girdle
      ~girth | English | belt, waist
  hortus | Latin | garden
    ~horticulture | English | garden-tending
    cohors = cohortis | Latin | yard, troop
      ~cohort = cohorts | English | a yard full of soldiers | A Roman farmyard, then the soldiers drawn up in one: a tenth of a legion. Now it’s anyone who started school, or joined a medical study, in the same year.
      cōrs = cortis | Late Latin | courtyard
        cort | Old French | court
          ~court = courts | English | enclosed yard | A farmyard, then the yard of a great house, then the crowd that hung about in it, and the king they hung about for. Judges sat there too. Eventually, so did tennis.
          ~courtesy = courteous | English | court manners
            curtsy = curtsey, curtsies | English | courtesy | Courtesy, said fast. A courtesy was any polite gesture, and then, from the 1500s, the little bob at the knees that you made at court.
        cortīna | Late Latin | curtain
          ~curtain = curtains | English | hanging | Greek had aulaia, a curtain, from aulē, a courtyard. Latin translators copied the idea with their own word for a yard, cortis. So the theater curtain began as a translation.
  χορός = khoros, choros | Ancient Greek | dancing floor
    ~chorus = choruses | English | dancers | A Greek chorus danced as it sang, on a round floor called the khoros. Many think the word first meant a fenced-off place; others say nobody knows. Both camps sing.
    ~carol = carols | English | ring dance | A carol was a ring dance, with singing, in medieval France, at any time of year. It probably goes back to the Greek chorus and its piper, though not by a straight road.
  *gordъ | Proto-Slavic | enclosure, town
    ~Belgrade | English | white town | Serbian Beograd, “white town”, for its pale walls. The same -grad, a fenced town, is in Novgorod, “new town”, and was in Stalingrad until Stalin went out of fashion.
+ geard | English | courtyard, graveyard, vineyard, barnyard, farmyard, junkyard, dockyard, shipyard, schoolyard, churchyard, stockyard
+ gardin | English | jardiniere, jardinière
+ garto | English | kindergarten
+ gyrdan | English | girdle, girdles, engird, begird
+ hortus | English | horticultural, horticulturist
+ cort | English | courtier, courtiers, courtesan, courtly, courtship, courthouse, discourteous
+ χορός | English | choir, choirs, chorister, choral, chorale, choreography, choreographer, choreograph, quire
!! guard = guardian, regard, warden | The g is a disguise, French for a Frankish w, as in ward: keeping watch, not fencing in.
!! exhort = hortatory | Another Latin hort-, but this one is about urging people on. Same letters, different root.
!! courgette = zucchini | Nothing royal about it: French courge is a gourd, and this is a little one.
! flower = plant, rose, lawn, park, hedge, fence, weed, soil, vegetable | Inside, yes. Look at what kept them in.
!! Eden = paradise | Paradise was walled in too, in Persian. Same idea, different root.
! yard = yards | three feet | Plain English yard, a length of three feet, from Old English gerd, a rod: another word, spelled the same.

# foreign
? The root is the way in and out of a house. Look for {the woods beyond the gate = forest ~ wood, woodland}, {the open square of a Roman town = forum ~ agora}, and {the gland that guards your throat like a shield = thyroid}.
*dʰwer- | PIE | door, doorway
  *durz | Proto-Germanic | door
    duru = dor | Old English | door
      door = doors, doorway | English | way in | Old English had two words, duru and dor, which merged. Latin foris, “out of doors”, comes from the same root, so the foreign began on the other side of the front step.
  forīs = foras, fores | Latin | out of doors
    forānus | Late Latin | on the outside
      forain | Old French | strange, from outside
        ~foreign = foreigner, foreigners | English | from outside | Latin foris, “out of doors”. Someone foreign was from outside the house, no farther. The g was added in the 1500s, maybe by writers thinking of reign, and it has never been heard.
    forestis | Medieval Latin | outside wood
      ~forest = forests, forester, forestry | English | outside wood | Probably the woods “outside” the common law, kept for the king to hunt in. Forest was a legal term before it was trees. Robin Hood, poaching deer there, was breaking a word.
    forum | Latin | open square
      ~forum = forums, fora | English | open square | The open ground outside the door, then the city’s square, where business and lawsuits were done in public. Online forums have kept the public and most of the lawsuits.
      ~forensic = forensics | English | of the forum | Roman cases were argued in the forum, so forensic meant fit for a courtroom. Detectives took it over in the 1800s. A forensic report is, strictly, something to be argued about in public.
    forisfacere | Medieval Latin | to do outside
      forfait | Old French | crime, penalty
        ~forfeit = forfeits, forfeiture | English | penalty | Old French forfait, “a misdeed”, from Latin foris facere, “to do outside”: outside the law. Then the fine for it, and then the parlor game in which you hand over a sock.
    fors | Old French | outside
      ~foreclose = foreclosure | English | to shut out | Nothing to do with fore, “before”. Old French forclos, “shut out”: fors, “outside”, from the same Latin as foreign. A bank that forecloses puts you out of doors, word for word.
  θύρα = thura, thyra | Ancient Greek | door
    θυρεός = thureos, thyreos | Ancient Greek | door-shaped shield
      ~thyroid | English | shield-shaped | Greek thyreos was a long shield the shape of a door, from thura, “door”. Galen used it for the shield of cartilage in your throat, and the gland beside it took the name in 1656.
  dar = در | Persian | door
    darbār = darbar, دربار | Persian | court, audience
      ~durbar | English | royal court | Persian darbar, a ruler’s court: you were admitted at the door, dar, and waited there. The British in India borrowed the word for their own enormous receptions, elephants and all.
+ duru | English | doorstep, doorbell, doorknob, doorman, doormat, indoors, outdoors, indoor, outdoor
+ forum (Latin) | English | forensically
!! fore = forehead, forecast, foresee, forward, before, foreword | Fore- is another word, meaning in front. This one means outside.
!! forage = fodder | It starts like this one, and you went outside for it, but it’s fodder for the horses, from the Franks.
! alien = stranger, strange, abroad, exotic, immigrant, outsider | That’s what it came to mean. It started much closer to home.
! gate = portal, port, porch, hatch, entrance | Another way in, from another root. Try the plain one.

# quaint
? The root is about being aware of things. Look for {a disguise that hides a famous face = incognito ~ mask}, {an expert in fine wine = connoisseur ~ sommelier, oenophile}, {someone who isn’t sure there is a God = agnostic ~ atheist, skeptic}, {a duke or an earl = noble ~ aristocrat, peer, lord}, and {what a doctor gives before the treatment = diagnosis}.
*ǵneh₃- | PIE | to know
  *kunnaną | Proto-Germanic | to know how
    cunnan | Old English | to know how
      can = could | English | to know how | Can meant “to know how to”. I can swim: I know swimming. Its past, could, grew an l in the 1500s to match would and should, and has never pronounced it.
      cunning | English | knowing | Cunning was knowledge, then skill, and only later skill with a sly edge. In America a cunning baby can still be a cute one, which is the older, kinder sense surviving.
      cūþ | Old English | known
        uncouth | English | unknown | Old English uncūþ, “unknown”, so strange, so awkward, so rude. Couth, its opposite, was made up as a joke in the 1890s. Kith, as in kith and kin, is from the same family: the people you know.
        kith | English | friends, home
  *knēaną | Proto-Germanic | to know
    cnāwan | Old English | to know
      know = knew, known, knowledge | English | to know | The k was said in Chaucer’s time, k-now, and fell silent around 1600, with the k of knight and knee. The word is older than writing: nearly every branch of the family has it.
  nōscere = nosco, gnosco, notus | Latin | to get to know
    cognōscere = cognosco, cognitus | Latin | to get to know
      cointe | Old French | clever, neat
        ~quaint = quaintly | English | clever, neat | Latin cognitus, “known”, became Old French cointe: clever, then neat, then fussily neat. By the 1700s it meant old-fashioned and charming, which is what happens to clever things, given time.
      acointier | Old French | to make known
        ~acquaint = acquaintance, acquainted | English | to make known
      ~incognito | English | unknown | Italian for “unknown”, from Latin incognitus. A king traveling incognito wanted to be treated as a nobody, and usually wasn’t.
      ~connoisseur = connoisseurs | English | one who knows | Old French for “one who knows”. English borrowed it in the 1700s, when knowing about pictures and wine became something to be seen doing.
    nōbilis | Latin | knowable, famous
      ~noble = nobility, nobleman | English | well-known | Latin nobilis, “knowable”: people everyone had heard of. Ignoble meant “unknown”, a nobody, long before it meant shabby.
    ignōrāre = ignoro | Latin | not to know
      ~ignore = ignorant, ignorance | English | not to know | Latin ignorare, “not to know”, and the English verb at first meant just that. Choosing not to know, the way we ignore an email, is from the 1800s.
    narrāre = narro | Latin | to tell
      ~narrate = narrator, narrative | English | to make known | Latin narrare, “to tell”, is thought to come from gnarus, “knowing”: to narrate is to make someone know. The g fell off before Rome had grammarians to catch it.
  γιγνώσκω = gignosko, gignōskō | Ancient Greek | to know
    ~agnostic = agnosticism | English | not knowing | Thomas Huxley made it up in 1869. Everyone at the Metaphysical Society had an -ism or an -ist, he said, and he wanted one too: for someone who says we can’t know.
    ~diagnosis = diagnose, diagnostic | English | telling apart
+ cunnan | English | cannot, ken, canny, uncanny
+ cognōscere | English | recognize, recognise, recognition, recognizable, cognition, cognitive, cognizance, cognizant, reconnaissance, reconnoiter, reconnoitre
+ nōscere | English | notorious, notoriety, notion, notions, notify, notification, notice, noticeable
+ nōbilis | English | ignoble, nobly
+ γιγνώσκω | English | gnostic, gnosis, prognosis, prognostic, prognosticate, gnomon, physiognomy
!! knot = knit, knob, knuckle, knee | Another silent k, in other families. Those are about tying, lumps and bending.
!! gnaw = gnat, gnarled, gnarl | A silent g too, but it’s just chewing.
! wise = wisdom, wit, witty, smart, clever, sage, savvy | That’s the idea, but those words come from seeing and tasting. Look for the ones about having heard.
! antique = ancient, old, vintage, retro, charming, cute | That’s what it means now. It started out clever.
! can = cans | a tin | Plain English can, a metal container, from Old English canne: another word, spelled the same.

# bitter
? The root splits things. Look for {a little insect with a hard shell = beetle ~ ladybug}, {a hollowed-out log you can row = boat ~ canoe, dugout, kayak, pirogue}, and {what an atom does in a reactor = fission ~ split}.
*bʰeyd- | PIE | to split
  *bītaną | Proto-Germanic | to bite
    bītan | Old English | to bite
      bite = bites, bitten, biting | English | to split with the teeth | Bite and bitter are one family: bitter is whatever bites your tongue. The root that split wood in other languages split dinner in this one.
      bitter = bitterness, bitters | English | biting | “Biting.” It’s an old way of seeing a taste, as something done to you. Bitters were medicine first, on the principle that the worse they tasted, the better they had to be.
      bita | Old English | a piece bitten off
        bit = bits | English | a bite’s worth | A bite’s worth, so a small piece. A horse’s bit is what it bites on. The computer’s bit is a different word, binary digit squashed, which happened to land on a small piece.
      bitela | Old English | biter
        beetle = beetles | English | little biter | Old English bitela, “little biter”. The other beetle, a heavy wooden mallet for driving wedges, comes from beat, and has nothing to do with it.
    beita | Old Norse | to make bite
      ~bait = baited, baiting | English | something to bite | Old Norse beita, “to make bite”: to set dogs on a chained bear, or to put food on a hook. Either way, you get something else to do the biting.
      abeter | Old French | to set dogs on
        ~abet = abetted, abetting | English | to urge on | Old French abeter, “to bait, to set the dogs on”, from the Norse family of bait. To aid and abet is to urge someone on, like a dog at a bear.
  *baitaz | Proto-Germanic | boat, hollowed log
    bāt | Old English | boat
      boat = boats | English | dugout | Perhaps “a split thing”: a tree trunk split and hollowed out. French took the word from English as bateau, and English later borrowed bateau back, for a flat river boat.
  findere = findo, fissus | Latin | to split
    ~fissure = fissures | English | a split
    ~fission | English | a splitting | When Lise Meitner and Otto Frisch saw in 1939 that a uranium nucleus could split in two, Frisch asked a biologist what you call it when a cell divides. Binary fission, he was told.
+ bītan | English | backbite, frostbite, snakebite
+ bita | English | tidbit, titbit, bitty, bitsy
+ bāt | English | boatswain, bosun, boater, boatman, bateau
+ findere | English | fissile, fissility, fissiparous
! sour = acid, tart, sharp, salty, sweet | Another taste, from another root.
!! better = best, butter | One letter off, and a whole family away.
!! beat = beaten, beater, batter | Fists, not teeth, and another root.
! tooth = teeth, jaw, chew, gnaw, fang | That’s what does it. The word is about splitting.
!! Beatles | They spelled it with a pun on beat. The insect is the one on this tree.

# insect
? The root cuts. Look for {a curved blade for harvesting grain = sickle}, {a grass with leaves sharp enough to slice = sedge}, and {the people named for the short knives they carried = Saxon}.
*sek- | PIE | to cut
  secāre = seco, sectus | Latin | to cut
    īnsectum | Latin | cut into
      ~insect = insects | English | notched animal | Latin insectum, “cut into”, a translation of Aristotle’s Greek entomon: an animal notched into sections. Entomology, the study of them, is from the Greek, made with a different knife.
    sectiō | Latin | a cutting
      ~section = sections | English | a cutting | A cutting, then a part cut off. Legend says the Caesarean section is named after Julius Caesar’s birth, but his mother lived for decades afterwards, which in Rome she almost certainly wouldn’t have.
    ~dissect = dissection | English | to cut apart | Anatomists dissected bodies, then critics dissected books. The lesson of the first applies to the second: whatever you take apart this way stops moving.
    segmentum | Latin | a piece cut off
      ~segment = segments | English | a piece cut off | Latin segmentum, a piece cut off. A market segment is a slice of customers, cut off by whoever wants to sell them something.
    sēcula | Latin | sickle
      sicol | Old English | sickle
        sickle = sickles | English | small cutter | Borrowed from Latin secula very early, before English was written down, perhaps with the Roman way of harvesting. The scythe, its big cousin on this tree, is native.
  *sahsą | Proto-Germanic | knife
    Seaxe | Old English | Saxons
      Saxon = Saxons, Anglo-Saxon | English | knife-men | The Saxons seem to be named after their knife, the seax, a long single-edged blade. Essex, Sussex and Wessex were the kingdoms of the East, South and West Saxons.
      Essex = Sussex, Wessex, Middlesex | English | East Saxons
  *sagō | Proto-Germanic | saw
    sagu | Old English | saw
      saw = saws, sawdust | English | cutter | A cutter, of wood. The other saw, an old saying, is from say, and the saw you did yesterday is from see. Three words, one spelling.
  *sagjaz | Proto-Germanic | sedge
    secg | Old English | sedge
      sedge = sedges | English | cutting grass | A grass with edges sharp enough to cut your hand, and named for it. The sedge warbler, a small brown bird that lives in it, is named for the sedge.
  *segiþō | Proto-Germanic | scythe
    sīþe | Old English | scythe
      scythe = scythes | English | mower’s blade | Old English siþe, without a c. Scholars added one in the 1600s, thinking of Latin scindere, “to split”. Wrong Latin: if they wanted a relative, the sickle was right beside them.
+ secāre | English | sector, sectors, secant, bisect, bisector, intersect, intersection, transect, vivisection, sectional
!! sect = sequel, sequence, second, consecutive | Sect looks like a group cut off, and the idea has rubbed off on it, but it comes from sequi, to follow.
! entomology = entomologist | The same idea, an animal notched in the middle, but in Greek, with a Greek knife. It’s on another tree.
! bug = fly, ant, bee, spider, worm, beetle, wasp | Those are the animals. The word is about the knife.
!! scissors = scissor | From caedere, another Latin word for cutting. The sc was stuck in by people who thought it came from a third.
!! saxophone = sax | Named after Adolphe Sax, a Belgian who made instruments, not after any knife.
! saw | past of see | Plain English saw, as in “I saw it”, from the verb to see: another word, spelled the same.

# science
? The root splits things, as an axe does. Look for {the voice inside that tells right from wrong = conscience}, {a long board for gliding over snow = ski ~ snowboard, sled}, and {a church that broke in two = schism}.
*skey- | PIE | to cut, to split
  scīre = scio | Latin | to know
    scientia | Latin | knowledge
      ~science = sciences, scientist, scientific | English | knowledge | Latin scire, “to know”, seems to have meant “to tell apart” first, as if by cutting. Science was any knowledge at all until the 1800s, and the word scientist was only coined in 1833.
    cōnscius | Latin | knowing with
      ~conscience = consciences | English | knowing with yourself | Con-scire, “knowing with”: sharing a secret with someone, then sharing one with yourself. Conscience judges; consciousness only notices. English kept one word for each.
    nescius | Latin | not knowing
      nice | Old French | silly, simple
        ~nice = nicer, nicely, nicety | English | ignorant | Latin nescius, “not knowing”, so foolish. In English it went from silly to fussy to precise to pleasant, which took about six centuries. A nice distinction is still a fine one.
    scīscere = scisco | Latin | to vote for
      ~plebiscite = plebiscites | English | people’s decree | Latin plebiscitum, a decree of the plebs, the common people of Rome. Napoleon liked plebiscites, because he set the questions and counted the answers.
  scindere = scindo, scissus | Latin | to split
    scindula | Latin | split piece of wood
      ~shingle = shingles | English | wooden tile | Latin scindula, a thin split piece of wood for a roof. The disease shingles is a different word, from Latin cingulum, “belt”, because the rash goes round you.
  σχίζω = skhizo, schizo | Ancient Greek | to split
    ~schism = schisms | English | a split | Greek skhisma, “a split”, for splits in the church. The Great Schism of 1054 divided East from West, and nobody has mended it yet.
    ~schizophrenia | English | split mind | Eugen Bleuler coined it in 1908, for a mind whose parts had come apart from one another, not for one that had split in two. The split personality is a later misunderstanding.
    scheda | Latin | strip of papyrus
      ~schedule = schedules | English | slip of paper | Greek skhide, a split piece of wood, became Latin scheda, a strip of papyrus, and schedula, a little one: a slip of paper. A whole week fits on one now.
  *skīdą | Proto-Germanic | split piece of wood
    skíð | Old Norse | stick, snowshoe
      ~ski = skis, skiing, skier | English | split stick | Old Norse skíð, a split length of wood, then a snowshoe. English met it in the 1880s, from Norway, where it’s still said “shee”.
  *skaiþaną | Proto-Germanic | to divide
    scēadan | Old English | to divide
      shed = sheds, shedding | English | to divide | To shed was to part one thing from another. A watershed parts the rain. Shedding skin or tears came later. The garden shed is another word, probably from shade.
    *skaiþiz | Proto-Germanic | split stick, sheath
      scēaþ | Old English | sheath
        sheath = sheaths, sheathe | English | split stick | Probably a stick split down the middle, for a blade to slide into. Then any close-fitting case, and in the 1900s a dress cut to fit just as closely.
+ scīre | English | omniscient, omniscience, prescient, prescience, nescience, sciolism
+ cōnscius | English | conscious, consciousness, unconscious, subconscious
+ scindere | English | rescind, abscissa, exscind
+ σχίζω | English | schist, schizoid, schizo
+ scēadan | English | watershed
!! skill = skilled, skillful | Old Norse skil, telling things apart: the same idea from a different blade.
!! scythe | It got its c from scholars who thought it came from scindere, the Latin on this tree. It didn’t.
!! sky = skin, skirt | Close, but those are other Norse words: sky was a cloud.
! knowledge = know, wisdom, smart, study, research | The meaning is right; the words are from other families.
! chemistry = biology, laboratory, experiment, lab | Those are what it does. The word is about what it knows.
! shed = sheds | a hut | Plain English shed, a small hut for tools, probably from shade: another word, spelled the same.

# agony
? The root drives cattle along. Look for {the hero who goes first in a Greek play = protagonist}, {a house of prayer where people gather = synagogue}, and {a diplomat sent out by his country = ambassador ~ envoy, emissary, consul}.
*h₂eǵ- | PIE | to drive
  ἄγω = ago, agō | Ancient Greek | to lead, to drive
    ἀγών = agon, agōn | Ancient Greek | gathering, contest
      ἀγωνία = agonia | Ancient Greek | struggle
        ~agony = agonies, agonize, agonizing | English | struggle | Greek agon was a gathering, then the games held at it, then the struggle to win them. Agonia was the wrestler’s anguish. The pain came last, after everyone had gone home.
      ~protagonist = antagonist | English | first contestant | Prot-agonist, the “first contestant”: the leading actor in a Greek play. There was only ever one, so nobody needs a main protagonist. The antagonist is the one you struggle against.
    παιδαγωγός = paidagogos | Ancient Greek | boy-leader
      ~pedagogue = pedagogy, pedagogical | English | boy-leader | A Greek paidagogos was a slave who walked the boys to school and carried their things. He wasn’t the teacher, but he stayed with them all day, and the word got promoted.
    συναγωγή = synagoge, sunagōgē | Ancient Greek | a bringing together
      ~synagogue = synagogues | English | assembly | Greek synagoge, “a bringing together”: the gathering, then the building. It translated a Hebrew word for the same thing, keneset, as in the Knesset.
    στρατηγός = strategos, stratēgos | Ancient Greek | army leader
      ~strategy = strategic, strategist | English | generalship | A strategos was a general: an army-leader. In Athens it was an elected office, and Pericles held it fifteen years running. Strategy was his business; tactics were the sergeants’.
  agere = ago, actus | Latin | to drive, to do
    ~act = action, actor, active, agent, agenda | English | a thing done
    cōgere = cogo, coactus | Latin | to drive together
      ~cogent = cogently | English | herding | Latin cogere, “to drive together”, of cattle and then of thoughts. A cogent argument herds you toward its conclusion, and shuts the gate.
      esquatir | Old French | to squash flat
        ~squat = squatter, squatting | English | crushed down | Old French esquatir, “to squash flat”, from Latin coactus, “driven together”. To squat was to crush, then to crouch, and then, in America, to settle on land without asking anyone.
    exigere = exigo, exactus | Latin | to drive out, to weigh
      essai | Old French | a try
        ~essay = essays, essayist | English | a weighing | Latin exagium, “a weighing”, became French essai, “a try”. Montaigne called his writings essais in 1580: tests of his own judgment. A school essay still gets weighed, at the end.
    nāvigāre = navigo | Latin | to drive a ship
      ~navigate = navigation, navigator | English | to drive a ship | Latin navigare, from navis, “ship”, and agere, “to drive”. Before engines the driving was done with oars and shouting. Now a phone navigates whenever you go out for milk.
  *ambaxtos | Proto-Celtic | servant, sent around
    ambactus | Latin | vassal
      ~ambassador = ambassadors, embassy | English | one sent around | From Gaulish ambactos, a servant sent about on errands: amb-, “around”, and the root of act. Caesar met the word in Gaul. An ambassador is a very grand errand boy.
+ ἄγω | English | demagogue, demagoguery, hypnagogic, mystagogue
+ agere | English | agile, agility, agitate, agitation, ambiguous, ambiguity, litigate, litigation, castigate, fumigate, prodigal, redact, transact, react, reaction, interact, enact, actual, actually
+ cōgere | English | cogitate, coagulate
+ exigere | English | exact, exactly, exigent, exiguous, examine, examination, exam
! pain = ache, hurt, suffering, torment, anguish, misery | That’s where it ended up. It started at the games.
!! agog | It looks as if it belongs, mouth open, but it’s French en gogues, “in a merry mood”.
!! wagon = wag, way, vehicle | Driving, yes, but from another root, one about carrying in a cart.
! agriculture = acre, agrarian, peregrine, pilgrim | Fields where cattle were driven? Very possibly. But nobody can prove it, so no points.
!! ego = egotist, egoist | That’s just Greek for I.

# weird
? The root turns. Look for {a line of poetry that turns at its end = verse}, {the bones that let your back bend = vertebra ~ spine, backbone}, and {the bright red paint made from crushed insects = vermilion ~ carmine, cochineal, crimson, scarlet}.
*wer- | PIE | to turn, to bend
  *werþaną | Proto-Germanic | to become
    wyrd | Old English | fate
      weird = weirdly, weirdness, weirdo | English | fate | Old English wyrd was fate, what becomes of you. Macbeth’s Weird Sisters are the Fates. Only in the 1800s did weird come to mean odd: fate, seen from outside, often looks it.
  *werþaz | Proto-Germanic | turned toward, worth
    weorþ | Old English | worth
      worth = worthy, worthless, worthwhile | English | value | Worth was what a thing could be turned into: its equal in exchange. “Woe worth the day” is another worth, the old verb to become, which is how weird is related to both.
    -weard | Old English | turned toward
      awkward = awkwardly, awkwardness | English | turned the wrong way | Awk meant backhanded, the wrong way round, from Old Norse; -ward is the turning. An awkward stroke was a backhanded one, and then anything else that comes out the wrong way.
  *wurmiz | Proto-Germanic | worm
    wyrm | Old English | worm, dragon
      worm = worms | English | twister | Probably “the twister”, from the way it moves. Old English wyrm could also be a dragon, so the monster Beowulf dies fighting is, in the poem’s own word, a worm.
  vertere = verto, versus | Latin | to turn
    versus | Latin | a turning, a line
      ~verse = verses | English | a turning | Latin versus, the turn a plowman makes at the end of a furrow, and so a line of writing, which turns back at the end too. Prose doesn’t turn: it goes straight on.
    prōsa | Latin | straightforward speech
      ~prose = prosaic | English | straight on | Latin prosa oratio, “straightforward speech”: pro-versa, turned forward. Verse turns back at the end of every line. Prose just keeps going, as you may have noticed.
    dīvortium | Latin | a turning apart
      ~divorce = divorced | English | a turning apart | Latin divortium, a turning apart: the place where a road forks, or the high ground where waters part, before it was ever a marriage.
    vertebra | Latin | joint, turning place
      ~vertebra = vertebrae, vertebrate | English | a joint to turn on | Latin vertebra, a joint, a place where something turns. Your spine is a stack of them. Anything with a backbone is a vertebrate; the rest have to manage some other way.
    anniversārius | Latin | returning yearly
      ~anniversary = anniversaries | English | the year turning | Annus, “year”, and versus, “turned”: the day the year comes round. It was a church feast, a saint’s day, long before it was a wedding.
  vermis | Latin | worm
    vermicello | Italian | little worm
      ~vermicelli | English | little worms | Italian for “little worms”. Spaghetti are “little strings”, and nobody minds that either.
    vermeil | Old French | bright red
      ~vermilion = vermillion | English | worm-red | The red dye came from a tiny insect, the kermes, which Latin called vermiculus, “little worm”. So vermilion is worm color, and so, by another road, is crimson.
+ -weard | English | toward, towards, forward, forwards, backward, backwards, upward, downward, inward, outward, homeward, wayward, afterward, afterwards, onward, westward, eastward, northward, southward
+ vertere | English | version, convert, conversion, converse, conversation, divert, diversion, diverse, invert, inverse, revert, reverse, subvert, subversive, pervert, perverse, adverse, adversary, advertise, avert, averse, controversy, extrovert, introvert, vertical, vertex, vortex, vertigo, universe, universal, university, versatile, transverse, inadvertent, versus
+ vermis | English | vermin, vermiform, vermicular
/ -ward | -weard | awkward*
!! word = words, verb, verbal | Very nearly, but those come from another root, the one for speaking.
!! wizard = witch, ghost, spooky, eerie, bizarre, strange, odd | Strange things, but not this one’s relatives. This one is fate.
!! very = verify, verity, verdict, veracity | Latin verus, true, is another family.
!! vermouth = wormwood | It sounds as if it ought to be, and English bent it into wormwood for that reason, but German Wermut has nothing to do with crawling.
!! ward = warden, guard, award, reward | That ward keeps watch. The one on this tree only turns.

# legend
? The root picks things up, and reads them. Look for {a book of poems gathered like flowers = anthology}, {an army of six thousand Romans = legion}, and {a speech you give to say you’re sorry = apology}.
*leǵ- | PIE | to gather, to pick
  legere = lego, lectus | Latin | to gather, to read
    legenda | Medieval Latin | things to be read
      ~legend = legends, legendary | English | what must be read | Medieval Latin legenda, “things to be read”: lives of the saints, read aloud at meals. The miracles gave the word its reputation. A map’s legend is still just the bit you have to read.
    lēctiō | Latin | a reading
      ~lesson = lessons | English | a reading | Latin lectio, “a reading”. A lesson was a passage read out in church, and then whatever you were meant to learn from it, sometimes the hard way.
    colligere = colligo | Latin | to gather together
      coillir | Old French | to gather
        ~coil = coils, coiled | English | gathered in loops | Old French coillir, “to gather”, from Latin colligere, the same word as collect. You coil a rope by gathering it in loops. Cull is the same word again: to pick out, then to pick off.
        ~cull = culled, culling | English | to pick out
    ēligere = eligo | Latin | to pick out
      ~elegant = elegance | English | choosy | Latin elegans, “choosy”, from eligere, “to pick out”. It was an insult at first: fussy, too particular. Elect and elite come from the same verb: the ones picked out.
    intellegere = intellego | Latin | to choose between
      ~intelligent = intelligence | English | choosing between | Latin intellegere, “to choose between”: to see which is which. Intelligence is picking the right thing out of a heap, which is why spies use the word for what they gather.
    neglegere = neglego | Latin | not to pick up
      ~neglect = neglected, neglectful | English | not picking up | Latin neglegere, “not to pick up”. Something neglected was left lying where it fell. A negligee, a thing you just throw on, is the same word in French.
    sacrilegus | Latin | temple robber
      ~sacrilege = sacrilegious | English | temple-robbing | Latin sacrilegus, a temple robber: someone who gathered up sacred things and walked off with them. Stealing the silver, not saying the wrong word, was the original crime.
    legiō | Latin | levy, legion
      ~legion = legions, legionnaire | English | a gathering of soldiers | A Roman legion was a levy: men gathered and picked, some five thousand of them. Hence the demon in the Gospel who says, “My name is Legion, for we are many.”
  λέγω = lego | Ancient Greek | to gather, to say
    λόγος = logos | Ancient Greek | word, reason
      ~apology = apologize, apologise, apologies | English | a speech in defense | Greek apologia, a speech in your own defense, like Socrates’ at his trial, where he apologized for nothing. Saying sorry came in the 1500s.
    ~lexicon = lexicons | English | wordbook | Greek lexikon, “of words”: a wordbook. This game keeps one behind every tree, thousands of extra answers, which is why the word you thought was a long shot sometimes counts.
    ~anthology = anthologies | English | flower-gathering | Greek anthologia, “a gathering of flowers”: a bunch of short poems, each a flower. The gatherer got the credit, as anthologists still do.
+ legere | English | lecture, lecturer, lectern, legible, illegible, lector, diligent, diligence, predilection, sortilege
+ colligere | English | collect, collection, collective, collector, recollect, recollection
+ ēligere | English | elect, election, elector, electorate, eligible, select, selection, selective, elite
+ neglegere | English | negligent, negligence, negligible, negligee, negligée
+ intellegere | English | intellect, intellectual, intelligible
+ λόγος | English | logic, logical, logo, logos, analogy, analog, analogue, catalog, catalogue, dialogue, dialog, prologue, epilogue, eulogy, monologue, syllogism
+ λέγω | English | dialect, dialectic, eclectic, lexical, lexicography, dyslexia
/ -logy, -logist, -logical | λόγος | apolog*, analog*, eulog*, trilog*, tautolog*, doxolog*
!! leg = legs | Norse, and not on this tree, however fast the runner.
! religion = religious | Cicero thought it came from legere, to read over again. Others say from ligare, to bind. Nobody knows, so no points.
! legal = law, legislate, legislation, legitimate, loyal, privilege | Latin lex, law, looks like a relative and may well be one, but nobody can prove it.
! legume = legumes | Latin legumen, a bean, may be what you pick. Or not: nobody is sure, so no points.
! myth = myths, fable, saga, epic, tale, folklore | That’s what it is now. The word only means homework.
!! ledger = ledge | A book that always lay in the same place: it belongs with lie and lay, not with reading.

# pattern
? The root is the head of the family. Look for {Ireland’s saint = Patrick}, {a priest in Spanish = padre}, and {someone who loves his country = patriot ~ nationalist}.
*ph₂tḗr | PIE | father
  *fadēr | Proto-Germanic | father
    fæder | Old English | father
      father = fathers, fatherly, fatherhood | English | father | Old English fæder. The th came in the 1500s, as it did in mother, which had a d too. The word may have begun as baby talk, pa, with a grown-up ending added.
  pater = patris | Latin | father
    patrōnus | Latin | protector
      ~patron = patrons, patronage, patronize | English | protector | A Roman patron looked after his clients, the people who depended on him, like a father with grown children. Patronizing someone kept the attitude and lost the money.
      ~pattern = patterns | English | model to copy | Pattern is patron, said differently. A patron was someone to copy, as a father was supposed to be, and the spellings parted in the 1500s. Dressmakers kept one, churches the other.
    patrīcius | Latin | patrician
      ~Patrick | English | patrician | Latin Patricius, one of the patres, the “fathers” who ran Rome. Saint Patrick, who wrote his name Patricius, was a Roman Briton carried off to Ireland as a slave at sixteen. He went back, by choice.
    paternoster | Latin | Our Father
      ~patter | English | rattled-off prayer | From paternoster, the Lord’s Prayer in Latin, “Our Father”, which people rattled off at speed. Patter is talk as fast as somebody’s hundredth prayer of the day.
    patrāre = patro | Latin | to bring about
      ~perpetrate = perpetrator | English | to carry out | Latin perpetrare, “to carry out”, from patrare, “to bring about”, which may first have meant “to act as a father”. English has used it for crimes from the start.
    compater | Late Latin | godfather
      compadre | Spanish | godfather, friend
        ~compadre = compadres | English | buddy | Late Latin compater, “co-father”: the man who stands godfather to your child. In Spanish the bond made two men family, and in the American West it became plain buddy.
    padre | Spanish | father, priest
      ~padre = padres | English | priest | Spanish, Portuguese and Italian for “father”, so a priest. The British army in India took it from the Portuguese for its chaplains, whatever church they belonged to.
  πατήρ = pater, patēr | Ancient Greek | father
    πατρίς = patris | Ancient Greek | fatherland
      ~patriot = patriotic, patriotism | English | fellow countryman | Greek patriotes was just a fellow countryman. Dr Johnson called patriotism the last refuge of a scoundrel; he meant the loud, fake kind, which he thought was most of it.
    ~patriarch = patriarchy | English | chief of a family | Greek patriarkhes, “chief of a family”: Abraham, Isaac and Jacob, and later the bishops of the great cities of the East.
+ fæder | English | grandfather, godfather, forefather, stepfather, fatherland
+ pater | English | paternal, paternity, paternalism, patrimony, patrician, expatriate, expat, repatriate, compatriot
+ πατήρ | English | patronymic, patristic
!! abbot = abba, abbey, abbess | Aramaic abba, the same idea in another language altogether.
!! Peter = petrify, petroleum, petrol, petrel | Greek petros, a rock. No relation at all.
! papa = pa, pop, dad, daddy, pope, papal | Baby talk, invented afresh everywhere. This root may have started that way, but long ago.
! mother = mom, mum, maternal | The other half of the family, from another root.
! plan = model, template, design, motif, print | That’s what it means. Look for the family behind it.

# futile
? The root pours. Look for {a pot of melted cheese you dip bread into = fondue}, {a spring that shoots boiling water at the sky = geyser}, and {a bar of gold straight from the mold = ingot ~ bullion}.
*ǵʰew- | PIE | to pour
  fundere = fundo, fusus | Latin | to pour, to melt
    fūtilis | Latin | leaky
      ~futile = futility | English | leaky | Latin futilis, “leaky”: a vessel that lets out whatever you put in. Romans used it of people who couldn’t keep a secret, and then of anything that came to nothing.
    ~fuse = fuses, fused, fusion | English | to melt together | Latin fusus, “poured”, so melted. An electric fuse melts to save the house. The fuse on a bomb is another word, from Italian fuso, a spindle, because of its shape.
    cōnfundere = confundo | Latin | to pour together
      ~confuse = confusion, confusing, confound | English | to pour together | Latin confundere, “to pour together”: to mix up. English has confuse and confound from it, one straight from Latin and one by way of French, which is itself a little confusing.
    refundere = refundo | Latin | to pour back
      refuser | Old French | to refuse
        ~refuse = refusal, refused | English | to pour back | Latin refundere, “to pour back”, so to give back, so to turn down. Refuse and refund are one verb, which shop assistants know well. Refuse, the rubbish, is what got turned away.
      ~refund = refunds | English | to pour back
    īnfundibulum | Latin | funnel
      fonilh | Occitan | funnel
        ~funnel = funnels | English | pouring-in thing | Latin infundibulum, “a thing to pour in through”, worn down on its way through Provençal to fonilh, and then to funnel. Ships’ funnels came with steam, and they still pour, upward.
    fondre | French | to melt, to cast
      ~fondue | English | melted | French fondue, “melted”, from the same Latin as fuse and refund. The Swiss made it a pot of cheese melted in wine. Dropping your bread in it carries a penalty, which varies by family.
      ~foundry = foundries | English | casting works | French fonderie, from fondre, “to melt, to cast”: a foundry pours molten metal into molds. To found a bell is to cast it. To found a city is another word, from fundus, “bottom”.
      fonte | French | a casting
        ~font = fonts | English | a casting of type | A printer’s font was a casting, French fonte: a set of letters cast in metal. The font in a church is another word, from Latin fons, “spring”.
  *geutaną | Proto-Germanic | to pour
    guttas | Old English | guts
      gut = guts, gutsy | English | channel | Old English guttas, the guts: the pipes things are poured through. A gutter is from Latin gutta, “drop”, a different word that runs in the same direction.
    gēotan = goten | Old English | to pour
      ingot = ingots | English | metal poured in | Probably in and Old English goten, “poured”: first the mold, then the bar that came out of it. French borrowed it back as lingot, with the article stuck on.
    geysa | Old Norse | to gush
      ~geyser = geysers | English | gusher | Geysir is one hot spring in Iceland, “the gusher”, from geysa, “to gush”. It lent its name to all the others, and in Britain to a gas water heater.
+ fundere | English | transfusion, transfuse, infuse, infusion, profuse, profusion, diffuse, diffusion, suffuse, effusive, effusion, fusible
+ fondre | English | fondant
!! fund = funds, foundation, fundamental, founder | Latin fundus, the bottom of something. It sounds just like this one, but it’s on its own.
! chemistry = alchemy, chemical, chemist | Maybe from Greek khymos, juice, from this root. Maybe from Kemet, black land, an old name for Egypt. Nobody knows, so no points.
!! fountain = fount | Latin fons, a spring, flows too, but from another source.
! useless = vain, pointless, hopeless, vanity, waste | That’s the meaning. The word is about a leak.
!! fusty | Musty, not melted: it’s from an old French word for a wine barrel.

# flour
? The root opens its petals. Its kin include {a sunny American state = Florida ~ California, Hawaii}, {an old gold coin = florin ~ ducat, doubloon, guinea}, and {the thin metal sheet you wrap leftovers in = foil ~ aluminum}.
*bʰleh₃- | PIE | to bloom
  flōs = floris | Latin | flower
    flor = flour, flur | Old French | flower
      ~flower = flowers, flowery | English | bloom | Old French flor, from Latin flos. Old English had blōstm, blossom, from the same root by the Germanic road. English took the French word as well, and kept both.
      ~flour | English | finest part of the meal | Flour and flower were one word: the flower of the wheat, its finest part. They were spelled any which way until about 1800, when the dictionaries told them apart.
    flōrēre = floreo | Latin | to bloom
      florir | Old French | to bloom
        ~flourish = flourishing | English | to bloom | To flourish is to bloom, and then to do it with style. A flourish on a signature, or on a trumpet, is a little showing off.
    fiorino | Italian | coin of Florence
      ~florin = florins | English | coin of Florence | A gold coin of Florence, first struck in 1252 with a lily, the city’s flower, on one side. Florence itself, Florentia, probably means “flourishing”.
    Pascua Florida | Spanish | flowery Easter
      ~Florida | English | flowery | Ponce de León sighted it at Easter 1513, Pascua Florida, the “flowery feast”, and the name stuck to the land.
  *blōmô | Proto-Germanic | flower
    blóm | Old Norse | flower
      ~bloom = blooms, blooming | English | flower | Old Norse blóm. English already had blossom, from the same root, and took this one too, so a garden can bloom and blossom without repeating itself.
    blōstm | Old English | flower
      blossom = blossoms | English | flower
  *bladą | Proto-Germanic | leaf
    blæd | Old English | leaf
      blade = blades | English | leaf | Old English blæd was a leaf, the part of a plant that opens out flat. A blade of grass still is one. Swords and razors got the word because theirs are flat and thin too.
  folium | Latin | leaf
    foille | Old French | leaf
      ~foil = foils, tinfoil | English | thin leaf | Latin folium, a leaf. Foil was a thin leaf of metal; tinfoil was tin before it was aluminum. To foil a plot is another word, from French fouler, to trample.
    portafoglio | Italian | case for papers
      ~portfolio = portfolios | English | carry-leaves | Italian portafoglio, a case for carrying loose leaves of paper. A minister without portfolio has no department, and so nothing to carry.
  φύλλον = phyllon | Ancient Greek | leaf
    ~chlorophyll | English | green leaf | Greek khloros, pale green, and phyllon, leaf. Two French chemists named it in 1817. Phyllon is the Greek cousin of foil and portfolio.
+ flōs | English | floral, florist, florid, flora, floret, floriculture, efflorescence, deflower, cauliflower
+ folium | English | foliage, folio, trefoil, cinquefoil, exfoliate, millefeuille
+ φύλλον | English | phyllo, filo
!! floor = flooring | Only one letter away, but floor is Germanic for flat ground, from another root.
! blood = bleed, bloody | Some say blood was named for bursting out, like a bud. No one has proved it, so no points.
! bread = dough, wheat, grain, bake, mill, meal, cake | Close to the kitchen, not to this family.
!! flow = fluid, fluent, flood, flux | Those pour rather than open out. Other roots.

# color
? The root covers things up. Its kin hide things as well: {a monk in a little room = cell}, {a nymph who kept a sailor for seven years = Calypso}, and {the place nobody wants to go = hell}.
*ḱel- | PIE | to cover, to hide
  color = colos | Latin | color, covering
    ~color = colors, colour, colours, colorful | English | covering | Latin color is thought to have meant “a covering” first: the skin of things, whatever hides what’s underneath. Which is more or less what a coat of paint is for.
  cēlāre = celo | Latin | to hide
    ~conceal = concealed, concealment | English | to hide
  cella | Latin | storeroom, small room
    ~cell = cells | English | small room | Latin cella, a small storeroom. Monks lived in cells, then prisoners, and in 1665 Robert Hooke saw rows of little rooms in a slice of cork and called them cells too.
    ~cellar = cellars | English | storeroom | Latin cellarium, a storeroom. The salt cellar on the table is another word, French salière, “salt box”, which English heard as cellar and wrote down that way.
  occulere = occulo, occultus | Latin | to cover over
    ~occult | English | hidden | Latin occultus, “covered over”. Astronomers still say occultation when the moon hides a star. The rest of us keep occult for the hidden knowledge on the other shelf.
  supercilium | Latin | eyebrow
    ~supercilious | English | eyebrow-raising | Latin supercilium, the eyebrow, “above the eyelid”: cilium, the lid, is the eye’s cover. Supercilious people raise an eyebrow at you, and that is the whole of the word.
  *haljō | Proto-Germanic | the hidden place
    hel | Old English | hell
      hell = hells, hellish | English | the hidden place | The hidden place, Old English hel, from the same root as conceal. In Norse myth Hel was also the goddess who kept it. Missionaries used the old word rather than make up a new one.
  *hallō | Proto-Germanic | covered place
    heall | Old English | hall
      hall = halls, hallway | English | covered place | A roofed place, a covered one: hell and hall are both from hiding. In Beowulf the great hall is where everyone feasts, until something comes in out of the dark.
    hǫll | Old Norse | hall
      ~Valhalla | English | hall of the slain | Old Norse Valhǫll, “hall of the slain”, where Odin feasts the warriors who died in battle. They fight all day, heal overnight, and dine on a boar that is back in one piece by morning.
  *helmaz | Proto-Germanic | covering
    helm | Old English | helmet
      helmet = helmets | English | head cover | Old English helm, a covering for the head; the -et is a little French ending. A ship’s helm, where you steer, is another word altogether, a handle.
  καλύπτω = kalypto | Ancient Greek | to cover
    ~apocalypse = apocalyptic | English | uncovering | Greek apokalypsis, “uncovering”: a revelation, which is what the last book of the Bible is called in Greek. The end of the world came along with it.
    ~Calypso | English | she who hides | The nymph who kept Odysseus on her island for seven years: her name seems to mean “she who hides”. Calypso, the music, may only have borrowed her name.
    ~eucalyptus | English | well covered | “Well covered”: the eucalyptus flower bud wears a lid, which pops off when it blooms. A French botanist named the tree in 1788.
+ color (Latin) | English | colorless, discolor, watercolor, colorize, coloration, Technicolor
+ cella | English | cellular, cellarage
+ occulere | English | occultation, occultism
+ heall | English | hallmark
!! cello = cellist | Short for violoncello, a big little viola. It has never been underground.
! dye = paint, hue, tint, shade, red, blue, green | That’s what it is. The word is about hiding.
!! collar = colony, column | Latin collum, the neck, is next door, but not family.
!! heal = health, whole, holy, hale | Very close in sound, but those are wholeness, not hiding.

# compliment
? {Its twin, one letter off, rounds a set out = complement}. {A swear word can stuff a gap in a sentence = expletive}, and {a Greek doctor’s word for too much blood now means too much of anything = plethora}. {The horn on a Thanksgiving table overflows with it = plenty}, and {it’s what you do when you follow the rules, grumbling or not = comply}.
*pleh₁- | PIE | to fill
  *fullaz | Proto-Germanic | full
    full | Old English | full
      full = fully, fullness | English | filled | Old English full. Fill is its verb, made by changing the vowel, the way food gave feed. Fulfill says it twice, to be sure.
  plēre = pleo | Latin | to fill
    complēre = compleo, completus | Latin | to fill up
      complēmentum | Latin | a filling up
        ~complement = complementary | English | what fills up
        cumplimiento | Spanish | fulfillment, courtesy
          ~compliment = compliments, complimentary | English | courtesy done | Compliment and complement are one Latin word, complementum, “a filling up”. One came straight from Latin; the other went through Spanish and Italian, where you fulfilled a courtesy by saying something nice.
      ~complete = completely, completion | English | filled up
      complire | Italian | to fulfill
        ~comply = compliance, compliant | English | to fulfill | Complete, in Italian dress: complire, to fulfill, then to do the polite thing, then to do as you’re told.
      acomplir | Old French | to fill up
        ~accomplish = accomplished, accomplishment | English | to fill up | Old French acomplir, “to fill up”. In Pride and Prejudice an accomplished woman must paint tables, cover screens and net purses, and Mr Darcy wants her to read as well.
    supplēre = suppleo | Latin | to fill up from below
      ~supply = supplies, supplement | English | to fill up from below | Latin supplere, “to fill up from below”: to make up what’s missing. Supple is another word, from supplex, “bending”; they only look alike.
    explēre = expleo | Latin | to fill out
      ~expletive = expletives | English | filler | Latin explere, “to fill out”. An expletive was a word that filled out a line of verse without adding any meaning. Swear words do exactly that, which is how they got the name.
    plēnus | Latin | full
      plenté | Old French | fullness
        ~plenty = plentiful | English | fullness | Latin plenitas, “fullness”, worn down in French to plenté. It came to England with the Normans, who brought a great deal else besides.
  plūs = pluris | Latin | more
    ~plus | English | more | Latin plus, “more”: fuller, from the root of full. The sign + is thought to be a scribbled et, “and”.
  πλῆθος = plethos | Ancient Greek | fullness, crowd
    ~plethora | English | overfullness | Greek plethore, “fullness”: a doctor’s word for too much blood, which was cured by bleeding. A plethora of choice isn’t usually treated that way.
+ full (Old English) | English | fill, filling, filled, fulfill, fulfil, fulfillment, refill, landfill
+ plēre | English | deplete, depletion, replete, repletion, implement, compline
+ plēnus | English | plenary, plenitude, plenipotentiary, plenteous, replenish
+ plūs | English | plural, plurality, surplus, pluralism, nonplus, nonplussed
+ πλῆθος | English | plethoric
! praise = flattery, flatter, kudos, admire, admiration | That’s what it is. The word is about making something whole.
!! plump = plum | Round, yes, but Dutch plomp, blunt, from another family.
!! complicate = complex, complicated, complicity | Folded together: another root, the one in ply and duplex.
!! please = pleasure, pleasant, pleasing | Latin placere, to please, is another family, though it fits the meaning.

# vowel
? The root speaks. Its kin {answer a calling = vocation}, {pick a fight = provoke}, and {sing a war for twenty-four books, led by a Muse who also names a steam organ = calliope}.
*wekʷ- | PIE | to speak
  vōx = vocis, vox | Latin | voice
    vōcālis | Latin | sounding
      vouel | Old French | vowel
        ~vowel = vowels | English | sounding letter | Latin vocalis littera, “a sounding letter”: one you can say on its own. A consonant only “sounds with” a vowel. Vowel is vocal, worn smooth in French.
      ~vocal = vocalist | English | of the voice
    vois | Old French | voice
      ~voice = voices | English | voice | Latin vox, by way of French vois. A vox pop is vox populi, “the voice of the people”, which an old proverb calls the voice of God. Reporters mostly ask it about the weather.
  vocāre = voco | Latin | to call
    vocātiō | Latin | a calling
      ~vocation = vocational | English | a calling | Latin vocatio, “a calling”: the life God called you to. A vocational school calls you to plumbing, which is at least as useful.
    prōvocāre = provoco | Latin | to call out
      ~provoke = provocative, provocation | English | to call out | Latin provocare, “to call out”: to challenge someone to come out and fight. Provocative still means calling somebody out, one way or another.
    advocātus | Latin | one called to help
      ~advocate = advocacy | English | one called to help | Latin advocatus, “one called to help”: the friend you summoned to speak for you in court. Scotland still calls its barristers advocates.
    vochier | Old French | to summon
      ~vouch = voucher | English | to summon, to answer for | Old French vochier, “to summon”. To vouch for someone was to be called into court to stand behind them. The voucher was the man who came, and then the paper that saved him the trip.
    vocābulum | Latin | name, word
      ~vocabulary | English | stock of names | Latin vocabulum, a name, from vocare: what you call a thing. A vocabulary was first a list of words with their meanings, the kind every schoolchild had to copy out.
  ἔπος = epos | Ancient Greek | word, song
    ~epic = epics | English | of heroic song | Greek epos, a word, then a song, then a long poem about heroes. Epic as “very good” is from the 1980s; Homer would have taken it as his due.
  ὄψ = ops | Ancient Greek | voice
    Καλλιόπη = Kalliope | Ancient Greek | beautiful-voiced
      ~Calliope | English | beautiful voice | The muse of epic poetry, “beautiful-voiced”: kallos, beauty, and ops, voice. The steam organ on a riverboat was named after her, and is beautiful mainly from a distance.
+ vocāre | English | invoke, invocation, evoke, evocative, revoke, revocation, convoke, convocation, equivocal, equivocate, vociferous, irrevocable, avocation
!! avocado = guacamole | Not by birth. Spanish heard Nahuatl ahuacatl and reshaped it into its old word for a lawyer, avocado. Only the spelling is family.
!! vow = vowed, devote, devotion, vote | Latin votum, a promise, is another root, though it sounds like this one.
!! consonant = sound, sonic, sonnet, sonar | That’s the other kind of letter, and another root: Latin sonus.
! speak = speech, say, talk, tell, word | That’s what the root does. The English words for it come from elsewhere.

# dragon
? The root sees, with a stare that never blinks. Look for {a mounted soldier = dragoon ~ cavalryman, knight, hussar, lancer}, {a Transylvanian count = Dracula}, {a herb with a bite = tarragon}, and {a law so harsh it was said to be written in blood = draconian}.
*derḱ- | PIE | to see
  δέρκομαι = derkomai | Ancient Greek | to see clearly
    δράκων = drakon, drakōn | Ancient Greek | serpent, dragon
      dracō = draco, draconis | Latin | dragon, serpent
        dragon | Old French | dragon
          ~dragon = dragons | English | the one who stares | Greek drakon, probably “the one who stares”, from derkesthai, “to see clearly”. A snake has no eyelids and never blinks, and the Greeks seem to have found that unnerving.
          ~dragoon = dragoons | English | musketeer | French dragon was also a short musket that breathed fire, and the soldiers who carried it were dragoons. To dragoon people is to treat them as Louis XIV’s dragoons treated the Protestants of France.
        draca | Old English | dragon
          drake = firedrake | English | dragon | Old English draca, borrowed from Latin draco. Tolkien’s Smaug is a firedrake. The male duck is another drake altogether, and has never breathed fire.
        Dracul | Romanian | dragon, devil
          ~Dracula | English | son of the dragon | Vlad III of Wallachia was Dracula, “son of the Dragon”, because his father belonged to the Order of the Dragon. In Romanian drac also means devil, which suited Bram Stoker nicely.
        dracunculus | Latin | little dragon
          draoncle | Old French | festering sore
            ~rankle = rankled, rankles | English | to fester | Old French draoncle, a festering sore, from Latin dracunculus, a “little dragon”. A sore that won’t heal gnaws like one. So does a grudge that rankles.
      ~tarragon | English | little dragon | Through Arabic tarkhun, probably from Greek drakon: its botanical name, Artemisia dracunculus, means “little dragon”, perhaps for its coiling roots.
      Δράκων = Drakon | Ancient Greek | Draco, lawgiver
        ~draconian | English | as harsh as Draco | Draco, an Athenian whose name meant “dragon”, wrote laws that punished nearly everything with death. Small crimes deserved it, he is said to have explained, and he had nothing worse for big ones.
  दर्शन = darshana, darśana | Sanskrit | seeing
    ~darshan | English | holy sight | Sanskrit darshana, “seeing”: in Hindu worship, the blessing of beholding a god, or a holy person, and of being beheld. The dragon was named for the same act, done with less goodwill.
!! drachma = dram | Greek drachme was a handful, not a stare.
! snake = serpent, lizard, reptile, wyvern | Relatives in the zoo, not in the dictionary.
!! drag = dragnet, dredge, draw | Dragged, not glared: another root.
! see = sight, eye, look, watch | That’s what the root does. These words come from other families.

# female
? The root suckles a baby at the breast. Its family takes in {a lucky cartoon cat = Felix ~ Garfield, Sylvester}, {a Spanish gentleman = hidalgo ~ caballero, don}, and {a plant that tastes of aniseed = fennel ~ anise, licorice}.
*dʰeh₁(y)- | PIE | to suckle
  fēmina | Latin | woman
    fēmella | Medieval Latin | young woman
      femelle | Old French | female
        ~female = females | English | young woman | Latin femella, “a young woman”, from femina. English bent it to rhyme with male in the 1300s, though the two are no relation at all: male is from Latin masculus.
    ~feminine = feminist, feminism, femininity | English | womanly
  fēlīx = felicis | Latin | fruitful, happy
    ~felicity = felicitous, felicitate | English | happiness | Latin felix meant fruitful first, then lucky, then happy, as if the three were one: an arbor felix was a tree that bore fruit.
    ~Felix | English | lucky | Latin felix, lucky. The first cartoon star was a lucky cat: Felix, born on film in 1919.
  fīlius | Latin | son
    ~filial | English | of a son or daughter | Latin filius, “son”, probably “the suckling”. Fitzgerald has it too: Norman French fitz, “son”, so the son of Gerald.
    affīliāre | Medieval Latin | to adopt as a son
      ~affiliate = affiliation, affiliated | English | adopted as a son | Medieval Latin affiliare, “to adopt as a son”. A local station that affiliates with a network has, in Latin at least, been adopted.
    hidalgo | Spanish | son of something
      ~hidalgo | English | nobleman | Spanish hijo de algo, “son of something”: a gentleman, someone whose father was somebody. Don Quixote was one, with a thin horse and a great many books.
  fētus | Latin | offspring
    ~fetus = foetus, fetal | English | offspring | Latin fetus, offspring, a brood, from the same root as female. Foetus, with an o, is an old misspelling, made as early as the 600s.
  fēcundus | Latin | fruitful
    ~fecund = fecundity | English | fruitful
  faenum | Latin | hay
    faeniculum | Latin | little hay
      ~fennel | English | little hay | Latin faeniculum, “little hay”, from faenum, which may come from this root: the yield of a field. Fennel was hay with a scent.
  θηλή = thele, thēlē | Ancient Greek | nipple
    ~epithelium = epithelial | English | on the nipple | Greek thele, a nipple. Frederik Ruysch, a Dutch anatomist, called the skin of the lips epithelium around 1700, for its tiny nipple-shaped bumps. It now lines most of the body.
+ fēmina | English | effeminate, femme, feminize
+ fēlīx | English | infelicity, infelicitous, felicitation, Felicia
+ fīlius | English | filiation, Fitzgerald, Fitzpatrick, Fitzroy, Fitzwilliam
!! male = masculine, man, men, manly | Its partner, but no relation: male is Latin masculus. The rhyme was added by English.
! woman = women, wife, lady, girl, mother | The meaning is right; the words come from other families.
!! feline = cat | Latin feles, a cat, sounds close but isn’t.
!! fertile = fertility | Latin ferre, to bear, gives a similar idea from a different root.
!! fetish | Portuguese feitiço, a charm, from Latin facticius, artificial. It only looks related.

# author
? The root makes things grow. Its relatives {run a sale where the price only climbs = auction}, {give an emperor his month = August}, and {watch the moon fatten = wax}.
*h₂ewg- | PIE | to increase
  augēre = augeo, auctus | Latin | to increase
    auctor | Latin | originator
      autor | Old French | author
        ~author = authors, authorship | English | one who makes things grow | Latin auctor, “one who makes things grow”: a founder, an originator. The h crept in by the 1500s, perhaps under the influence of authentic, which really is Greek and really has one.
      ~authority = authorize, authoritarian | English | the founder’s say | Latin auctoritas, the weight of the auctor. A Roman senator’s auctoritas was his clout: it had no legal force at all, and seldom needed any.
    auctiō | Latin | an increasing
      ~auction = auctions, auctioneer | English | an increasing | Latin auctio, “an increasing”: a sale where the price goes up with every bid. Roman auctions were held under a spear stuck in the ground, the sign of a public sale.
    augmentum | Latin | an increase
      ~augment = augmentation | English | to increase
    Augustus | Latin | venerable
      ~August = august | English | the increased one | Augustus, “venerable”, the title the Roman Senate gave Octavian in 27 BC. The month was renamed for him later. Without its capital, august still means grand.
    auxilium | Latin | help, an increase
      ~auxiliary | English | helping | Latin auxilium, help: more strength. Auxiliary troops were the allies who made a Roman army bigger. Auxiliary verbs, like have and will, help the others.
  *aukaną | Proto-Germanic | to increase
    ēcan = eacian | Old English | to increase
      eke = eked | English | to stretch | Old English ecan, “to increase”. To eke something out is to stretch it to cover more than it should. As an adverb, eke meant “also”, which is where the next word came from.
    ēaca | Old English | an addition
      nickname = nicknames | English | an eke-name | An ekename was an extra name. Said aloud, an ekename became a nekename, and then a nickname. Apron, adder and umpire went the other way: they were once a napron, a nadder and a noumpere.
  *wahsaną | Proto-Germanic | to grow
    weaxan | Old English | to grow
      wax = waxing | English | to grow | To grow, as the moon does: it waxes and wanes. Beeswax is a different word that happens to be spelled the same.
      waist = waists, waistline | English | growth, size | Middle English wast, your growth, your size round the middle, from the same root as the waxing moon. Make of that what you will.
+ auctor | English | coauthor, authoritative
!! auto = automatic, autograph, autonomy, authentic | Greek autos, self, looks like a twin and lent it the h. Different family.
! writer = write, writing, novelist, poet, pen | That’s the job. The word is about making things grow.
!! audio = audience, auditor, audition | Latin audire, to hear. Another root.
! augur = inaugurate | A seer who read birds. Some think the word belongs here; others don’t. No points either way.

# mister
? The root is great. Its family takes in {the big O at the end of the Greek alphabet = omega}, {the great kings of India = maharajah ~ raja}, and {the man who runs a city = mayor}.
*meǵh₂- | PIE | great
  magnus | Latin | great
    magister | Latin | the greater one, teacher
      maistre | Old French | master
        ~master = masters, mastery | English | the greater one | Latin magister, “the greater one”, as minister is “the lesser one”. A master has someone under him; a minister serves someone over him. A prime minister is, in Latin, a servant.
          mister = Mr | English | master | Master, said quickly. In the 1500s Master before a name wore down to Mister, and Mistress to Missus, and then to Miss, and in the 1950s to Ms.
          mistress = Mrs, Miss, missus, Ms | English | the woman in charge
    maior | Latin | greater
      maire | Old French | mayor
        ~mayor = mayors | English | the greater one | Latin maior, “greater”, through French maire. The mayor is the major person in town. A major, in the army, is a greater captain; a major key, a greater third.
      ~major = majority | English | greater
      maiestās | Latin | greatness
        ~majesty = majestic | English | greatness
    maximus | Latin | greatest
      ~maxim = maxims | English | the greatest premise | Medieval Latin maxima propositio, “the greatest premise”: a principle so basic that you reason from it. Proverbs took the name because they claim the same.
    ~magnify = magnifying, magnificent | English | to make great | Latin magnificare, “to make great”. Mary’s song in Luke begins “My soul doth magnify the Lord”, long before anyone ground a lens. Magnifying glasses only make things look great.
  μέγας = megas | Ancient Greek | great
    ~omega | English | big o | Greek o mega, “big o”, as omicron is o mikron, “little o”. The last letter of the alphabet is a large o. Alpha and omega, the first and the last, are an a and an oversized o.
  महा = maha, mahā | Sanskrit | great
    ~maharaja = maharajah, maharani | English | great king | Sanskrit maha-raja, “great king”. Raja is from the same root as Latin rex and English reign. Mahatma is maha-atman, “great soul”, the name India gave Gandhi.
  *mikilaz | Proto-Germanic | great
    micel = mycel | Old English | great
      much | English | a great deal | Old English micel, “great”, worn down to much. Scots kept the old form as mickle, and “many a mickle makes a muckle” gets it slightly wrong: mickle and muckle are the same word, both meaning a lot.
+ magnus | English | magnitude, magnificence, magnate, magnanimous, magnum
+ magister | English | magistrate, magisterial, maestro
+ maximus | English | maximum, maximize, max
+ maior | English | majordomo, majuscule
+ μέγας | English | mega, megalith, megaphone, megalomania, megalomaniac
+ महा | English | mahatma, Mahayana
+ micel | English | mickle, muckle
/ mega-, megalo- | μέγας | megalith*, megalomania*, megaphone*
!! sir = sire, senior, señor, monsieur | Another title, from Latin senior, older. Different root.
!! mist = misty, mystery, mystic | Mystery is Greek, about closed lips. Mist is just mist.
!! minister = minor, minus, minimum | The lesser one, from another root: the opposite of this tree.
! man = men, gentleman, guy | The meaning is right; the words come from other families.
! magic = magician, mage, magus | Persian magus, a priest, may or may not be related. Nobody knows, so no points.

# menu
? The root makes things small. Its relatives {dance in tiny steps = minuet}, {chop meat fine = mince ~ grind}, {fill a bowl with beans and pasta = minestrone}, and {sang for their supper in a castle = minstrel ~ troubadour, bard}.
*mey- | PIE | small, to lessen
  minuere = minuo, minutus | Latin | to make smaller
    minūtus | Latin | made small
      menu | French | small, detailed
        ~menu = menus | English | small, detailed | French menu, “small, detailed”, from Latin minutus. The menu was the detailed list of dishes, in small print, and came to English in the 1830s with the French restaurant.
        menuet | French | small, dainty
          ~minuet = minuets | English | dance of small steps | French menuet, “small, dainty”: a dance of tiny steps, all the rage at Versailles. Mozart wrote his first ones when he was five.
      ~minute = minutes | English | small part | Medieval Latin pars minuta prima, “the first small part”, one sixtieth of an hour. The second small part, pars minuta secunda, is the second. A minute amount is the same word, said smaller.
      mincier | Old French | to make small
        ~mince = minced, mincemeat | English | to cut small | Old French mincier, “to make small”. Mincemeat was chopped meat, and still has suet in it, though the meat itself has mostly gone. Not mincing words means not cutting them up small.
    ~diminish = diminutive | English | to make smaller
  minor | Latin | smaller, less
    ~minor = minority | English | smaller
    minister | Latin | the lesser one, servant
      ~minister = ministers, ministry | English | servant | Latin minister, “the lesser one”, a servant, as magister is the greater. A minister of state is, in Latin, a very senior servant.
      minestra | Italian | soup, what is served
        ~minestrone | English | big soup | Italian minestra, soup, from minestrare, “to serve”: whatever the servant dished out. Minestrone is the big helping.
      menestrel | Old French | servant, minstrel
        ~minstrel = minstrels | English | servant | Old French menestrel, from Late Latin ministerialis, a servant: a minstrel was a household servant who happened to sing. Minister and minstrel began as the same job.
      mestier | Old French | service, trade
        ~metier = métier | English | trade | French métier, a trade, from Latin ministerium, “service”, worn down so far that only the m and the t are left.
  μείων = meion | Ancient Greek | less
    ~meiosis | English | a lessening | Greek meiosis, “a lessening”: the cell division that halves the chromosomes, named in 1905. Rhetoric had the word first, for understatement, as in “not bad at all”.
+ minuere | English | diminution, minuscule, minutiae, minutia
+ minor (Latin) | English | minus, minimum, minimal, mini, minimize, minimalist, administer, administration
!! menial | From Old French mesnie, a household. It sounds smaller than it is.
! dish = dishes, food, meal, order, course, entree | What’s on it, not where it comes from.
! tiny = little, small, wee, petite | Those mean small too, from other roots.
!! main = maintain, mainly | Another root entirely, and nearly the opposite of this one.

# disaster
? The root shines in the night sky. Its family includes {a footnote mark = asterisk}, {a purple daisy = aster}, {someone who sails a very long way from home = astronaut ~ cosmonaut}, {a rock that may have finished off the dinosaurs = asteroid ~ meteor, meteorite, comet}, and {a picture drawn between dots at night, such as Orion = constellation}.
*h₂stḗr | PIE | star
  *sternǭ | Proto-Germanic | star
    steorra | Old English | star
      star = stars, starry | English | star | Old English steorra, cousin of Latin stella and Greek aster. Actors have been stars since the 1820s, on the stage; film only made more of them.
  stella | Latin | star
    ~stellar | English | of the stars | Latin stellaris, of the stars. Stella, the name, is a star too: Sir Philip Sidney gave it to the woman of his sonnets in the 1580s.
    cōnstellātiō | Late Latin | group of stars
      ~constellation = constellations | English | group of stars | Late Latin constellatio, “a group of stars”. Astrologers used it for the way the planets stood at your birth, which, they said, explained a great deal about you.
  ἀστήρ = aster, astēr | Ancient Greek | star
    ἀστερίσκος = asteriskos | Ancient Greek | little star
      ~asterisk = asterisks | English | little star | Greek asteriskos, “little star”: the * that marks a footnote, or a word nobody ever wrote down, like the starred words on every tree in this game.
    ~asteroid = asteroids | English | star-like | “Star-like”: William Herschel named them in 1802, because through a telescope they looked like points of light, the way stars do, and not like disks, the way planets do.
    ~aster | English | star flower
    ἄστρον = astron | Ancient Greek | star
      astrum | Latin | star
        disastro | Italian | ill-starred
          ~disaster = disasters, disastrous | English | ill-starred | Italian disastro, “ill-starred”: a misfortune blamed on a bad position of the planets. In Hamlet, Horatio speaks of “disasters in the sun” on the night the ghost walks.
      ~astronomy = astronomer | English | star law | Greek astronomia, “star law”: the rules the stars keep. Astrology, “star lore”, was the same subject until the 1600s; then they stopped speaking.
      ~astrology = astrologer | English | star lore
      ~astronaut = astronauts | English | star sailor | “Star sailor”, coined in the late 1920s, decades before anyone went to space. None has yet reached a star, but the name is meant to be encouraging.
+ stella | English | Stella, stellate, interstellar
+ ἄστρον | English | astral, astrophysics, astronomical, astronomically
/ astro- | ἄστρον | astronom*, astrolog*, astronaut*
!! starboard | The steering side of a ship, from steer. Nothing in the sky about it.
! Esther | Perhaps Persian, from this root; perhaps the Babylonian goddess Ishtar. Nobody knows, so no points.
!! catastrophe = calamity, tragedy, accident, crash | A Greek overturning, not a bad night sky.
!! stare = stark, start | The st is a coincidence: other roots.
! planet = comet, moon, sun, galaxy | Those are up there too, but they have their own families.

# company
? The root nourishes, and guards the flock. Its relatives {keep the loaves in a small room off the kitchen = pantry ~ larder}, {lead sheep to grass = pastor ~ shepherd}, and {once hobbled horses, which is how they came to annoy you = pester}.
*peh₂- | PIE | to guard, to feed
  pānis = panis | Latin | bread
    compāniō = companio | Late Latin | bread-sharer
      compaignie | Old French | companionship
        ~company = companies | English | bread-sharers | Late Latin companio, “one you share bread with”: com, with, and panis, bread. It was probably copied from Gothic gahlaiba, a messmate, from hlaifs, a loaf.
      ~companion = companions, companionship | English | messmate
    paneterie | Old French | bread room
      ~pantry = pantries | English | bread room | French paneterie, the bread room. Its neighbor, the buttery, had nothing to do with butter: it kept the butts, the casks of ale and wine.
  pāscere = pasco, pastus | Latin | to feed, to graze
    pāstor = pastor | Latin | shepherd
      ~pastor = pastors, pastoral | English | shepherd | Latin pastor, “one who feeds”: a shepherd. The church took the word for whoever tends a congregation, and kept the flock and the crook along with it.
    pasture | Old French | grazing
      ~pasture = pastures | English | grazing | Late Latin pastura, “feeding”: the grass is the meal and the field the dining room. A horse put out to pasture is retired, with board.
      pasturon | Old French | hobble
        ~pastern = pasterns | English | hobble | The hobble tied to a grazing horse’s leg, then the part of the leg it was tied to. Samuel Johnson defined it as the knee. Asked why, he said: “Ignorance, madam, pure ignorance.”
    empestrer | Old French | to hobble
      ~pester = pestering, pestered | English | to hobble | French empestrer, to hobble a grazing horse, so to tangle someone up. Pest, the plague, leaned on it, and the hobble turned into a nuisance.
  *fōdô | Proto-Germanic | food
    fōda | Old English | food
      food = foods | English | food | Old English foda, from the same root as pantry and pasture. The root seems to have meant guarding a herd while it grazed; feeding came out of that.
    fōstor | Old English | nourishment
      foster = fostering, fostered | English | to nourish | Old English fostor, food. A foster parent was the one who fed you, not the one who bore you, and fostering an idea still means feeding it.
  *fōdrą | Proto-Germanic | fodder
    fōdor | Old English | fodder
      fodder | English | dry feed | Old English fodor, dry food for cattle. Falstaff called his ragged recruits “food for powder”. Later wars said cannon fodder, after French chair à canon.
    *fōdr | Frankish | fodder
      ~forage = foraging, forager | English | to look for fodder | French fourrage, from a Frankish word for fodder. An army foraged when it rode out to find feed for the horses, and it took whatever else it found.
+ pānis | English | pannier, panettone, panini, panino
+ compāniō | English | accompany, accompaniment
+ pāscere | English | repast, antipasto, pabulum
+ fōda | English | feed, feeding, fed
!! pastry = paste, pasta | From Greek pasta, a barley porridge. Filling, but no relation.
! bread = loaf, crumb, roll | The right meaning, but a Germanic word. The bread in this tree is Latin.
!! pan = pane, panel, panorama, pandemic | The kitchen pan is Latin patina, a pane is pannus, cloth, and pan- is Greek for all. None of them is bread.
!! pest = pestilence | Latin pestis, a plague. It nudged the meaning of one word here, but it isn’t family.
! firm = business, partner, friend, crew, team | That’s what it means now. The word is about a loaf.

# parliament
? The root throws. Its relatives include {the front room for visitors = parlor ~ lobby, foyer}, {a prisoner’s promise to behave = parole}, and {the curve a ball draws through the air = parabola ~ arc, trajectory}.
*gʷelh₁- | PIE | to throw, to reach
  βάλλω = ballo, ballein | Ancient Greek | to throw
    παραβολή = parabole | Ancient Greek | a putting beside
      parabola | Late Latin | comparison, speech
        parler | Old French | to speak
          parlement | Old French | a talking
            ~parliament = parliaments, parliamentary | English | a talking | Old French parlement, “a talking”. At first the talking was with the king: the Commons chose one member to speak to him for all of them, and they still call that member the Speaker.
          parloir | Old French | talking room
            ~parlor = parlour, parlors | English | talking room | Old French parloir, the room in a monastery where monks were allowed to talk to visitors. Parlor games and ice-cream parlors came much later, and are noisier.
          ~parley = parleys | English | a talk | Old French parlee, “a talk”: a meeting with the enemy, usually under a white flag, to see whether the fighting can stop for a while.
        ~parole = paroled, parolee | English | word of honor | French parole, “word”: a prisoner of war let go on parole gave his word of honor not to fight again. Today’s parolees promise less and are watched more.
        palavra | Portuguese | word
          ~palaver | English | long talk | Portuguese palavra, “word”. Traders used it on the West African coast for a long talk with the locals, and English sailors brought it home to mean a lot of fuss.
        ~parable = parables | English | a comparison | Latin parabola, a comparison: a tale set beside the truth to explain it. Church Latin used it for any word, which is how French got parole and parler.
      ~parabola = parabolas, parabolic | English | a putting beside | Apollonius named the curves: a parabola matches its measure exactly, an ellipse falls short, and a hyperbola overshoots. Anything you throw flies in a parabola.
    σύμβολον = symbolon | Ancient Greek | a token
      ~symbol = symbols, symbolic | English | thrown together | Greek symbolon, “a thing thrown together”: a token broken in two, so two strangers could prove who they were by matching the halves.
    πρόβλημα = problema | Ancient Greek | thrown forward
      ~problem = problems | English | thrown forward | Greek problema, “something thrown forward”: an obstacle in your path, or a question put to you to solve. Either way, something has landed in front of you.
    διάβολος = diabolos | Ancient Greek | slanderer
      dēofol | Old English | devil
        devil = devils | English | slanderer | Greek diabolos, “slanderer”, one who throws accusations across at you. The Greek Bible used it to translate Hebrew satan, the accuser.
      ~diabolical = diabolic | English | devilish
    ballista | Latin | catapult
      ~ballistic = ballistics | English | of throwing | Latin ballista, a giant crossbow for hurling stones. A missile goes ballistic when its engine stops and it’s just a thrown thing, and so does a person who loses their temper.
+ parler | English | parlance
+ βάλλω | English | emblem, hyperbole, hyperbola, metabolism, metabolic, embolism, anabolic, catabolism
!! ball = balloon, bowl | Round things from other roots. Throwing them doesn’t count.
! ballet = ballad, ballroom | Perhaps from Greek for dancing, which may or may not be from this root. Nobody knows, so no points.
! government = senate, congress, council, assembly | Other ways of sitting down to talk, from other roots.
!! parachute = parasol, paramedic, paragraph | Those have a para- too, but nothing thrown after it.
! speak = speech, talk, say, tell, word | That’s what it came to mean. The words come from other families.

# physics
? The root grows, and so exists. It gave English {half of its busiest verb = be}, {a little devil that began as a graft = imp}, and {the man next door = neighbor}.
*bʰuH- | PIE | to grow, to become, to be
  φύω = phyo, phyein | Ancient Greek | to grow, to bring forth
    φύσις = physis | Ancient Greek | nature, growth
      ~physics = physical | English | natural things | Greek ta physika, “natural things”, Aristotle’s lectures on nature. His editors put the next book after it and called it ta meta ta physika, “the ones after the natural things”: metaphysics.
      ~physician = physicians, physic | English | doctor of physic | A doctor of physic, which was natural science, and then medicine. Doctors kept the old name, so the scientists needed a new one: William Whewell coined physicist in 1840.
    φυτόν = phyton | Ancient Greek | a plant
      ~neophyte = neophytes | English | newly planted | Greek neophytos, “newly planted”. Saint Paul used it for a new convert, who shouldn’t be made a bishop too soon in case he grew proud. Now it’s any beginner.
    ἔμφυτος = emphytos | Ancient Greek | implanted
      ~imp = imps, impish | English | a graft | Old English impa, a graft, from Greek emphytos, “implanted”. An imp was a young shoot, then a child of a noble house, then a child of the Devil, and at last any child up to no good.
  futūrus = futurus, fui | Latin | about to be
    ~future = futures | English | about to be | Latin futurus, “about to be”. Latin built part of its verb to be from this root: fui, “I was”, and futurus, “going to be”: the past and the future from one stem.
  *beuną | Proto-Germanic | to become
    bēon | Old English | to be, to become
      be = been, being | English | to be | Old English beon, which first meant “to become”. English stitched one verb together from three roots: am and is from one, was and were from another, and be, been and being from this one.
  *būaną | Proto-Germanic | to dwell
    nēahgebūr | Old English | near-dweller
      neighbor = neighbour, neighbors, neighborhood | English | near-dweller | Old English neahgebur, “near-dweller”: neah is nigh, and a gebur was a farmer. Your neighbor was whoever farmed next door.
    boer | Dutch | farmer
      ~boor = boors, boorish | English | farmer | Dutch boer, a farmer, from the same root as the second half of neighbor. Townspeople looked down on farmers, so a boor became rude. The Boers of South Africa kept the first meaning.
    byldan | Old English | to build
      build = builds, built, building | English | to make a dwelling | Old English byldan, “to make a dwelling”, from bold, a house. German has bauen, to build, from the same root, and so the Bauhaus, the house of building.
    búa = bua | Old Norse | to dwell
      ~booth = booths | English | a shelter | Old Norse buth, a shelter, from bua, to dwell. Market stalls and polling booths are still homes, of a sort, for a day.
      ~bylaw = bylaws, byelaw | English | town law | Old Norse byjarlog, “town law”: a by was a farm or a town, as in Derby, Whitby and Grimsby. A bylaw was the local rule, not the law of the land.
      húsbóndi = husbondi | Old Norse | householder
        ~husband = husbands, husbandry | English | householder | Old Norse husbondi, “house-dweller”: the master of a household. Husbandry is running a farm well, and a husband was a householder long before he was anyone’s spouse.
+ φύσις | English | physicist, physiology, physiological, physiotherapy, physio, metaphysics, metaphysical, physique, physiognomy
+ *būaną | English | bower, bowerbird
! nature = natural, native | Latin natura, birth. Another root.
! is = am, are, was, were | The rest of the verb, from two other roots. English stitched them together.
!! psychology = psyche, psychic | Greek psyche, breath. Another root, and another faculty.
!! fiscal = fisc | Latin fiscus, a money basket. It sounds the part, but it only counts money.
! wife = spouse, bride | The other half, from other families entirely.

# paradise
? The root kneads clay into shape. Kneading also gave English {unbaked bread = dough}, {a made-up tale = fiction ~ lie, myth, fable}, and {the woman who once made the loaves = lady}.
*dʰeyǵʰ- | PIE | to knead, to shape clay
  pairidaēza = pairidaeza | Avestan | walled enclosure
    παράδεισος = paradeisos | Ancient Greek | a royal park
      paradīsus = paradisus | Late Latin | paradise
        ~paradise = paradises | English | walled garden | Avestan pairidaeza, “a wall around”: the Persian kings’ walled parks, full of trees and game. Greek soldiers called them paradeisos, and the Greek Bible used the word for Eden.
        parevis | Old French | church forecourt
          ~parvis | English | church forecourt | Old French parevis, from paradise: the walled court in front of a church. Old St Peter’s in Rome had one called the Paradise, and the name passed to church forecourts in general.
  fingere = fingo, fictus | Latin | to shape, to make up
    ~fiction = fictional, fictitious | English | a shaping | Latin fictio, “a shaping”, from fingere, to shape, the way a potter shapes clay. A fiction is something made up, in the most literal sense: somebody made it.
    figūra = figura | Latin | a shape
      ~figure = figures, figurine | English | a shape | Latin figura, “a shape”, from the same verb as fiction. To figure something out is to give it a shape. A figurine is a little one, still often made of clay.
    effigiēs = effigies | Latin | a likeness
      ~effigy = effigies | English | a likeness | Latin effigies, “a likeness shaped out”. Effigies on tombs are carved in stone. The ones burned on bonfires are made of straw and old clothes, and are rarely flattering.
    feindre | Old French | to pretend
      ~feign = feigned, feigning | English | to pretend | Old French feindre, to shape, so to make up, so to pretend. The feint, a fencer’s fake attack, is the same word, done with a sword.
      ~faint = fainted, faintly | English | feigned, then weak | Old French faint, “feigned”: first pretended, then sluggish, then weak. To faint was to lose heart, and then to lose consciousness, which is hard to fake convincingly.
  *daigaz | Proto-Germanic | dough
    dāh | Old English | dough
      dough = doughy, doughnut | English | kneaded stuff | Old English dah, the kneaded stuff. A doughnut was a nut-sized lump of it, fried. Dough has also been slang for money since the 1850s.
  *daigjǭ | Proto-Germanic | kneader
    dǣge | Old English | kneader, maid
      dairy = dairies | English | the maid’s room | The room of the deie, the maid: first the woman who kneaded the bread, then the one who made the butter and cheese. The room was named after her, and then the farm.
    hlǣfdīge | Old English | loaf-kneader
      lady = ladies | English | loaf-kneader | Old English hlaefdige, “loaf-kneader”: the woman of the house, who made the bread. The lord was hlaford, the loaf-ward, who guarded it.
+ fingere | English | figment, fictile, feint
+ figūra | English | configure, disfigure, transfigure, figurative
! heaven = heavenly, eden, sky | Where it ended up, not where it came from. Other roots.
!! parade = parody, parasol | A different para-, and no wall in it.
! garden = park, orchard, yard | The meaning is right. The word is about a wall.
!! fig = figs | Latin ficus, the fruit of Eden’s first clothing. No relation to the shaping verb.
! clay = mud, pottery, potter | The right material, but other roots.

# toilet
? The root weaves, and builds. Its relatives include {the words on your phone = text}, {the paper you blow your nose on = tissue ~ handkerchief, Kleenex}, and {a long dog bred to go down holes after badgers = dachshund}.
*teḱs- | PIE | to weave, to build
  texere = texo, textus | Latin | to weave
    tēla = tela | Latin | a web, cloth
      toile | French | cloth
        toilette | French | little cloth
          ~toilet = toilets | English | little cloth | French toilette, “a little cloth”: the cover on a dressing table. Then the brushes and pots on it, then getting dressed, then the dressing room, and in America by 1890 the room with the plumbing.
      ~subtle = subtly, subtlety | English | finely woven | Latin subtilis, fine, probably sub tela, a thread under the warp. A subtle point has threads too fine to see. Scholars put the b back in, and nobody has ever said it.
    textus | Latin | a weave, a text
      ~text = texts, textual | English | a weave | Latin textus, “a weave”: the way words are woven together. The Middle Ages used it for the words of the Bible itself. Now you send them.
      ~context = contexts | English | woven together | Latin contextus, “woven together”: the threads around a word that hold it in place. Taken out of context, a word is a loose thread.
    ~texture = textures | English | the weave
    ~textile = textiles | English | woven
    tissu | Old French | woven cloth
      ~tissue = tissues | English | woven cloth | Old French tissu, a rich woven ribbon. Tissue paper was laid between folds of fine cloth, and around 1800 anatomists named the body’s tissues for looking woven.
  τέκτων = tekton | Ancient Greek | carpenter, builder
    ~architect = architects, architecture | English | chief builder | Greek arkhitekton, “chief builder”: arkhi, chief, as in archbishop, and tekton, carpenter. In the Gospels, Joseph is a tekton.
    ~tectonic = tectonics | English | of building | Greek tektonikos, “of building”. Geologists took it for the building of the earth’s crust, whose plates move about as fast as your fingernails grow.
  τέχνη = tekhne | Ancient Greek | craft
    ~technology = technological | English | craft study | Greek tekhne, craft, the skill of a maker such as a carpenter. Technology was a treatise on the arts in the 1600s; machines took the word over in the 1800s.
  *þahsuz | Proto-Germanic | badger
    Dachs | German | badger
      ~dachshund = dachshunds | English | badger dog | German Dachs-Hund, “badger dog”, bred to follow badgers into their setts. Dachs probably means “the builder”, for the badger’s tunnels, from this root.
+ texere | English | pretext
+ textus | English | textbook, subtext, hypertext
+ τέχνη | English | technique, technical, technician, polytechnic, pyrotechnics
+ toilette | English | toiletries, toiletry
! loo = lavatory, bathroom, restroom, WC | Polite ways round the same room, from other roots.
!! toil = toils | Hard toil comes from Old French for stirring up a fuss, from another root. Only a hunter’s toils, the nets, were made of this cloth.
!! tile = tiles | Latin tegula, a roof covering. Roof, not loom.
!! tax = taxi, taxation | Latin taxare, to rate and charge. It sounds the part, but it’s another root.
! weave = web, weft, weaver | The meaning of the root, but Germanic words from another one.

# dainty
? The root takes what fits, and accepts it. Its relatives {put up streamers for a party = decorate}, {believe two things that can’t both be right = paradox}, and {call a teacher by a title now heard in hospitals = doctor}.
*deḱ- | PIE | to take, to fit, to accept
  dignus | Latin | worthy, fitting
    dignitās = dignitas | Latin | worthiness
      deintié = deintie | Old French | worthiness, a delicacy
        ~dainty = dainties, daintily | English | worthy | Old French deintie, “worthiness”, from Latin dignitas. A dainty was a dish worthy of a lord, a delicacy. Only later did the word shrink to mean small and delicate.
      ~dignity = dignified, dignitary | English | worthiness | Latin dignitas, worthiness. The same word became French deintie, so dignity and dainty are one word that went two ways, one stately and one delicate.
    desdeignier | Old French | to scorn
      ~disdain = disdainful | English | to think unworthy | Old French desdeignier, “to think unworthy”: the opposite of deigning. To disdain something is to decide it isn’t fit for you.
    ~deign = deigned, deigns | English | to think worthy | Latin dignari, “to think worthy”. Deigning to do something means deciding it’s worthy of you, which is a compliment to it, of a sort.
  decēre = decet | Latin | to be fitting
    ~decent = decency, indecent | English | fitting | Latin decens, “fitting”. Decent clothes are fitting ones, and a decent wage fits your needs. Indecent was whatever didn’t fit, and it still is.
    decus = decor | Latin | ornament, honor
      ~decorate = decoration, decor, decorum | English | to honor, to adorn | Latin decus, an honor, an ornament. A decorated soldier wears honors, a decorated cake wears ornaments. Decorum is behavior that fits.
  docēre = doceo, doctus | Latin | to teach
    ~doctor = doctors | English | teacher | Latin doctor, “teacher”. Medieval universities made doctors of law and theology long before physicians took the title over.
    ~document = documents | English | a lesson, a proof | Latin documentum, “a lesson”, then an example, then a proof. A document still proves something, which is why people keep so many of them.
    ~docile | English | teachable
  discere = disco | Latin | to learn
    ~disciple = disciples | English | learner | Latin discipulus, a learner, from discere, “to learn”: the other side of this root’s teaching. Discipline was what a learner got, in both senses.
  δοκέω = dokeo, dokein | Ancient Greek | to seem, to think
    ~dogma = dogmatic | English | what seems good | Greek dogma, “what seems good”. Decrees opened with edoxe, “it seemed good”, to the council or the people, and a dogma was what they had decided.
    δόξα = doxa | Ancient Greek | opinion, glory
      ~orthodox = orthodoxy | English | right opinion | Greek orthodoxos, “right in opinion”: orthos, straight, and doxa. Doxa also meant glory, which is why a doxology is a hymn of praise.
      ~paradox = paradoxes, paradoxical | English | beyond belief | Greek paradoxos, “beyond belief”: para, beyond, and doxa, opinion. Zeno’s paradoxes proved, very convincingly, that nothing can move.
+ dignus | English | indignant, indignation, indignity, condign
+ decēre | English | indecorous
+ docēre | English | doctrine, doctrinal, indoctrinate, docent, doctoral
+ discere | English | discipline, disciplinary
+ δόξα | English | doxology, heterodox, unorthodox
! dog = dogs | Just a dog, from nobody knows where. No opinions involved.
!! teach = teacher, token | A root that points and shows, close in sound to this one but another family.
!! delicate = delicacy, delicious, delight | Latin delicatus, pleasing, from another root. The gh in delight is a spelling mistake that stuck.
!! decade = decimal, decimate | Greek deka and Latin decem, ten. Counting, not fitting.
!! didactic | Greek didaskein, to teach. Another root, though it does the same job.

# cholera
? The root shines, in the shades between a lemon and a leaf. Its kin include {a mood of black bile = melancholy ~ depression}, {the gas that smells of swimming pools = chlorine}, and {a Polish coin = zloty}.
*ǵʰelh₃- | PIE | yellow, green, to shine
  χολή = khole | Ancient Greek | bile
    χολέρα = kholera | Ancient Greek | a bilious illness
      ~cholera | English | bile disease | Greek kholera, an illness of the bile. English used it first for anger, then for upset stomachs, and from the 1830s for the epidemic that spread from India along the new trade routes.
      ~choler = choleric | English | yellow bile, anger | Latin cholera, yellow bile, the humor of anger. A choleric person had too much of it. Phlegmatic people had too much phlegm, and sanguine ones too much blood.
    ~melancholy = melancholic, melancholia | English | black bile | Greek melankholia, “black bile”: melas, black, and khole. Too much of it made you gloomy. Dürer engraved Melencolia I in 1514, a winged genius too sad to use her tools.
    ~cholesterol | English | solid bile | Greek khole, bile, and stereos, solid: the stuff was first found in gallstones. The -ol was added when chemists decided it was an alcohol, which it is, chemically, if not at parties.
  χλωρός = khloros | Ancient Greek | pale green
    ~chlorine | English | the green gas | Greek khloros, “pale green”. Humphry Davy named the gas in 1810 for its yellow-green color. Chlorophyll is “green leaf”, and chloroform was named after chlorine.
    ~Chloe | English | young green shoot | Greek Khloe, “young green shoot”, a title of Demeter, goddess of the harvest, in spring. Daphnis and Chloe, an ancient Greek romance, made it a shepherdess’s name.
  *gelwaz | Proto-Germanic | yellow
    geolu | Old English | yellow
      yellow = yellows, yellowish | English | yellow | Old English geolu, from the same root as gold and gall: the root covered every shade from yellow to green. Yellow meaning cowardly turned up in America in the 1850s.
      yolk = yolks | English | the yellow part | Old English geoloca, “the yellow part”, from geolu, yellow. For centuries it was often spelled yelk, which kept the color in plain sight.
  *gulþą | Proto-Germanic | gold
    gold = golden | English | the yellow metal | Old English gold, “the yellow metal”, shared by every Germanic language. The Romans called it aurum, from another root, which is why its symbol is Au.
  *gallǭ | Proto-Germanic | bile
    gealla | Old English | bile
      gall = gallbladder, gallstone | English | bile | Old English gealla, bile, the bitterest thing in the body. Having the gall to do something is having bitter nerve. The gall on an oak leaf is another word.
  *zolto | Proto-Slavic | gold
    ~zloty = zlotys | English | golden | Polish zloty, “golden”, the coin, from zloto, gold. The Slavic word for gold and the English one are the same word, with a z where English has a g.
  zar = زر | Persian | gold
    ἀρσενικόν = arsenikon | Ancient Greek | yellow orpiment
      ~arsenic | English | golden | Persian zar, gold, gave zarnik, “golden”: the yellow mineral orpiment. Greeks heard arsenikon, “manly, potent”, and spelled it that way. The poison came later.
+ χλωρός | English | chlorophyll, chloroform, chloride, chlorinated
/ chloro-, chlor- | χλωρός | chlorine*, chlorophyll*, chloroform*, chlorinat*, chlorid*
! jaundice = jaundiced | French jaune, the color itself, from Latin galbinus, whose roots nobody is sure of. No points.
!! choir = chorus, choral | Greek khoros, a dance. It sounds like the start of this word, and nothing more.
!! green = grass, grow | Green is from the root that grows. This one shines.
! glass = glow, gleam, glitter, glimmer, glint, glisten, gloss, glare | Shiny words that may be cousins of this root, or may not. Nobody knows, so no points.
!! humor = humour, humors | Latin umor, a fluid. The four humors were the body’s fluids, and this word names one of them.

# cabbage
? The root is the top of your body. Its relatives {count farm animals as property = cattle ~ livestock}, {tie a square of cloth over the hair = kerchief ~ headscarf, bandanna, scarf}, and {pack younger sons off to the army = cadet}.
*kaput- | PIE | head
  caput = capitis | Latin | head
    caboche | Old French | head
      ~cabbage = cabbages | English | head | Northern French caboche, a joke word for a head, like noggin. Gardeners still say a cabbage is heading up. The older English name was cole, as in coleslaw, from another root.
    capitālis = capitalis | Latin | of the head
      ~capital = capitals, capitalism | English | of the head | Latin capitalis, “of the head”. A capital crime cost you your head, a capital city is the head of a country, and a capital letter stands at the head of a sentence.
      capitāle = capitale | Medieval Latin | property, stock
        ~cattle | English | property | Medieval Latin capitale, property, counted by the head. Northern French made it catel, and English kept it for the animals that were most of a farmer’s wealth. A head of cattle says it twice.
        ~chattel = chattels | English | movable property | Old French chatel, “property”: the Paris spelling of the word the north made catel. Goods and chattels are everything you own that can be moved, and in old law that took in the cows.
    capitāneus = capitaneus | Late Latin | chief
      ~captain = captains | English | the one at the head | Late Latin capitaneus, “chief”. Chieftain is the same word, through French. Italian capo and Spanish caudillo come from the same head, by other roads.
    capitulum | Latin | little head
      ~chapter = chapters | English | little head | Latin capitulum, “a little head”: a heading in a book, then the section under it. Monks read a chapter of their rule each day, and met to do it in the chapter house.
    chief = chef | Old French | head
      ~chief = chiefs | English | head | Old French chief, “head”. A commander in chief is at the head of everything. The head of a kitchen is the same word in modern French: chef.
      ~mischief = mischievous | English | a bad end | Old French meschief, “a bad end”: mes, badly, and chief, so the way a thing comes to a head. It meant disaster at first, and shrank to naughtiness in the 1700s.
      ~achieve = achievement | English | to bring to a head | Old French achever, from a chief, “to a head”: to finish. In heraldry a coat of arms is an achievement, and a hatchment, the painted one hung up at a funeral, is the same word, worn down.
      ~kerchief = kerchiefs, handkerchief | English | head cover | Old French couvrechief, “cover-head”, a cloth for the hair. A handkerchief is a kerchief for the hand, which makes it a hand-cover-head.
    praeceps = praecipitis | Latin | headlong
      ~precipice = precipices | English | headlong | Latin praeceps, “head first”. A precipice is where you’d go over head first, and to precipitate something is to throw it down headlong, as rain does.
    capitellum | Latin | little head
      ~cadet = cadets | English | little chief | Gascon capdet, “little chief”: the younger son of a noble house, who had to make his own way, often as an officer in the army.
  *haubudą | Proto-Germanic | head
    hēafod | Old English | head
      head = heads | English | head | Old English heafod, from the same root by an older road. Germanic turned the k into an h, as in horn and hundred, so head and chef are the same word, one inherited and one borrowed.
+ caput | English | decapitate, capitulate, recapitulate, recap, biceps, triceps, quadriceps
+ capitālis | English | capitalist, capitalize
+ capitāneus | English | chieftain
+ praeceps | English | precipitate, precipitous, precipitation
! cap = cape, escape, cappuccino | Latin cappa, a hood. It may come from this root or may not. Nobody knows, so no points.
!! kale = cole, coleslaw, cauliflower | Latin caulis, a stalk: the other end of the plant, and another root.
! kaput | German, from French capot, a card player’s word for losing every trick. Possibly from this root, possibly not. No points.
!! capture = captive, capable | Latin capere, to take. Another root that sounds very like this one.
! lettuce = sprout, broccoli, turnip | Other vegetables, other roots.

# murder
? The root dies. Its kin include {a pledge that dies when you pay it off = mortgage}, {a room where the dead wait for burial = mortuary ~ morgue}, and {the food that kept the Greek gods from dying at all = ambrosia ~ nectar}.
*mer- | PIE | to die
  *murþrą | Proto-Germanic | killing
    morþor | Old English | secret killing
      murder = murders, murderer, murderous | English | secret killing | Old English morthor. The law told secret killing apart from open manslaughter, and punished it harder. The d came from Norman lawyers, who wrote murdre.
  morī = morior | Latin | to die
    mors = mortis | Latin | death
      ~mortal = mortals, mortality, immortal, immortality | English | bound to die | Latin mortalis, “bound to die”. Mortals are the ones who die, as against the gods. A mortal sin kills the soul, and a mortal enemy wants you dead.
      mort | Old French | dead
        ~mortgage = mortgages | English | dead pledge | Old French mort gage, “dead pledge”: the deal dies when the debt is paid, or the land is dead to you when it isn’t. Either way, something dies.
        amortir | Old French | to deaden
          ~amortize = amortization | English | to deaden a debt | Old French amortir, “to deaden”: to kill off a debt bit by bit. Amortizing a loan is putting it to death slowly, which is how it feels.
      ~mortify = mortified | English | to put to death | Latin mortificare, “to put to death”. Saints mortified the flesh with fasting and hair shirts. Now people only die of embarrassment.
      ~mortuary | English | of the dead | Latin mortuarius, “of the dead”. A mortuary was first the gift owed to the parish priest when someone died, often their second-best beast. The building came later.
    ~moribund | English | about to die | Latin moribundus, “about to die”. Doctors used it of patients long before economists used it of industries.
  βροτός = brotos | Ancient Greek | mortal
    ἀμβροσία = ambrosia | Ancient Greek | immortality
      ~ambrosia | English | food of the gods | Greek ambrosia, “immortality”: a-, not, and brotos, mortal. The gods ate it to stay deathless. Ambrosia salad, with marshmallows in it, has no such power.
  अमृत = amrita, amṛta | Sanskrit | undying
    ~amrita | English | nectar of the gods | Sanskrit amrita, “undying”, the nectar the gods churned from an ocean of milk. It is built exactly like Greek ambrosia, thousands of miles away.
+ mors | English | mortician, postmortem
!! mortar = mortarboard | Latin mortarium, a mixing bowl. The gun got its name from its shape, not from what it does.
!! mortadella | Latin murtatum, sausage spiced with myrtle. No death involved.
!! nightmare = mare | The mare in a nightmare is a goblin that sits on your chest, from another root.
! kill = killer, slay, slaughter, death, dead, die | That’s what it means. The words come from other families.
! morbid = morbidity | Latin morbus, disease. It may be from this root or may not. Nobody knows, so no points.

# grenade
? The root ripens, and grows old. Its relatives {redden a cocktail = grenadine}, {sparkle as a dark red stone = garnet ~ ruby}, and {care for the very old = geriatrics}.
*ǵerh₂- | PIE | to ripen, to grow old
  grānum = granum | Latin | grain, seed
    ~grain = grains, grainy | English | seed | Latin granum, a seed. The grain of wood runs in rows like seeds, so going against the grain is rubbing it the wrong way. A grain was also the smallest weight: one seed of wheat.
    grānātum = granatum | Latin | full of seeds
      ~pomegranate = pomegranates | English | seedy apple | Old French pome grenate, “seedy apple”. Persephone ate a few of its seeds in the underworld, and so had to spend part of every year there.
      grenade | French | pomegranate
        ~grenade = grenades | English | pomegranate | French grenade, a pomegranate: early grenades were round and packed with powder and shot, like a fruit full of seeds. The grenadiers who threw them were picked for being tall.
        ~grenadine | English | pomegranate syrup | French grenadine, a syrup made from pomegranates, and later from almost anything red. It colors a Shirley Temple and a tequila sunrise.
      ~garnet = garnets | English | pomegranate-red | Old French grenat, “pomegranate-red”: the stone is the color of the seeds, and garnets often grow in clusters, like them.
    ~granite | English | grained stone | Italian granito, “grained”: the stone is speckled with crystals like seeds. Aberdeen, built of it, is the Granite City, and it glitters after rain.
    ~grange = granges | English | grain barn | Old French grange, a barn for grain. A grange was a monastery’s outlying farm; in America the Grange was a farmers’ union.
    ~filigree | English | thread and grain | Italian filigrana, “thread and grain”: fine wire worked with tiny beads. The beads went out of fashion, and the grain nearly fell off the end of the word.
  *kurną | Proto-Germanic | grain
    corn = cornfield | English | grain | Old English corn, any grain: wheat in England, oats in Scotland, and maize in America, where Indian corn got shortened. Corned beef is cured with corns of salt.
      kernel = kernels | English | little corn | Old English cyrnel, “a little corn”: the seed inside the shell. The kernel of an argument is the part worth eating, and a computer’s kernel is the part that runs the rest.
  γέρων = geron | Ancient Greek | old man
    ~geriatric = geriatrics | English | care of the old | Coined in 1909 from Greek geron, old man, and iatros, doctor. The same root ripens grain and ages people, which is one process seen from two sides.
+ grānum | English | granular, granule, granola, granary, ingrain, engrained
+ grenade (French) | English | grenadier
!! granny = grandma, grand | Latin grandis, big. Another root, though grannies are often grand.
! gravy | Perhaps a misreading of Old French grané, a spiced dish, which may be from this root. Nobody knows, so no points.
! seed = seeds, sow | The right meaning, but Germanic, from another root.
! bomb = bombshell, shell | Other things that go off, from other roots.
!! gram = grammar | Greek gramma, a letter, and a small weight. Another root.
!! acorn = acorns | Old English aecern, a fruit of the field. It only looks like a compound.

# meal
? The root marks things off in equal parts. Its relatives {keep time in the night sky = moon}, {start the working week = Monday}, {come in matching halves on either side of a butterfly = symmetry}, {split the college year in two = semester}, and {come twelve to a year = month}.
*meh₁- | PIE | to measure
  *mēlą | Proto-Germanic | measure, time
    mǣl | Old English | a set time, a meal
      meal = meals | English | a set time | Old English mael, a fixed time, then the food eaten at it. Piecemeal, “a piece at a time”, is where the old sense survives.
  *mēnô | Proto-Germanic | moon
    mōna | Old English | moon
      moon = moons | English | the measurer | Old English mona, probably “the measurer”: the moon kept time before calendars did. Germanic languages made the moon masculine and the sun feminine, the other way round from Latin.
      Monday = Mondays | English | moon’s day | Old English Monandaeg, “moon’s day”, a translation of Latin lunae dies, which French still says as lundi. Every day of the week but Saturday has a Germanic god or a light in the sky in it.
  *mēnōþs | Proto-Germanic | month
    mōnaþ | Old English | month
      month = months | English | a moon | Old English monath, “a moon”: one turn of it, about twenty-nine and a half days. Calendars stretched the months to fit the year, and the moon has been out of step ever since.
  mēnsis = mensis | Latin | month
    ~semester = semesters | English | six months | German Semester, from Latin semestris, “six-monthly”: sex, six, and mensis, month. German universities split the year in two, and American colleges borrowed the word.
  μήν = men | Ancient Greek | month
    ~menopause | English | the end of the months | Greek men, month, and pausis, stopping: the end of the monthly cycle. A French doctor coined it in the 1820s.
  mētīrī = metior, mensus | Latin | to measure
    ~measure = measures | English | a measuring | Latin mensura, a measuring. Measures in music are bars, taking measures is acting, and for good measure is a little extra, from the shop counter.
    ~immense = immensely | English | unmeasured | Latin immensus, “unmeasured”: too big to be measured. Immensely is now a polite way of saying a lot, which could, of course, be measured.
    ~dimension = dimensions | English | a measuring out | Latin dimensio, “a measuring out”. Length, breadth and depth are the three dimensions. H. G. Wells, among others, made time the fourth.
  μέτρον = metron | Ancient Greek | a measure
    ~meter = metre, meters | English | measure | Greek metron, measure. The metre was defined in 1793 as one ten-millionth of the distance from the North Pole to the equator, through Paris. Poets had meters two thousand years earlier.
    ~symmetry = symmetrical | English | measured together | Greek symmetria, “measured together”: parts that answer each other in size. William Blake’s tiger had a fearful one.
+ mǣl | English | piecemeal
+ mēnsis | English | menstrual, menstruation, trimester
+ mētīrī | English | commensurate, dimensional
+ μέτρον | English | metric, metrical, diameter, geometry, perimeter, parameter, asymmetry
/ -meter, -metry, -metric | μέτρον | symmetr*, diamet*, geometr*, paramet*, perimet*, asymmetr*
!! oatmeal = cornmeal, wholemeal | Ground grain, from a root that grinds. Same spelling, different family.
!! lunar = lunatic, luna | Latin luna, from a root that shines: another way of naming the same light.
! dinner = lunch, breakfast, supper, feast | Other times to eat, other roots.
!! metal = medal | Greek metallon, a mine. It sounds the part, but no.
!! mile = miles | Latin mille passus, a thousand paces. Another root.

# salary
? The root is what the sea leaves behind when it dries. Its relatives {dress a bowl of lettuce = salad}, {hold up a teacup = saucer}, {stuff a pig’s worth of meat into a skin = sausage}, {go with chips at a party = salsa ~ guacamole}, and {lie in thin slices on a pizza = salami ~ pepperoni, ham}.
*seh₂l- | PIE | salt
  sāl = sal, salis | Latin | salt
    salārium = salarium | Latin | salt money
      ~salary = salaries | English | salt money | Latin salarium, an allowance, perhaps for buying salt. The claim that Roman soldiers were paid in salt itself comes centuries later, but it gave us “worth your salt”.
    salsus | Latin | salted
      sauce | Old French | sauce
        ~sauce = sauces, saucy | English | salted | Latin salsa, “salted”: food was seasoned with salt first, and sauce grew from it. Saucy meant well flavored, and then sharp-tongued.
        saucier | Old French | sauce dish
          ~saucer = saucers | English | sauce dish | Old French saucier, a little dish for sauce. Teacups got saucers in the 1700s, and people drank from them to cool their tea. Flying saucers arrived in 1947.
      ~salsa | English | sauce | Spanish salsa, “sauce”: the same Latin word, borrowed a second time. The dance got the name in New York in the 1970s, for being spicy.
      salsīcia = salsicia | Late Latin | salted meat
        ~sausage = sausages | English | salted meat | Late Latin salsicia, “salted meat”: salt and a skin kept chopped meat from going bad. British bangers got their name in wartime, when they had so much water in them that they burst in the pan.
    salāta = salata | Vulgar Latin | salted
      ~salad = salads | English | salted | Vulgar Latin salata, “salted”: greens dressed with brine. Salad days, Cleopatra’s phrase in Shakespeare, are when you’re green in judgment.
    salame | Italian | salted meat
      ~salami | English | salted meat | Italian salame, salted meat, from the same verb as salad and sausage. In Italian the plural is salami; in English, one salami is plenty.
  *saltą | Proto-Germanic | salt
    sealt | Old English | salt
      salt = salty, salts | English | salt | Old English sealt. A saltcellar is from French saliere, a salt dish, so it has salt in it twice and no cellar at all.
  ἅλς = hals | Ancient Greek | salt, sea
    ~halogen = halogens | English | salt maker | Greek hals, salt, and -gen, maker: chlorine, iodine and their kin make salts with metals. Hals also meant the sea, which is salt water.
+ sāl | English | saline, salinity
+ sealt | English | saltcellar, saltpeter, saltwater, saltine
+ ἅλς | English | halite
! pepper = spice | The other half of the cruet, from another root.
! salmon | Latin salmo, perhaps a leaper, from another root. Nobody knows, so no points.
!! sail = sailor | Germanic, and nothing to do with the brine underneath.
! wage = wages, pay, income, fee | That’s what it means. The words come from other families.
!! sale = sell | Old Norse sala, a selling. Money changes hands, but it’s another root.

# recipe
? The root grabs and takes. Its relatives {hunt = chase}, {keep coins in a box = cash}, and {hover over a field, waiting to snatch = hawk}.
*keh₂p- | PIE | to grasp, to take
  capere = capio, captus | Latin | to take
    recipere = recipio, receptus | Latin | to take back
      ~recipe = recipes | English | take! | Latin recipe, “take!”, the first word of a doctor’s prescription, shortened to Rx. Cooks borrowed it in the 1700s; before that a recipe was a receipt, and some old cookbooks still say so.
      ~receipt = receipts | English | a thing taken | Latin recepta, “a thing taken”. The p was put back from Latin, and nobody has ever said it, rather like the b in debt.
    ~capable = capability | English | able to hold | Latin capabilis, “able to hold”: a capable vessel held a lot. Capability Brown, the garden designer, got his name from telling landowners their grounds had capability.
    captīvus = captivus | Latin | taken
      ~captive = captives, captivity | English | taken | Latin captivus, “taken”. A captive audience can’t leave; to captivate someone is to take them prisoner, more charmingly.
      ~caitiff | English | a wretch | Old French caitif, a captive, so a wretch, so a coward: what people thought of prisoners. Italian cattivo, from the same Latin, now just means bad.
    captiāre = captiare | Vulgar Latin | to try to catch
      ~chase = chased, chasing | English | to hunt | Old French chacier, to hunt, from Latin captare, to try to catch. Chase is the trying and catch the getting, which puts them in the right order.
      ~purchase = purchases | English | to chase after | Old French pourchacier, “to chase after”: to get something by effort. Buying with money is the later meaning; a purchase on a rope or a rock is the old one, a grip.
      ~catch = caught, catching | English | to hunt | Northern French cachier, to hunt: the same word as chase, with a harder sound.
    capsa | Latin | box
      ~cash | English | money box | French caisse, a money box, from Latin capsa, a box, from capere, to hold. Cash was the box first and the money in it second. Case, the box, is the same word.
  *habjaną | Proto-Germanic | to hold
    habban | Old English | to have
      have = has, had, having | English | to hold | Old English habban, to hold. It looks like Latin habere and means the same, but the two come from different roots: one of the great coincidences of the dictionary.
  *hafjaną | Proto-Germanic | to lift
    hebban | Old English | to lift
      heave = heaved, heaving | English | to lift | Old English hebban, to lift, from the root that grabs: first you take hold, then you lift. Heavy is what takes a lot of heaving.
  *habukaz | Proto-Germanic | hawk
    hafoc | Old English | hawk
      hawk = hawks | English | the seizer | Old English hafoc, probably “the seizer”, for the bird’s talons. To hawk goods is another word, from hawker, a peddler.
+ capere | English | capture, capacity, caption, accept, except, exception, concept, conceive, deceive, perceive, deception, perception, occupy, anticipate, participate, emancipate, susceptible
+ recipere | English | receive, reception, receptive, receptacle, recipient
+ captīvus | English | captivate
+ capsa | English | case, capsule, chassis
+ hebban | English | heavy
!! habit = habitat, inhabit, habitual | Latin habere, to hold. It looks like a twin of an English verb in this tree, but it comes from another root.
!! cap = cape, captain, capital | Latin caput, head. It sounds just like this root, but it’s another one.
!! keep = kept | Old English cepan, whose origin nobody knows. Nothing to do with grabbing, as far as anyone can tell.
! take = took, grab, grip, seize, hold | That’s what the root means, but those words come from other families.
! cook = cookbook, cooking | That’s where recipes go. The word is from another root.

# apricot
? The root heats food until it’s ready, in a pot or in the sun. Its relatives include {a child who grows up too fast = precocious}, {a little cake baked twice = biscuit}, {the orange giant of Halloween = pumpkin}, {the clay of flowerpots = terracotta}, and {the white cheese in a lasagna = ricotta ~ mozzarella}.
*pekʷ- | PIE | to cook, to ripen
  coquere = coquo, coctus | Latin | to cook
    praecoquus = praecox | Latin | early-ripe
      πραικόκκιον = praikokkion | Greek | apricot
        البرقوق = al-barquq | Arabic | the apricot
          abercoc | Catalan | apricot
            ~apricot = apricots | English | early-ripe | Latin praecoquum, “ripe early”, went into Greek, then into Arabic as al-barquq, then into Catalan as abercoc, and so to English. The fruit ripens before the peach.
      ~precocious | English | ripe early | Latin praecox, “ripened early”. Precocious fruit came first; precocious children, who ripen early, came in the 1600s.
    coquus | Latin | a cook
      ~cook = cooks, cooked, cooking | English | a cook | Latin coquus, borrowed into Old English as coc, so the English cook is Roman. Cookie is another word, Dutch koekje, a little cake.
    coquīna = coquina | Latin | kitchen
      ~kitchen = kitchens | English | cooking place | Latin coquina, a kitchen, borrowed early into Old English. French made the same word into cuisine, so a kitchen and a cuisine are one word, kept in two places.
    ~concoct = concoction | English | to cook together | Latin concoquere, “to cook together”. A concoction was digestion at first, then a brew, and then anything cooked up, excuses included.
    biscoctus | Medieval Latin | twice-cooked
      ~biscuit = biscuits | English | twice-cooked | Old French bescuit, “twice-cooked”: bread baked again until it was hard enough to keep at sea. Italian biscotti are still baked twice.
    cotto | Italian | cooked
      ~terracotta | English | cooked earth | Italian terra cotta, “cooked earth”: clay baked hard. The first emperor of China was buried with an army of eight thousand soldiers made of it.
    ricotta | Italian | cooked again
      ~ricotta | English | cooked again | Italian ricotta, “cooked again”: cheese made by heating up the whey left over from making another cheese.
  πέσσω = pesso, pessein | Ancient Greek | to cook, to digest
    πέπων = pepon | Ancient Greek | ripe, a melon
      ~pumpkin = pumpkins | English | the ripe one | Greek pepon, a melon ripened by the sun, through French pompon. English added the -kin. Cinderella’s coach and the Halloween lanterns came much later.
    ~dyspepsia = dyspeptic | English | bad digestion | Greek dyspepsia, bad digestion: digesting was cooking food inside you. Pepsi-Cola was named in 1898 for pepsin, the digesting enzyme, as a cure for it.
+ coquīna | English | cuisine
+ biscoctus | English | biscotti
+ πέσσω | English | pepsin, peptic, peptide
! melon = watermelon | Greek melopepon, “apple-ripe”. Half of it is from this root, the half that fell off. No points.
!! peach = peaches | Latin persicum, the Persian fruit. The neighbor on the shelf, but no relation.
! apple = apples | Germanic, from another root.
! bake = baker, roast, boil, fry | Other ways to heat food, from other roots.
!! April | Latin Aprilis, maybe the opening month. It sounds like the start of this word, but no.

# canary
? The root barks. Look for {a pointed tooth = canine ~ tusk, fang}, {a philosopher who lived in a barrel = cynic ~ Diogenes}, and {a short-legged dog the queen loved = corgi}.
*ḱwṓ | PIE | dog
  canis | Latin | dog
    Canāria = Canaria | Latin | dog island
      ~canary = canaries | English | dog-island bird | Latin Canaria insula, “dog island”: Pliny says it had huge dogs. Spain named the islands’ little yellow finch canario, and miners took canaries underground to warn them of gas.
    ~canine = canines | English | of dogs | Latin caninus, “of dogs”. Canine teeth are the pointed ones a dog bares at you. People have them too, a little blunter.
    canīle = canile | Vulgar Latin | dog house
      ~kennel = kennels | English | dog house | Norman French kenil, from Latin canile, a dog house. A kennel was also a street gutter, from another word, which is often where the dogs were anyway.
    canicula | Latin | little dog
      ~chenille | English | hairy caterpillar | French chenille, a hairy caterpillar, literally “little dog”: the fluffy yarn looks like one. The French saw a puppy in a caterpillar; nobody else has.
  κύων = kyon, kynos | Ancient Greek | dog
    κυνικός = kynikos | Ancient Greek | doglike
      ~cynic = cynics, cynical, cynicism | English | doglike | Greek kynikos, “doglike”: what people called Diogenes, who lived in a jar, ate in the street, and told Alexander the Great to stop blocking his sun.
    κυνόσουρα = kynosoura | Ancient Greek | dog’s tail
      ~cynosure | English | dog’s tail | Greek kynosoura, “dog’s tail”: the Little Bear, whose tail holds the Pole Star. Sailors steered by it, so a cynosure is what all eyes turn to.
  *hundaz | Proto-Germanic | dog
    hund | Old English | dog
      hound = hounds | English | dog | Old English hund, the everyday word for a dog. Dog itself turned up later from nowhere anyone can trace, and pushed hound out into the hunting field.
  ci | Welsh | dog
    ~corgi = corgis | English | dwarf dog | Welsh cor, dwarf, and ci, dog. Corgis herded cattle by nipping at their heels, low enough to miss the kicks. Queen Elizabeth II kept more than thirty of them.
+ canis | English | canaille
+ hund | English | greyhound, bloodhound, foxhound, wolfhound, deerhound
!! dog = dogs, puppy, pup | Old English docga, from nowhere anyone can trace. Not this family.
!! cane = canal, candy, canon | Reeds, sugar and rules, from other roots. They only sound like this dog.
! bird = finch, sparrow, budgie | Other birds, other roots.
! cat = kitten, feline | The other pet, from other roots.
!! Sirius | The Dog Star, but its name is Greek seirios, scorching. Another root.

# radish
? This family grows from the part of a plant that hides underground. Its relatives {pull weeds out whole = eradicate}, {sweeten black candy = licorice}, {end the names of old herbs for the liver and the lungs = wort}, {demand change from the ground up = radical}, and {fill Swedish stews with big yellow lumps = rutabaga ~ turnip, swede}.
*wréh₂ds | PIE | root
  rādīx = radix, radicis | Latin | root
    ~radish = radishes | English | root | Old English raedic, from Latin radix: the root you eat. In Oaxaca they carve radishes into figures for a festival every year on the 23rd of December.
    ~radical = radicals | English | from the root | Late Latin radicalis, “having roots”. A radical change goes to the root of things. Politics took the word in the 1800s for reformers who wanted to dig everything up.
    ~eradicate = eradication | English | to pull up by the roots | Latin eradicare, “to pull up by the roots”, as you would a weed. Smallpox is the only human disease eradicated so far, in 1980.
    déraciner = deraciner | French | to uproot
      ~deracinate = deracinated | English | to uproot | French deraciner, to uproot. A deracinated person has been pulled out of their home soil, like a plant, and set down somewhere they never took root.
  ῥίζα = rhiza | Ancient Greek | root
    γλυκύρριζα = glykyrrhiza | Ancient Greek | sweet root
      ~licorice = liquorice | English | sweet root | Greek glykyrrhiza, “sweet root”, which Latin bent into liquiritia, as if it were a liquid, and French into licoresse. The sweet comes from the root of a pea plant.
    ~rhizome = rhizomes | English | a mass of roots | Greek rhizoma, a mass of roots. Ginger, irises and bamboo spread by rhizomes, stems that creep underground and put down roots as they go.
  *wurtiz | Proto-Germanic | plant
    wyrt | Old English | plant, herb
      wort = worts | English | plant | Old English wyrt, a plant. It survives in names, like St John’s wort and liverwort, and in brewing, where wort is the sweet liquid before it turns into beer.
  *wrōts | Proto-Germanic | root
    rót = rot | Old Norse | root
      ~root = roots | English | root | Old Norse rot, brought by the Vikings, which pushed out the Old English word. Root and wort are the same word, one borrowed from Norse and one kept at home.
    rot | Swedish | root
      ~rutabaga = rutabagas | English | root lump | Swedish dialect rotabagge, “root lump”. In Britain it’s called a swede, after the people who grew it; in America it kept its Swedish name.
+ rādīx | English | radicchio, radix, radicle, radically, radicalism
+ wyrt | English | liverwort, bladderwort, ragwort, mugwort, lungwort, motherwort
! carrot = turnip, beet, parsnip | Other vegetables from underground, from other families.
!! radio = radius, radiation, ray | Latin radius, a spoke or a ray. Another family.
!! red = reddish, ruddy | The color of the skin, not the source of the name.
!! rhubarb | Greek rha barbaron, the foreign rha, from beyond the Volga. No relation.
! garlic = onion, leek | Other bulbs, from other families.

# truffle
? The root swells. The same swelling gave English {its fattest finger = thumb}, {a little hat for a sewing finger = thimble}, and {a number that is a hundred grown big = thousand}.
*tewh₂- | PIE | to swell
  tūber = tuber | Latin | a lump, a swelling
    truffe | French | truffle
      ~truffle = truffles | English | lump | Latin tuber, a lump, through a southern Italian form, tufera, and French truffe. Pigs and dogs sniff them out underground. The chocolate truffle is named for looking like one.
    ~tuber = tubers, tuberous | English | lump | Latin tuber, a lump, a swelling. Potatoes are tubers, and the German word for potato, Kartoffel, comes from Italian tartufolo, a little truffle.
    tūberculum = tuberculum | Latin | little lump
      ~tuberculosis | English | little lumps | Latin tuberculum, “a little lump”: the disease was named in the 1830s for the small nodules it leaves in the lungs. Before that it was called consumption.
    ~protuberance = protuberant | English | a bulge | Late Latin protuberare, “to bulge out”. A protuberance is a lump that sticks out, and the word sticks out a little in conversation too.
  tumēre = tumeo | Latin | to swell
    ~tumor = tumour, tumors | English | swelling | Latin tumor, a swelling, from tumere, to swell. Any swelling was a tumor once, even a sprained ankle; doctors narrowed it down later.
    tumultus | Latin | uproar
      ~tumult = tumultuous | English | uproar | Latin tumultus, an uproar, a swelling of noise and crowds. Roman law used it for a sudden war close to home, when every man had to turn out.
  *þūmô | Proto-Germanic | the stout one
    þūma | Old English | thumb
      thumb = thumbs | English | the stout finger | Old English thuma, “the stout one”: the swollen finger. The b at the end was added in the 1200s, and nobody has ever said it, like the b in numb.
        thimble = thimbles | English | thumb cover | Old English thymel, a thumb-stall, a leather cap for the thumb. Thimbles moved to the middle finger, but kept the thumb in their name.
  *þūsundī | Proto-Germanic | a swollen hundred
    þūsend | Old English | thousand
      thousand = thousands | English | a swollen hundred | Old English thusend, probably “a swollen hundred”: a great hundred. The Slavs have nearly the same word, tysiac in Polish.
+ tūber | English | tuberous, tubercle, tubercular
+ tumēre | English | tumescent, tumid, tumulus
! trifle = trifles | From Old French trufle, a trick. It may be the same word as the fungus, or may not. Nobody knows, so no points.
! swell = swelling, swollen, bulge | That’s what the root means. The words come from other families.
! finger = fingers, toe | The neighbors, from other roots.
! tomb = tombstone | Greek tymbos, a burial mound. It may be from this root or may not. Nobody knows, so no points.
! mushroom = fungus | Other fungi, from other roots.
!! trowel | Latin trulla, a small ladle. You could dig one up with it, but the roots don’t meet.
!! trouble = turbulent | Latin turba, a crowd in disorder. Nothing in it is swollen.

# traitor
? The root gives. Its relatives {write the day at the top of a letter = date}, {collect a landlord’s monthly due = rent}, and {share gossip that was never handed out before = anecdote}.
*deh₃- | PIE | to give
  dare = do, datus | Latin | to give
    trādere = trado, traditus | Latin | to hand over
      trāditor = traditor | Latin | one who hands over
        ~traitor = traitors, traitorous | English | one who hands over | Latin traditor, “one who hands over”. The first were Christians who handed their holy books over to Roman officials to be burned, rather than die for them.
      trāditiō = traditio | Latin | a handing over
        ~tradition = traditions, traditional | English | a handing down | Latin traditio, “a handing over”. A tradition is what one generation hands to the next; a traitor hands something to the enemy. One verb, two ends.
        ~treason | English | a handing over | Old French traison, the same word as tradition, worn down by French. High treason was betraying the king; petty treason, killing your master.
      ~betray = betrayal | English | to hand over | Old French trair, “to hand over”, with an English be- in front. A face can betray you without your permission.
    datum | Latin | a thing given
      ~date = dates | English | given | Latin data, “given”: Roman letters ended with data Romae, “given at Rome”, and the day. The fruit is another word, from Greek daktylos, a finger.
    dōnum = donum | Latin | a gift
      ~pardon = pardons | English | to give completely | Late Latin perdonare, “to give completely”: to give up a claim, to forgive. Pardon me asks for that, in a small way.
    reddere = reddo | Latin | to give back
      ~render = rendered | English | to give back | Old French rendre, “to give back”. Render unto Caesar what is Caesar’s; a translator renders a text in another language; a cook renders fat into lard.
      ~rent = rents | English | what is given back | Old French rente, what is given back, a yield: what land gave back to its owner, and then what you hand over to live there.
    ēdere = edo, editus | Latin | to give out
      ~edition = editions | English | a giving out | Latin editio, “a giving out”. An editor was once a publisher, the one who gave a book out to the world; correcting it came later.
  δίδωμι = didomi | Ancient Greek | to give
    ~dose = doses | English | a giving | Greek dosis, “a giving”: the amount of medicine given at one time. Overdose is too much giving, and antidote, “given against”, the cure.
    ~anecdote = anecdotes | English | not given out | Greek anekdota, “things not given out”. Procopius wrote a secret history of the emperor Justinian, too scandalous to publish, and it went by that name.
+ dare | English | dowry, dower, dowager, endow
+ datum | English | data, database
+ dōnum | English | donate, donation, donor, condone
+ reddere | English | surrender, rendition, rendezvous
+ ēdere | English | editor, edit, editorial
+ δίδωμι | English | antidote, overdose
!! trader = trade | Middle Low German trade, a track. Another root.
! spy = turncoat, rat, snitch, informer | That’s the job. The words come from other families.
!! day = days, daily | Germanic, from another root. It only looks like one of the words here.
! give = gift, gave, giving | Germanic, from another root that means the same.
!! deal = dealer | Old English dael, a part. It changes hands, but it’s another root.
! date = dates | the fruit | Plain English date, the sweet fruit, from Greek daktylos, a finger: another word, spelled the same.

# vehicle
? The root carries you along. Its relatives include {a country named for its road north = Norway}, {an insect wrongly accused of crawling into ears = earwig}, and {the gossip people swapped where three roads met = trivial}.
*weǵʰ- | PIE | to carry, to ride
  vehere = veho, vectus | Latin | to carry
    ~vehicle = vehicles | English | a carrier | Latin vehiculum, “a carrier”: a cart, a carriage, a ship. A vehicle for an idea carries it, and a star vehicle carries an actor.
    ~vector = vectors | English | a carrier | Latin vector, “a carrier”. A mosquito is a vector for malaria, carrying it from one person to the next. In mathematics a vector carries a point from one place to another.
    via | Latin | road, way
      ~trivial | English | of the crossroads | Latin trivialis, “of the crossroads”: tri, three, and via, road. Whatever people chatted about where three roads met was trivial, common talk.
      ~voyage = voyages | English | a journey | Old French voiage, a journey, from Latin viaticum, food for the road. Bon voyage wishes you a good one.
      ~convey = conveyed | English | to go along with | Old French conveier, “to go along with”: to escort someone on their way. A convoy is the same word, still traveling together.
  *wegaz | Proto-Germanic | way
    weg | Old English | road
      way = ways | English | road | Old English weg, a road, from the root that travels. Away was “on way”, and always was “all way”, all the time.
    Norðvegr = Nordvegr | Old Norse | the north way
      ~Norway | English | the north way | Old Norse Nordvegr, “the north way”: the sea road up the coast. The Norwegians call it Norge, the same name worn smooth.
  *wagnaz | Proto-Germanic | wagon
    wain | English | wagon | Old English waegn, a wagon. The Plough was Charles’s Wain in old English star lore, and Constable’s Hay Wain is standing in a river.
    wagen | Middle Dutch | wagon
      ~wagon = wagons | English | wagon | Dutch wagen, the same word as wain, borrowed again in the 1500s. On the wagon, off drink, was the water wagon, which sprayed the streets.
  *weganą | Proto-Germanic | to carry
    weigh = weighs, weighed | English | to lift, to carry | Old English wegan, to carry, to lift. Weighing anchor is lifting it, the old sense; weighing things came from lifting them to see how heavy they were.
  *wigjô | Proto-Germanic | a creature that moves
    earwig = earwigs | English | ear beetle | Old English earwicga, “ear beetle”: people believed it crept into sleepers’ ears. Wicga probably meant a creature that moves, from the same root as wagon.
+ vehere | English | inveigh, invective, convection, vehicular
+ via | English | viaduct, convoy, deviate, obvious, previous, envoy, impervious
+ weg | English | away, always, anyway, railway, highway, doorway, wayfarer
+ weigh | English | weight, weighty, overweight
!! wheel = wheels | Another root, though it does a lot of the carrying.
!! car = cart, carriage, cargo | Latin carrus, from a Gaulish word, and Norse kartr. Other roots, also on wheels.
! vex = vexed | Latin vexare, perhaps “to shake”, perhaps from this root. Nobody knows, so no points.
!! vegetable = vegetarian | Latin vegetus, lively. Another root.
!! bus = omnibus | Latin omnibus, “for everyone”. The bus came from another root.

# charm
? The root sings. Its relatives include {a sailor’s work song = shanty}, {the lilt you can hear in someone’s speech = accent}, and {the rooster’s mate = hen ~ chicken}.
*keh₂n- | PIE | to sing
  canere = cano, cantus | Latin | to sing
    carmen | Latin | song, spell
      ~charm = charms, charming | English | a sung spell | Latin carmen, a song, a poem, a spell sung over something. Charms worked by being chanted, and a charming person still casts one, without singing.
    cantāre = canto | Latin | to sing
      chanter | Old French | to sing
        ~chant = chants | English | singing | Old French chanter, to sing, from Latin cantare. Plainchant is the old church singing; football chants are newer and less plain.
        ~enchant = enchanted, enchantment | English | to sing a spell over | Old French enchanter, “to sing a spell over”. An enchanter worked by song, which is still how most people get enchanted.
        ~shanty = shanties | English | sing! | Probably French chantez, “sing!”: the work songs sailors sang to keep time while hauling. The shack is another word, perhaps from Irish.
      ~canto = cantos | English | a song | Italian canto, a song: a section of a long poem. Dante’s Divine Comedy has a hundred cantos, and Ezra Pound went on writing his for fifty years.
    ~accent = accents | English | song added to speech | Latin accentus, “a song added to speech”, a translation of Greek prosoidia: the rise and fall of the voice. An accent is the tune you speak in.
    ~incentive = incentives | English | setting the tune | Late Latin incentivum, “setting the tune”, from incinere, to strike up a song. An incentive gets you going, the way the first note starts a choir.
    ~recant = recanted | English | to sing back | Latin recantare, “to sing back”: to unsay. Galileo recanted his claim that the earth moves, and is said to have muttered “and yet it moves”.
  *hanō | Proto-Germanic | rooster, the singer
    hana | Old English | rooster
      hen = hens | English | the singer’s mate | Old English henn, the female of hana, the rooster, “the singer”, for his crowing. So the hen is named for a song she doesn’t sing.
+ canere | English | cantor, descant, cant
+ chanter | English | chanteuse, chanticleer
! song = sing, singer, singing | Germanic, from another root.
! cock = rooster, chicken | Other names for the bird, from other roots.
!! canal = channel, cane | Latin canalis, a pipe, and canna, a reed. Other roots.
!! candle = candid, chandelier | Latin candere, to shine. Another root.
! amulet = talisman, spell, magic | Other ways to work magic, from other roots.

# soldier
? The root is whole. Its relatives {keep you out of harm = safe}, {raise a hand to the brow = salute}, and {make a picture that holds the entire scene = hologram}.
*solh₂- | PIE | whole
  sollus | Latin | whole
    solidus | Latin | whole, firm; a gold coin
      ~solid = solids, solidity | English | whole, firm | Latin solidus, “whole, firm”. Constantine’s gold coin was the solidus, trusted for so long that the s. in old British money stood for it.
      soudier | Old French | one paid in coin
        ~soldier = soldiers | English | one paid in coin | Old French soudier, “one paid in coin”, from soulde, pay, from the solidus. A soldier was a hired fighter first.
      ~solder = soldered | English | to make solid | Old French souder, “to make solid”: metal melted to join two pieces into one. The l was put back in the spelling, and comes and goes in speech.
  salvus | Latin | whole, unhurt
    ~safe = safety | English | unhurt | Old French sauf, from Latin salvus, “whole, unhurt”. A safe, the strongbox, is a thing that keeps your money whole.
    salvāre = salvare | Late Latin | to make whole
      ~save = saved, saving | English | to keep whole | Late Latin salvare, “to make whole”. Saving a life keeps it whole, saving money keeps it unspent, and God save the King wishes him whole.
      ~salvage | English | saving | Old French salvage, the payment for saving a ship or its cargo. It’s still the reward for whatever can be saved from a wreck.
    salūs = salus | Latin | health, safety
      ~salute = salutes, salutation | English | to wish health | Latin salus, health: Romans greeted each other with salve, “be well”. Soldiers salute, and a salvo of guns was first a salute too.
  ὅλος = holos | Ancient Greek | whole
    καθολικός = katholikos | Ancient Greek | universal
      ~catholic | English | on the whole | Greek katholikos, “on the whole”, universal: kata, throughout, and holos, whole. A person of catholic tastes likes a bit of everything.
    ~holistic | English | of the whole | Coined in 1926 by Jan Smuts, the South African statesman, from Greek holos: the idea that a whole is more than the sum of its parts.
    ~hologram = holograms | English | whole picture | Greek holos, whole, and gramma, a drawing: a picture that records the whole of the light, so you can look round the side of it. Dennis Gabor invented it in 1947.
+ solidus | English | consolidate, solidarity, solidify
+ salvus | English | salvation, salvo, salver
+ salūs | English | salutary, salubrious
+ ὅλος | English | holism, catholicism
! army = troops, warrior, fighter, militia | Other ways to fight, from other roots.
!! sole = solo, solitary, solar | Latin solus, alone, and sol, sun. Other roots.
!! hole = holy, whole | Germanic words from other roots, however much they look like the Greek here.
!! salary = salt | Latin sal, salt. It sounds like a cousin, but it’s another root.
!! saint = sanctuary | Latin sanctus, holy. Another root.

# bourgeois
? The root rises high, like a hill with a fort on top. Its relatives include {a sandwich named for a German port = hamburger}, {a mountain of ice = iceberg}, and {a saint whose name means the exalted one = Bridget}.
*bʰerǵʰ- | PIE | high
  *burgs | Proto-Germanic | hill fort, walled town
    burh | Old English | fort, town
      borough = boroughs | English | fort, town | Old English burh, a fort, then a walled town. Place names keep it as -bury, -borough and -burgh: Canterbury, Middlesbrough, Edinburgh. They began as forts on high ground.
    burgus | Late Latin | fort
      burgeis | Old French | townsman
        ~bourgeois = bourgeoisie | English | townsman | Old French burgeis, a townsman, someone who lived inside the walls of a bourg. Marx made the bourgeoisie the class that owns things, and the word has looked down its nose ever since.
        ~burgess = burgesses | English | citizen | Old French burgeis, the same word as bourgeois, borrowed earlier: a citizen of a borough, with a vote. Virginia’s House of Burgesses was the first elected assembly in America.
    burger | Middle Dutch | townsman
      ~burgher = burghers | English | citizen | Dutch burger, a citizen of a town. Rembrandt’s Night Watch is a company of Amsterdam burghers, dressed up as soldiers.
    Hamburg | German | the fort town
      ~hamburger = hamburgers, burger, burgers | English | from Hamburg | German Hamburger, “from Hamburg”, the fort on the Elbe. Nobody put ham in one. Americans clipped it to burger in the 1930s, and the cheeseburger followed.
  *bergaz | Proto-Germanic | mountain
    beorg | Old English | hill, burial mound
      barrow = barrows | English | burial mound | Old English beorg, a hill, then a burial mound. Long barrows still dot the English downs. The wheelbarrow is another word, from bearing loads.
    ijsberg | Dutch | ice mountain
      ~iceberg = icebergs | English | ice mountain | Dutch ijsberg, “ice mountain”, half translated into English. Most of an iceberg is under the water, which is why what you see is only the tip.
  *brigantī | Proto-Celtic | the high one
    Brigit | Old Irish | the exalted one
      ~Bridget | English | the exalted one | Old Irish Brigit, “the exalted one”: a Celtic goddess of fire and poetry, and then Ireland’s best-loved saint after Patrick. Her day, the first of February, begins the spring.
+ burh | English | burgh
!! bury = burial | Old English byrgan, from a root that hides and protects. Close, but not this one.
!! borrow = borrowed | Old English borgian, from the protecting root, not the high one.
! burglar = burgle | Perhaps from Latin burgus, a fort, perhaps not. Nobody knows, so no points.
! belfry | Perhaps a high shelter, perhaps a protecting one. Nobody knows, so no points.
! mountain = mount, hill, alp | The meaning is right. The words come from other families.

# ostrich
? The root has feathers and a beak. Its relatives {read luck in the flight of birds = auspicious}, {fly planes = aviator ~ pilot}, {talk like a Londoner born within sound of Bow Bells = cockney}, {have the shape of a running track = oval ~ ellipse}, and {come in cartons of a dozen = egg}.
*h₂éwis | PIE | bird
  avis | Latin | bird
    *avistrūthius = avistruthius | Vulgar Latin | bird-ostrich
      ostruce | Old French | ostrich
        ~ostrich = ostriches | English | bird-sparrow | Latin avis struthio, “bird ostrich”, where struthio is Greek strouthion, “big sparrow”. So the largest bird alive is called a bird-big-sparrow.
    auspex = auspicis | Latin | bird-watcher
      ~auspicious = auspices | English | of good omen | Latin auspex, “bird-watcher”: a priest who read the future in the flight of birds. An auspicious start had good birds, and under someone’s auspices is under their omens.
    bistarda | Old French | slow bird
      ~bustard = bustards | English | slow bird | Latin avis tarda, “slow bird”, through Old French bistarde. The great bustard is in fact a strong flier, and one of the heaviest birds that can fly at all.
    ~aviation = aviator | English | bird travel | French aviation, coined in 1863 from Latin avis, bird, when flying machines were still a dream. Aviators fly like birds, and aviaries keep them.
  ōvum = ovum | Latin | egg
    ~oval = ovals | English | egg-shaped | Medieval Latin ovalis, “egg-shaped”. Egg and bird seem to be one root, the egg being the bird’s thing.
    ~ovary = ovaries | English | egg place | Medieval Latin ovarium, from ovum, egg. Botanists use it too, for the part of a flower that holds the seeds that become the fruit.
  *ajją | Proto-Germanic | egg
    egg | Old Norse | egg
      ~egg = eggs | English | egg | Old Norse egg, brought by the Vikings. The Old English word was ey, plural eyren: in 1490 Caxton told of a woman in Kent who wouldn’t sell eggs to a traveler, because she thought he was speaking French.
    ǣg = aeg | Old English | egg
      cockney = cockneys | English | a cock’s egg | Middle English coken ey, “a cock’s egg”: a small misshapen egg, then a pampered child, then a soft townie, and at last anyone born within the sound of Bow bells.
+ avis | English | avian, aviary
+ ōvum | English | ovulate, ovulation, oviparous
! bird = birds | Old English bridd, a chick, from nowhere anyone can trace.
! emu = rhea, kiwi, cassowary | Other big birds that can’t fly, from other roots.
!! sparrow = sparrows | The meaning of the other half, but a Germanic word from another root.
!! omelet = omelette | French, from lamelle, a thin plate, by a long and messy route. Nothing from a hen in the word.
!! avocado | Nahuatl ahuacatl, by way of Spanish. No bird in it.

# cruel
? The root is bloody meat, uncooked. Its relatives include {oil fresh out of the ground = crude}, {sticks of carrot with a dip = crudités}, and {a gland the Greeks thought was nothing but meat = pancreas}.
*krewh₂- | PIE | raw flesh, blood
  crūdus = crudus | Latin | raw, bloody
    crūdēlis = crudelis | Latin | unfeeling
      ~cruel = cruelty, cruelly | English | unfeeling | Latin crudelis, from crudus, raw, bloody: someone with no more feeling than raw meat. Cruel and crude are one root, one in the heart and one in the hand.
    ~crude = crudely | English | raw | Latin crudus, raw, unripe, rough. Crude oil comes raw from the ground, and a crude joke hasn’t been cooked long enough either.
    crudités | French | raw things
      ~crudités = crudites | English | raw things | French crudités, “raw things”: a plate of raw vegetables to dip. The word reached English menus in the 1960s.
    ~recrudescence | English | going raw again | Latin recrudescere, “to become raw again”, as a wound does when it opens up. A recrudescence of a disease, or a war, is its return after it seemed healed.
  κρέας = kreas | Ancient Greek | flesh
    ~pancreas | English | all flesh | Greek pankreas, “all flesh”: pan, all, and kreas, flesh, because it has no bone or gristle. Sweetbreads, on a menu, are often the pancreas.
    ~creosote | English | flesh preserver | Greek kreas, flesh, and soter, savior: a tar oil that keeps meat from rotting, named in 1832. Fences and railway sleepers were soaked in it to save them too.
    ~creatine | English | from flesh | Greek kreas, meat: the chemist Michel Chevreul found it in meat broth in 1832 and named it for where he found it. Bodybuilders now take it by the spoonful.
  *hrawaz | Proto-Germanic | raw
    hrēaw | Old English | raw
      raw = rawness | English | uncooked | Old English hreaw, uncooked, from the same root as crude, in its Germanic shape. Raw nerves, raw wounds and raw recruits are all, in their way, uncooked.
+ crūdus | English | crudity, crudo
+ κρέας | English | creatinine, pancreatic
! crust = crusty | Latin crusta, a hard shell, maybe from a root that freezes. Some link it to this one. Nobody knows, so no points.
!! crystal = cryogenic | Greek kryos, frost. A cold root, but another one.
!! cruise = crusade, cross | Dutch kruisen, to cross, from Latin crux. Another root.
! mean = nasty, vicious, brutal, savage | That’s what it means. The words come from other families.
! blood = bloody, gore | Germanic, from other roots.

# marine
? The root is the sea, or a lake. Its relatives include {a herb named for sea dew = rosemary}, {a woman with a fish’s tail = mermaid ~ siren}, and {a fluffy dog from a land by the Baltic = Pomeranian}.
*móri | PIE | sea, lake
  mare | Latin | sea
    marīnus = marinus | Latin | of the sea
      ~marine = marines | English | of the sea | Latin marinus, “of the sea”. The Marines were soldiers who served on ships. Tell it to the Marines, they’ll believe anything, is how sailors felt about them.
      rōsmarīnus = rosmarinus | Latin | dew of the sea
        ~rosemary | English | dew of the sea | Latin ros marinus, “dew of the sea”: it grows on the cliffs by the Mediterranean. English heard Rose and Mary in it, and spelled it that way.
      marinare | Italian | to pickle in brine
        ~marinate = marinade, marinated | English | to steep in brine | Italian marinare, to pickle in brine, sea water. A marinade was salt water first; now it can be wine, yogurt or soy sauce.
      ~ultramarine | English | from beyond the sea | Medieval Latin ultramarinus, “from beyond the sea”: the deep blue ground from lapis lazuli shipped from Afghanistan. It cost more than gold, so painters saved it for the Virgin’s robe.
    ~maritime | English | by the sea
  *mari | Proto-Germanic | sea, lake
    mere | Old English | lake, sea
      mere = meres | English | lake | Old English mere, a lake or the sea. It survives in Windermere and Buttermere, and in Beowulf, where the hero dives into the monster’s mere for most of a day.
      mermaid = mermaids | English | sea maid | Mere, the sea, and maid: a sea girl. Old English had merewif, “sea woman”, for the monster’s mother in Beowulf, who was no kind of mermaid.
    *mariskaz | Proto-Germanic | marsh
      mersc | Old English | marsh
        marsh = marshes | English | a place by the water | Old English mersc, “a place by the water”. Romney Marsh, on the Kent coast, was once under the sea, and its sheep graze where the fish swam.
      moeras | Dutch | marsh
        ~morass | English | marsh | Dutch moeras, a marsh, through French marais, from a Germanic word related to marsh. A morass is a bog you can’t get out of, which is what paperwork can become.
  *morje | Proto-Slavic | sea
    Pomorze | Polish | land by the sea
      ~Pomeranian = Pomeranians | English | from the land by the sea | Polish Pomorze, “by the sea”: the Baltic coast. The fluffy little dog was bred down there from larger sled dogs, and Queen Victoria made it fashionable.
+ marīnus | English | mariner, submarine, aquamarine, marina
! sea = ocean, seaside | Other words for it, from other roots.
!! mare = mares | A female horse, Old English mearh, from another root.
!! Mary = Maria, Marion | Hebrew Miryam, from another language altogether. A herb here only borrowed the sound.
!! marmalade | Portuguese marmelo, a quince. No sea in it.
!! navy = naval, nautical | Latin navis, a ship. Another root on the same water.

# alibi
? The root is somewhere, or someone, other. Its relatives include {a false name = alias ~ pseudonym}, {a visitor from another planet = alien ~ extraterrestrial, Martian}, and {a sneeze set off by something harmless = allergy}.
*h₂el- | PIE | other, beyond
  alius | Latin | other
    alibī = alibi | Latin | in another place
      ~alibi = alibis | English | elsewhere | Latin alibi, “elsewhere”. In court, pleading alibi meant proving you were somewhere else at the time. Only in the 1900s did it slide into meaning any excuse.
    ~alias = aliases | English | otherwise | Latin alias, “otherwise”, as in John Smith alias Jack Jones: otherwise known as. Computers now keep aliases too, for files that live elsewhere.
    aliēnus = alienus | Latin | belonging to another
      ~alien = aliens, alienate | English | of another place | Latin alienus, “belonging to another”. Aliens were foreigners for six hundred years before any came from space. To alienate someone is to make them a stranger.
  alter | Latin | the other of two
    ~alter = altered, alteration | English | to make other | Latin alter, “the other of two”. To alter something is to make it other. An alter ego is your other self, and an altercation is two people going at each other.
    ~alternate = alternative | English | by turns
    autrui | French | other people
      ~altruism = altruist, altruistic | English | living for others | French altruisme, coined by Auguste Comte in 1851 from autrui, “other people”: living for others, the opposite of egoism.
    ~adultery = adulterer, adulterate | English | going to another | Latin adulterare, “to corrupt”, from ad alter, “to another”. Adulterated food has had something other mixed into it.
  *aljaz | Proto-Germanic | other
    else = elsewhere | English | otherwise | Old English elles, otherwise. Or else, said with menace, leaves the other thing unsaid. Elsewhere is somewhere other.
  ἄλλος = allos | Ancient Greek | other
    ~allegory = allegories, allegorical | English | speaking otherwise | Greek allegoria, “speaking otherwise”: allos, other, and agoreuein, to speak in the assembly. An allegory says one thing and means another.
    ~allergy = allergies, allergic | English | other work | German Allergie, coined in 1906 by the Austrian doctor Clemens von Pirquet: “other work”, the body reacting the other way from what it should.
    ~parallel = parallels | English | beside each other | Greek parallelos, “beside one another”: lines that run alongside each other and never meet, which is the whole point of them.
  ultrā = ultra | Latin | beyond
    ~ulterior | English | farther | Latin ulterior, “farther”. An ulterior motive lies beyond the one you’re shown. Outrage is from the same root, through French outre, beyond: nothing to do with rage.
+ alius | English | alienation
+ ἄλλος | English | allergen, allopathy
+ ultrā | English | ultra, outrage, outrageous
! excuse = pretext, defense | That’s what it came to mean. The words come from other families.
! other = another, others | Germanic, from a different root, though it means the same.
!! altar | Latin altare, a high place for offerings. Another root.
!! ally = alliance, allied | Latin alligare, to bind to. Another root.
!! alley = allay | Old French alee, a going, and Old English alecgan. Other roots.

# etiquette
? The root pricks with a point. Its relatives {get you on the train = ticket}, {cook a slab of beef on a spit = steak ~ barbecue}, and {mark a disgrace like a brand on the skin = stigma}.
*steyg- | PIE | to stick, to prick
  *stikaną | Proto-Germanic | to pierce
    *stikkan | Frankish | to stick
      estiquette | Old French | a label
        ~etiquette | English | a label, then manners | French etiquette, a label: the cards at court that told people where to stand and what to do. It is said Louis XIV’s gardener put up signs to keep courtiers off his lawns.
        ~ticket = tickets | English | a label | Old French estiquet, a note stuck up on a post. Tickets were labels before they were passes, and a parking ticket is still stuck on.
    stick = sticks, sticky, stuck | English | to pierce | Old English stician, to pierce, and sticca, a peg. A stick was a sharp piece of wood for stabbing, and getting stuck was being pinned, like a beetle.
    stitch = stitches | English | a prick | Old English stice, a prick, a sharp pain: a stitch in your side is the old sense. Sewing came later, a prick at a time, and a stitch in time saves nine.
  *staikijaną | Proto-Germanic | to roast on a spit
    steik | Old Norse | roast meat
      ~steak = steaks | English | roast on a spit | Old Norse steik, meat roasted on a spit, from steikja, to roast on a stick. A steak was the piece that went on the skewer.
  instīgāre = instigo | Latin | to goad
    ~instigate = instigator | English | to goad | Latin instigare, to goad, to prick on, the way you’d drive an ox with a pointed stick. Instigators still do the poking.
  stinguere = stinguo | Latin | to prick
    ~distinguish = distinct, distinction | English | to mark apart | Latin distinguere, “to mark apart with pricks”: to tell things apart by marking them. A distinguished person has been marked out from the crowd.
    ~instinct = instincts | English | a prick from inside | Latin instinctus, “a prompting”, a prick from inside. An instinct goads you to act before you’ve thought about it.
  stimulus | Latin | a goad
    ~stimulus = stimulate | English | a goad | Latin stimulus, a goad for driving cattle. A stimulus prods you into action, and stimulating company keeps you from dozing off.
  στίζω = stizo | Ancient Greek | to prick, to tattoo
    ~stigma = stigmata | English | a brand | Greek stigma, a mark pricked or burned in: the brand on a slave or a criminal. The stigmata of saints are marks like Christ’s wounds.
+ stinguere | English | distinctive, indistinct, instinctive, extinguish, extinct, extinction
+ stimulus | English | stimulant, stimulation
+ στίζω | English | stigmatize, astigmatism
! manners = politeness, protocol, courtesy | That’s what it means now. The words come from other families.
! stake = stack | Old English staca, a pointed post, from a related root, but not this one.
!! sting = stinger | Old English stingan, from another root.
! style = stylus | Latin stilus, a pointed writing tool, from a root nobody is sure of. No points.
!! steer = stern | Old English steoran, from another root.

# ambition
? The root goes. Look for {the sign over the way out = exit}, {the notice when someone has passed on = obituary}, and {a nobleman who began as a travel companion = count ~ earl, duke}.
*h₁ey- | PIE | to go
  īre = eo, itum | Latin | to go
    ambīre = ambio | Latin | to go around
      ~ambition = ambitious | English | going around | Latin ambitio, “a going around”: Roman candidates went round the forum in whitened togas, shaking hands for votes. Ambition was the canvassing, then the itch behind it.
    exīre = exeo, exitus | Latin | to go out
      ~exit = exits | English | goes out | Latin exit, “goes out”: a stage direction in printed plays. Exeunt is “they go out”. Shakespeare’s most famous one: Exit, pursued by a bear.
      ~issue = issues | English | a going out | Old French issue, “a way out”, from Latin exitus. Issue was a going out, then children, then the outcome of a question, and at last the question itself.
      ~exeunt | English | they go out | Latin exeunt, “they go out”: the stage direction when several characters leave at once. One leaving alone gets exit, and Shakespeare’s best is in The Winter’s Tale: Exit, pursued by a bear.
    ~transit = transition | English | a going across | Latin transitus, “a going across”. The transit of Venus is the planet crossing the face of the sun; Captain Cook sailed to Tahiti in 1769 to watch one.
    ~initial = initials | English | a going in | Latin initium, “a going in”, a beginning. Your initials are the beginnings of your names, and an initiation is your way in.
    ~perish = perished, perishable | English | to go through | Latin perire, “to go through”, to go to waste, to die. Perish the thought wishes a thought dead before it’s finished.
    ~sedition = seditious | English | a going apart | Latin seditio, “a going apart”: se, apart, and itio, a going. A seditious crowd is one walking off in its own direction.
    ~obituary = obituaries | English | of deaths | Latin obitus, “a going down”, a death, as the sun goes down. An obituary records someone’s going.
    comes = comitis | Latin | one who goes with
      comte | Old French | count
        ~count = counts, countess | English | a companion | Latin comes, “one who goes with”: a companion of the emperor, then a noble. The count of counting is another word, from computare, with nothing to do with this.
        ~county = counties | English | a count’s land | Old French conte, the land of a count. England had earls instead, but kept the French county, and a countess is still an earl’s wife.
    iter = itineris | Latin | a journey
      ~itinerary = itineraries | English | of the road | Latin iter, a journey, a road. An itinerant preacher goes from road to road, and an itinerary was a guide to the roads before it was a plan for your holiday.
  εἶμι = eimi, ienai | Ancient Greek | to go
    ~ion = ions | English | going | Greek ion, “going”. Michael Faraday named the particles in 1834 for the way they travel through a liquid toward the electrodes: anions up, cations down.
+ īre | English | circuit, transient, transitive, initiate, initiative
+ ambīre | English | ambient, ambience
+ εἶμι | English | anion, cation
! goal = aim, drive, desire | Other things that keep you going, from other roots.
! go = went, gone, going | Germanic, from another root.
!! amble = ambulance | Latin ambulare, to walk about. The same ambi-, another root.
!! itch = itchy | Old English giccan. Nothing to do with going, however restless it makes you.
!! visit = visitor | Latin visitare, to go and see. Another root.
! count = counts, counted, counting | to number | Plain English count, to reckon, from Latin computare: another word, spelled the same.

# atom
? The root cuts. Cutting also gave English {a body taken apart for study = anatomy}, {the study of insects nipped in at the waist = entomology}, and {a heavy volume sliced from a longer work = tome ~ volume}.
*temh₁- | PIE | to cut
  τέμνω = temno | Ancient Greek | to cut
    ἄτομος = atomos | Ancient Greek | uncuttable
      ~atom = atoms, atomic | English | uncuttable | Greek atomos, “uncuttable”: Democritus said the world was made of bits too small to cut. Physicists split the atom in the twentieth century, but the name stayed.
    ~anatomy = anatomical | English | a cutting up | Greek anatome, “a cutting up”: anatomy was learned by dissection. Vesalius, in 1543, cut up bodies himself instead of reading what Galen had said about apes.
    τόμος = tomos | Ancient Greek | a slice, a volume
      ~tome = tomes | English | a cut section | Greek tomos, a slice, a section: one volume cut from a longer work. A tome is now any big book, whether or not it was cut from anything.
    ~epitome = epitomize | English | a cutting short | Greek epitome, “a cutting short”: an abridgment, a summary. The epitome of style is style boiled down. It has four syllables, not three.
    ~entomology | English | study of insects | Greek entomon, “cut into”, an insect, for its segmented body. Latin insectum is the same idea, translated: cut into.
    ~dichotomy | English | a cutting in two | Greek dichotomia, “a cutting in two”: a split into two opposed halves. Logicians loved it, and now everyone keeps a false one handy.
    ~tmesis | English | a cutting | Greek tmesis, “a cutting”: splitting a word to push another inside it, as in abso-bloody-lutely. Greek grammarians had a name for it two thousand years before anyone said it on television.
  templum | Latin | a space marked out
    ~temple = temples | English | a space cut off | Latin templum, probably “a space cut off”: the patch of sky or ground a Roman augur marked out to watch for omens. Then the building on it.
    ~contemplate = contemplation | English | to gaze at the templum | Latin contemplari, “to gaze at the templum”: to watch the marked-out sky for omens, closely and for a long time. Contemplating still takes a while.
    ~template = templates | English | a guide | Earlier templet, a small timber in a wall, from French temple, a weaver’s stretcher, from Latin templum. The spelling changed in the 1800s to look like plate.
+ τέμνω | English | lobotomy, tonsillectomy, appendectomy, microtome
+ ἄτομος | English | atomize, subatomic
/ -tomy, -ectomy, -tome | τέμνω | tome, anatom*, dichotom*, epitom*, entomolog*
! cut = chop, slice, carve | That’s what the root does. The words come from other families.
!! tomato | Nahuatl tomatl, by way of Spanish. No cutting involved.
!! tomb = tombstone | Greek tymbos, a burial mound. Another root.
! tempo = temporary, time | Latin tempus, time. Perhaps a stretch, perhaps a section: nobody is sure, so no points.
! molecule = particle, quark | Other small things, from other roots.

# eager
? The root is sharp. Its relatives {turn wine sour = vinegar}, {walk a tightrope on tiptoe = acrobat}, and {make a phrase out of two opposites, like a deafening silence = oxymoron}.
*h₂eḱ- | PIE | sharp
  ācer = acer, acris | Latin | sharp
    aigre | Old French | sharp, sour
      ~eager = eagerly, eagerness | English | sharp, keen | Old French aigre, sharp, sour, from Latin acer. Eager meant pungent first, then keen, the way an appetite is sharp. Eager beavers came along in the Second World War.
      ~vinegar = vinegary | English | sour wine | Old French vin aigre, “sour wine”: wine left too long, until it turned sharp. Eager and vinegar have the same sour root, one in the mind and one in the bottle.
    ~acrimony = acrimonious | English | sharpness | Latin acrimonia, sharpness, bitterness: first of taste, then of temper. An acrimonious divorce is the sour kind.
  acūtus = acutus | Latin | sharpened
    ~acute = acutely | English | sharp | Latin acutus, “sharpened”. An acute angle is a sharp one, an acute pain is sharp and sudden, and the acute accent is the little sharp stroke in café.
  acidus | Latin | sour
    ~acid = acids, acidic | English | sour | Latin acidus, sour. Acids taste sharp, like vinegar and lemons. The acid test was a dab of nitric acid that told gold from fakes.
  ἄκρος = akros | Ancient Greek | at the tip
    ~acrobat = acrobats | English | tiptoe walker | Greek akrobatos, “walking on tiptoe”: akros, at the tip, and bainein, to walk. Acrobats were rope dancers, high up and on their toes.
  ἀκμή = akme | Ancient Greek | a point, a peak
    ~acme | English | the peak | Greek akme, a point, a peak, the prime of life. The Acme company that sells everything to Wile E. Coyote is named for being the best.
    ~acne | English | a copying slip | A copying mistake: Greek akme, a point, was written akne in an old manuscript. The spots stuck, and so did the n.
  ὀξύς = oxys | Ancient Greek | sharp, sour
    ~oxygen | English | acid maker | French oxygene, “acid maker”: Antoine Lavoisier named it in 1777, thinking every acid contained it. He was wrong, and the name has been wrong ever since.
    ~oxymoron = oxymorons | English | sharp-dull | Greek oxymoron, “sharp-dull”: oxys, sharp, and moros, foolish, itself a pointed contradiction. Deafening silence is one.
  *agjō | Proto-Germanic | edge
    ecg | Old English | edge, sword
      edge = edges | English | edge | Old English ecg, an edge, and often the sword itself: the Beowulf poet calls swords simply edges. Being on edge is being sharp, nervously.
    eggja | Old Norse | to sharpen, to goad
      ~egg = egged, egging | English | to goad | To egg someone on is Old Norse eggja, to sharpen, to goad, from the word for an edge. It has nothing to do with eggs, which are another word altogether.
+ ācer | English | acrid, acerbic, exacerbate
+ acūtus | English | acuity, acumen, acupuncture, ague
+ ἄκρος | English | acropolis, acronym, acrophobia
+ ὀξύς | English | oxide, paroxysm
! keen = keenness | Old English cene, bold, from another root.
! sharp = sharpness | Germanic, from another root that means the same.
!! eagle = eagles | Latin aquila, probably the dark bird. Another root, however sharp its eyes.
! sour = bitter, tart | Other sharp tastes, from other roots.
!! acre = acres | Old English aecer, a field. Another root.

# prison
? The root seizes. Its relatives {stalk their dinner = predator}, {jump out from behind the sofa = surprise}, and {let a name slip your mind = forget}.
*gʰed- | PIE | to seize, to take
  prehendere = prehendo, prehensus | Latin | to grab
    prison | Old French | a seizing, a jail
      ~prison = prisons, prisoner | English | a seizing | Old French prison, “a seizing”, from Latin prehensio. A prison was the act of capture first, and the building for keeping your captures second.
    praeda | Latin | booty
      ~prey = preys | English | booty | Latin praeda, booty, what is grabbed in a raid. Birds of prey seize theirs, and to prey on people is to treat them as plunder.
      ~predator = predators, predatory | English | plunderer | Latin praedator, a plunderer, a looter. Biologists took the word in the 1900s for animals that hunt; looters had it first.
    prise | Old French | a taking
      ~prize = prizes | English | a taking | Old French prise, a taking: a ship captured at sea was a prize. The prize you win in a contest is a different word, from price.
      ~surprise = surprised | English | to seize from above | Old French surprendre, “to seize from above”: to come on someone suddenly, the way an army takes a town. A surprise party is a gentler ambush.
    ~comprehend = comprehension | English | to grasp together | Latin comprehendere, “to grasp together”. To comprehend something is to get your mind round it, the same gesture as grabbing.
    imprenable | Old French | that can’t be taken
      ~impregnable | English | that can’t be taken | Old French imprenable, “that can’t be taken”, said of a fortress. English slipped a g in, perhaps thinking of pregnant, which is another word entirely.
  *getaną | Proto-Germanic | to get
    geta | Old Norse | to get
      ~get = gets, got, getting | English | to get | Old Norse geta, to obtain: one of the busiest verbs in English, borrowed from the Vikings. Getting is grabbing, politely.
    forgietan | Old English | to lose hold of
      forget = forgot, forgotten | English | to lose hold of | Old English forgietan, “to lose your grip on”: for-, away, and gietan, to get. Forgetting is letting a memory slip out of your hands.
    beget = begot, begotten | English | to get a child | Old English begietan, to get, to acquire, and then to father a child. The begats of the Bible are a long list of getting.
+ prehendere | English | apprehend, apprehension, apprehensive, comprehensive, reprehensible, prehensile
+ prise | English | enterprise, reprisal, comprise
+ praeda | English | depredation
! jail = gaol, dungeon, cell | Other places to keep people, from other roots.
!! pregnant = pregnancy | Latin praegnans, before birth. Another root.
!! press = pressure, prism | Latin premere, to press, and Greek prisma, a thing sawn. Other roots.
!! price = praise, precious | Latin pretium, a price. Another root, though it sounds like one word here.
! grab = grip, grasp, seize, take | That’s what the root does. The words come from other families.

# poison
? The root drinks. Its relatives {catch a baby’s dribble = bib}, {bubble in a witch’s cauldron = potion ~ brew}, and {began as a Greek drinking party = symposium}.
*peh₃- | PIE | to drink
  pōtāre = poto, potus | Latin | to drink
    pōtiō = potio | Latin | a drink
      poison | Old French | a drink, a poison
        ~poison = poisons, poisonous | English | a drink | Old French poison, a drink, from Latin potio. A poison was any potion, and then a deadly one: the meaning curdled in the Middle Ages, along with a lot of drinks.
      ~potion = potions | English | a drink | Latin potio, a drink, especially a medicinal one, borrowed a second time. Love potions and magic potions kept the old meaning, while poison went its own way.
    ~potable | English | drinkable | Late Latin potabilis, “drinkable”. Potable water is fit to drink, which a great deal of water isn’t.
  bibere = bibo | Latin | to drink
    ~imbibe = imbibed | English | to drink in | Latin imbibere, “to drink in”. You can imbibe knowledge as well as gin, though the second is more usual.
    bevrage | Old French | a drink
      ~beverage = beverages | English | a drink | Old French bevrage, a drink, from beivre, to drink, from Latin bibere. Beverage is the polite word, for people who’d rather not say booze.
    ~bib = bibs | English | a drinking cloth | Probably from Latin bibere, to drink: a cloth for a child who drinks messily. Some say it’s from bibben, to tipple. Either way, it’s for spills.
    ~bibulous | English | fond of drink | Latin bibulus, “fond of drink”. Blotting paper is bibulous too: it soaks things up.
  πίνω = pino, pinein | Ancient Greek | to drink
    συμπόσιον = symposion | Ancient Greek | a drinking party
      ~symposium = symposia | English | drinking together | Greek symposion, “drinking together”: an after-dinner party with wine and talk. Plato’s Symposium is a drinking party where they talk about love. Academic symposia have less wine.
+ bibere | English | bibber, winebibber
+ pōtāre | English | potation
! drink = drank, drunk, drinking | Germanic, from another root that means the same.
!! pot = pottery, potter | Late Latin pottus, from who knows where. Not this root.
!! bible = bibliography, library | Greek biblos, papyrus, from the port of Byblos. Nothing to drink.
!! venom = toxic, toxin | Latin venenum, a love charm, and Greek toxikon, arrow venom. Other roots.
!! potato | Taino batata, through Spanish. No drinking involved.

# noon
? The root is a number, one short of ten. Its relatives include {the month before December = November}, {someone who has almost reached a hundred = nonagenarian}, {a Hindu autumn festival of dancing = Navratri ~ Diwali}, {a week and two days of prayer = novena}, and {the number of lives a cat has = nine}.
*h₁néwn̥ | PIE | nine
  novem | Latin | nine
    nōna = nona | Latin | the ninth hour
      nōn | Old English | the ninth hour
        noon = noons, noonday | English | the ninth hour | Latin nona hora, the ninth hour of daylight, about three in the afternoon, when monks said a prayer and broke their fast. The fast got shorter, and the prayer slid back to midday.
    ~November | English | the ninth month | Latin November, the ninth month of the old Roman year, which began in March. September, October and December are just as far out of place.
    novēna = novena | Medieval Latin | nine days
      ~novena = novenas | English | nine days of prayer | Medieval Latin novena, nine days of prayer, after the nine days the apostles waited between the Ascension and Pentecost.
    ~nonagenarian = nonagenarians | English | in their nineties | Latin nonagenarius, “containing ninety”: someone in their nineties. Octogenarians and centenarians are built the same way.
  *newun | Proto-Germanic | nine
    nigon | Old English | nine
      nine = nines, ninth, ninety | English | nine | Old English nigon. Nine is the most magical of numbers: nine lives, a nine days’ wonder, dressed to the nines, and cloud nine, which was once cloud seven.
  ἐννέα = ennea | Ancient Greek | nine
    ~ennead = enneads | English | a set of nine | Greek enneas, a group of nine: Plotinus’s writings were arranged by his pupil into six sets of nine, the Enneads. Egypt had an Ennead of nine gods.
    ~enneagram = enneagrams | English | nine-line figure | Greek ennea, nine, and gramma, a drawing: a nine-pointed figure. It became a personality test in the 1970s, with nine types of people, which seems too few.
  नव = nava | Sanskrit | nine
    ~Navratri | English | nine nights | Sanskrit nava, nine, and ratri, night: a Hindu festival of nine nights in autumn, with fasting and dancing. Sanskrit nava, Latin novem and English nine are one number.
+ nōna | English | nones, nonagon, nonet
+ nigon | English | ninefold, ninepins
! midday = lunch, afternoon, morning | Other times of day, from other roots.
!! new = news, novel, novice | Latin novus, new, sounds just like the Latin here. Another root.
!! none = nothing, no | Old English nan, “not one”. Another root.
!! nun = nuns | Latin nonna, a nurse. Another root.
! ten = tenth, decade | The next number up, from another root.

# humble
? The root is the ground under your feet. Its relatives {dig up a coffin = exhume}, {wait at the altar for the bride = bridegroom}, and {change color on a branch, though the Greeks called them ground lions = chameleon}.
*dʰéǵʰōm | PIE | earth
  humus | Latin | earth, ground
    humilis | Latin | low, on the ground
      ~humble = humbly | English | low | Latin humilis, “low, on the ground”. Humble pie was made from umbles, a deer’s innards, which sounded like humble, so the servants who ate it were humbled twice.
      ~humiliate = humiliation | English | to bring low | Late Latin humiliare, “to bring low”, to put on the ground. Humility is choosing to be low; humiliation is being put there.
    ~humus | English | earth | Latin humus, earth: the dark, rich part of soil, made of rotted leaves. Hummus, the chickpea dip, is Arabic, and no relation.
    ~exhume = exhumation | English | to dig up | Medieval Latin exhumare, “out of the earth”: to dig up a body. Inhume, to bury, is a much rarer word, because burying is the easy part.
  homō = homo, hominis | Latin | person, earthling
    ~human = humans, humane, humanity | English | earthling | Latin humanus, from homo, “earthling”: people were the creatures of the earth, as against the gods in the sky. Humane is the kindly version of the same word.
    ~homage | English | becoming someone’s man | Old French homage, from homme, man: the ceremony in which a vassal knelt and became his lord’s man. Paying homage is still kneeling, in a way.
    ~homicide = homicides | English | man-killing | Latin homicidium, “man-killing”: homo, man, and caedere, to kill. Homo sapiens is the wise earthling.
  *gumô | Proto-Germanic | man
    brȳdguma = brydguma | Old English | bride’s man
      bridegroom = bridegrooms | English | bride’s man | Old English brydguma, “bride’s man”: guma, a man, the Germanic earthling. Guma died out, and people heard groom, a servant boy, in its place.
  χθών = khthon | Ancient Greek | earth
    ~chthonic | English | of the underworld | Greek khthon, earth, the earth below: chthonic gods lived underground and had their offerings poured into pits. Hades and Persephone were chthonic.
  χαμαί = khamai | Ancient Greek | on the ground
    ~chameleon = chameleons | English | ground lion | Greek khamaileon, “ground lion”: khamai, on the ground, and leon, lion. A small lion that sits on the ground and changes color, which no real lion does.
+ humilis | English | humility
+ homō | English | hominid, homunculus
! modest = meek, shy, lowly | That’s what it means. The words come from other families.
!! hummus | Arabic for chickpeas, and no relation to the soil.
!! humor = humour, humid | Latin umor, moisture. The h was added by mistake. Another root.
!! groom = grooming | The servant boy, from nowhere anyone can trace. He only took over the spelling of the bride’s man.
! earth = earthy, ground, soil | That’s what the root means. The words come from other families.

# clinic
? The root tilts. The same tilt gave English {the weather of a whole region = climate}, {the best moment of a film = climax}, {the cover of a pot = lid}, {the person a lawyer speaks for = client}, and {the thing it’s bad luck to walk under = ladder}.
*ḱley- | PIE | to lean
  κλίνω = klino | Ancient Greek | to lean, to slope
    κλίνη = kline | Ancient Greek | bed, couch
      ~clinic = clinics, clinical | English | bedside | Greek klinike, the art of the bedside, from kline, a bed. A clinic was teaching medicine at a patient’s bed. Clinical meant at the bedside before it meant cold.
    κλίμα = klima | Ancient Greek | slope, zone
      ~climate = climates | English | slope | Greek klima, a slope: the slant of the earth toward the sun, which made the zones from the hot south to the cold north. A climate was a band on the map before it was weather.
    κλῖμαξ = klimax | Ancient Greek | ladder
      ~climax | English | ladder | Greek klimax, a ladder: a figure of speech that rises step by step. Climbing to the top of the ladder made it the high point.
  clīnāre = clino | Latin | to lean
    ~decline = declined | English | to lean away | Latin declinare, “to lean away”: to turn aside, to sink, to say no. In grammar, nouns decline, leaning away from their basic form.
    ~recline = reclining | English | to lean back | Latin reclinare, “to lean back”. Romans reclined on couches to eat, propped on one elbow, which is less comfortable than it sounds.
    ~incline = inclination | English | to lean toward | Latin inclinare, “to lean toward”. An inclination is a leaning, whether of a hillside or of your heart.
  cliēns = cliens | Latin | one who leans on another
    ~client = clients | English | dependent | Latin cliens, probably “one who leans” on a powerful patron for protection, and owed him votes and greetings in return. Clients still lean on lawyers, and pay.
  *hlainijaną | Proto-Germanic | to lean
    lean = leans, leaned, leant | English | to lean | Old English hleonian, to lean, the Germanic side of the root. Leaning on someone is relying on them, just like a client.
  *hlaidrī | Proto-Germanic | ladder
    hlǣder | Old English | ladder
      ladder = ladders | English | a leaning thing | Old English hlaeder, “the leaning thing”: a ladder leans against a wall. A ladder in a stocking is a run of broken stitches that looks like one.
  *hlidą | Proto-Germanic | a cover
    lid = lids | English | a cover | Old English hlid, a cover, probably what leans over an opening. Eyelids are the lids of the eyes, and to flip your lid is to lose your temper.
+ κλίνω | English | cline, enclitic, triclinium, syncline, anticline
+ clīnāre | English | declension, declination, recliner, disinclined
+ κλίμα | English | acclimatize, acclimate, climatic
!! climb = climber | Old English climban, to cling and clamber. Another root, despite the look of it.
! hospital = doctor, surgery, ward | Other places for the sick, from other roots.
!! lend = loan | Old English laenan, from another root.
! slant = slope, tilt | Other angles, from other roots.
!! clean = cleanse | Old English claene, from another root.
! lean = leans, leaner | thin | Plain English lean, thin, from Old English hlæne: another word, spelled the same.

# nausea
? The root floats on water and carries sailors. Its relatives {dug Britain’s canals = navvy}, {sailed with Jason for the fleece = Argonaut}, and {fill the long middle of a church = nave}.
*neh₂u- | PIE | boat
  ναῦς = naus | Ancient Greek | ship
    ναυσία = nausia | Ancient Greek | seasickness
      nausea | Latin | seasickness, disgust
        ~nausea = nauseous, nauseating, nauseate | English | ship-sickness | Greek nausia, “ship-sickness”: what you feel on a rolling deck. Latin already used it for any sick stomach, and English stretched it to disgust.
        noise | Old French | din, quarrel
          ~noise = noises, noisy | English | uproar | Old French noise, a din or a quarrel, probably from Latin nausea: the misery and racket of a ship full of seasick passengers. How the sense traveled, nobody is quite sure.
    ναύτης = nautes | Ancient Greek | sailor
      ναυτικός = nautikos | Ancient Greek | of sailors
        ~nautical = nautically | English | of sailors | Greek nautikos, of sailors. A nautical mile is one minute of latitude, about 1.15 ordinary miles, so a navigator can measure distance straight off the chart.
      ~Argonaut = Argonauts | English | sailor of the Argo | Greek Argonautai, the sailors of the Argo, who went with Jason for the Golden Fleece. A small octopus that sails in a paper-thin shell is called an argonaut too.
    ναυτίλος = nautilos | Ancient Greek | sailor
      ~nautilus | English | sailor | Greek nautilos, a sailor: the shelled sea creature was thought to raise an arm as a sail. Jules Verne gave the name to Captain Nemo’s submarine, and in 1954 the US Navy gave it to the first nuclear one.
  nāvis = navis | Latin | ship
    ~nave = naves | English | ship | Latin navis, a ship: the long central hall of a church, perhaps for a roof like an upturned hull, perhaps because the Church was a ship carrying souls.
    nāvālis = navalis | Latin | of ships
      ~naval | English | of ships | Latin navalis, of ships. A naval battle is fought at sea; a navel is something else, from another root, and rather more peaceful.
    nāvigāre = navigo | Latin | to sail
      ~navigate = navigation, navigator | English | to steer a ship | Latin navigare, to drive a ship. Your phone navigates for you now, and the word has been to sea, to the air and into space on the way.
        ~navvy = navvies | English | a canal digger | Short for navigator: the laborers who dug Britain’s canals, which were called navigations, in the 1700s. They went on to build the railways.
    navie | Old French | a fleet
      ~navy = navies | English | fleet | Old French navie, a fleet, from Latin navis. Navy blue is the dark blue of British naval uniforms, named in 1840.
+ ναῦς | English | astronaut, cosmonaut, aeronaut
+ nāvigāre | English | circumnavigate, navigable
!! navel = belly button | It sounds like it belongs on board, but the navel is Germanic and comes from another root.
!! naughty = naught | It sounds seaworthy too, but it comes from naught, nothing, from another root.
! ship = ships, boat, boats, sail, sailor, sailors, vessel, yacht | Germanic ships and boats, from other roots. Look for the Greek one.
! sick = sickness, vomit, queasy, seasick | The feeling, in other words. Which one began at sea?
! marine = mariner, maritime | Of the sea, from another root. Look for the ship.

# cereal
? The root makes things grow. It grows into {a roll shaped like the young moon = croissant}, {the stuff of sidewalks = concrete ~ cement, pavement}, and {the people who work a ship = crew}.
*ḱerh₃- | PIE | to grow, to feed
  Cerēs = Ceres | Latin | goddess of grain
    cereālis = cerealis | Latin | of Ceres
      ~cereal = cereals | English | of Ceres | Latin cerealis, “of Ceres”, the Roman goddess of grain and harvest, whose festival came every April. Since about 1900 it has also meant what comes out of a box at breakfast.
    ~Ceres | English | a dwarf planet | The first asteroid ever found, in 1801, named by its discoverer in Palermo for Sicily’s own goddess. Since 2006 it has been called a dwarf planet, like Pluto.
  creāre = creo | Latin | to bring forth
    ~create = creation, creative | English | to make grow | Latin creare, to bring forth, to make grow. It began with crops and children, and ended with poems and spreadsheets.
    creātūra = creatura | Late Latin | a created thing
      ~creature = creatures | English | a made thing | Late Latin creatura, a thing made. Creature comforts are whatever keeps the made thing happy.
    criar | Portuguese | to raise
      crioulo | Portuguese | raised at home
        ~Creole = Creoles, creole | English | raised at home | Portuguese crioulo, “raised at home”: someone born in the colonies rather than brought there. It came to mean the people, their cooking, and the new languages they made out of old ones.
  crēscere = cresco | Latin | to grow
    ~crescent = crescents | English | growing | Latin crescens, “growing”: the young moon, a sliver that grows a little every night. In music the same word, through Italian, is crescendo.
      croissant | French | crescent
        ~croissant = croissants | English | crescent | French for crescent, the young moon. Vienna had a crescent roll first, the kipferl, and a Viennese baker brought it to Paris in the 1830s.
    ~increase = increased, increasing | English | to grow on
    concrētus = concretus | Latin | grown together
      ~concrete | English | grown together | Latin concretus, “grown together”, hardened. Roman concrete, made with volcanic ash, still holds up the dome of the Pantheon after nineteen centuries.
    croître | French | to grow
      recrue | French | new growth
        ~recruit = recruits, recruitment | English | new growth | French recrue, “new growth”: fresh troops to make an army grow back after its losses.
    creue | Old French | an increase
      ~crew = crews | English | a reinforcement | Old French creue, “an increase”: extra soldiers sent to make a garrison bigger. By the 1600s it was any band of workers, and then the people who sail a ship.
+ creāre | English | procreate, recreate, recreation
+ crēscere | English | decrease, accrue, crescendo
!! serial = series, serialize | It sounds exactly the same, but serial is from Latin series, a row, from another root.
!! sincere = sincerely, sincerity | Without wax, says an old explanation, about sculptors who filled cracks. It isn’t true, and the word is from another root.
! grain = grains, wheat, oats, corn, barley, rice | Exactly what she looked after. Now look for her name.
! grow = growth, grew, grown | The meaning of the root, from another one.
! moon = crescent moon | The young moon has a Latin name here. What does it mean?

# candidate
? The root glows white. Its relatives {hang lit from the ceiling = chandelier}, {sell rope and tar to ships = chandler}, and {drift up as smoke in church = incense}.
*(s)kend- | PIE | to shine, to glow
  candēre = candeo | Latin | to shine, to be white
    candidus | Latin | shining white
      candidātus = candidatus | Latin | dressed in white
        ~candidate = candidates, candidacy | English | dressed in white | Latin candidatus, “dressed in white”: Romans running for office wore togas whitened with chalk, so the voters could pick them out in the forum.
      ~candid = candidly, candor | English | white, pure | Latin candidus, bright white, then pure, then honest. A candid camera catches people before they can put on their public face.
    candēla = candela | Latin | a candle
      ~candle = candles | English | a light | Latin candela, from candere, to shine. The candela is still the unit of brightness, about as much as one candle gives.
      chandelle | Old French | candle
        ~chandelier = chandeliers | English | candle holder | French chandelier, a holder for candles. The light hanging from your ceiling keeps the name, even if no candle has been near it for a century.
        ~chandler = chandlers | English | candle maker | Old French chandelier, a candle maker. A ship’s chandler came to sell everything a ship needed, and the name became a surname, Raymond’s and Bing’s among them.
    incandēscere = incandesco | Latin | to begin to glow
      ~incandescent | English | glowing white | Latin incandescere, to begin to glow white. An incandescent bulb heats a thin wire until it shines, and wastes most of its power as heat.
  incendere = incendo | Latin | to set on fire
    ~incense | English | something set burning | Latin incensum, “something set on fire”. To incense a person is the same act: setting them alight.
      ~frankincense | English | true incense | Old French franc encens, “true incense”, the finest kind. It is the resin of trees from Arabia and Somalia, and the Magi brought it to Bethlehem.
    ~incendiary | English | setting on fire
+ candidus | English | candidacy, candidature
+ candēla | English | candelabra, candelabrum, candlestick
!! candy = candies, sugar candy | It sounds like a cousin, but candy is from Arabic qand, sugar, from another root.
! kindle = kindling | It sets things alight, and it might belong here, but it is Old Norse and nobody knows its root. No points for a maybe.
! white = chalk, toga, whiten | Exactly what the Romans meant. Now find the English word they left behind.
! elect = election, vote, voter, ballot, campaign | The right race, run on other roots.
! lamp = lamps, lantern, torch, wick | Other lights, other roots.
!! Canada = Canadian | Iroquoian kanata, a village. There’s plenty of snow, but the word isn’t about its color.

# porcelain
? The root is a young pig. Look for {the meat on a roasting spit = pork}, {a snouted swimmer = porpoise}, and {an African digger named by the Dutch = aardvark}.
*pórḱos | PIE | young pig
  porcus | Latin | pig
    porcellus | Latin | piglet
      porcella | Italian | little sow
        porcellana | Italian | cowrie shell
          ~porcelain | English | cowrie shell | Italian porcellana, a cowrie shell, from porcella, little sow: sailors thought the shell’s curve looked like one. Marco Polo used the word for Chinese china, which shone like the shell.
    porc | Old French | pig
      ~pork | English | pig meat | Old French porc, pig. After 1066 the English kept the pigs and the Normans ate them: swine in the sty, pork on the table.
    porcopiscis | Medieval Latin | pig fish
      ~porpoise = porpoises | English | pig fish | Old French porpois, from Latin porcus piscis, “pig fish”, for its snout. Medieval cooks served it on fast days, since by their reckoning it was a fish.
    porc espin | Old French | spiny pig
      ~porcupine = porcupines | English | spiny pig | Old French porc espin, “spiny pig”. Hamlet’s ghost speaks of the fretful porpentine, and the spelling wandered for two centuries before it settled.
    porcino | Italian | of pigs
      ~porcini | English | little pigs | Italian porcini, “piglets”: fat brown mushrooms that pigs root up and gobble. Italians and pigs agree about them.
  *farhaz | Proto-Germanic | young pig
    fearh | Old English | young pig
      farrow = farrowing | English | a litter of pigs | Old English fearh, a young pig: Latin porcus with the p turned into f the Germanic way, as in father and pater, or fish and piscis.
    varken | Dutch | pig
      aardvark | Afrikaans | earth pig
        ~aardvark = aardvarks | English | earth pig | Afrikaans aardvark, “earth pig”: Dutch settlers named it for its snout and its burrows. It sits near the start of nearly every English dictionary.
  *orkos | Proto-Celtic | young pig
    ~Orkney | English | islands of the young pigs | Latin Orcades, from a Celtic tribe named the young pigs, or the boars. Norse settlers heard orkn, a seal, in the name, and the islands have been seal islands ever since.
+ porcus | English | porcine
! pig = pigs, piglet, hog, swine, sow, boar | Plain English pigs, from other roots. Look for the Latin one.
!! china = chinaware, ceramic, pottery | The other name for the same dishes, after the country they came from.
!! porch = portico, port | It starts the same way, but a porch is a doorway, from another root.
!! porridge = pottage | Porridge is pottage, from pot, from another root.
! porpentine | Shakespeare’s spelling, for another animal on this tree. Which one?

# budget
? The root swells. Its relatives {swell a sail = billow}, {blow up a fire = bellows}, and {slosh at the bottom of a ship = bilge}.
*bʰelǵʰ- | PIE | to swell
  *bolgos | Proto-Celtic | bag
    bulga | Latin | leather bag
      bouge | Old French | leather bag
        bougette | Old French | little bag
          ~budget = budgets, budgetary | English | little bag | Old French bougette, a little leather bag. The Chancellor of the Exchequer opened his bag in Parliament to present the year’s accounts, and by 1733 the bag had given them its name.
        ~bulge = bulges, bulging | English | a swelling | Old French bouge, a leather bag. A bag stuffed full bulges, and the word followed what bags do.
          ~bilge = bilges | English | a ship’s belly | Another spelling of bulge: the rounded bottom of a ship, and the dirty water that collects there. Talking bilge is talking that kind of water.
  Belgae | Latin | the Belgae
    ~Belgium = Belgian, Belgians | English | land of the Belgae | Latin Belgae, a tribe of Gaul, perhaps “the swollen ones”: puffed up with anger, or with pride. Caesar called them the bravest of the Gauls.
  *balgiz | Proto-Germanic | bag, skin
    belg | Old English | bag
      belly = bellies | English | bag | Old English belg, a bag or a purse. Only around 1300 did it settle on the bag you carry in front of you.
      bellows | English | bags | Old English belgas, bags: the plural of belly. A bellows is a pair of bags that blow, and the word kept its plural even for one.
    *bulgijǭ | Proto-Germanic | a swell
      bylgja | Old Norse | a wave
        ~billow = billows, billowing | English | a swelling wave | Old Norse bylgja, a wave: water swelling up. Sails and smoke billow too.
    *bulstraz | Proto-Germanic | a cushion
      bolster = bolsters, bolstered | English | a stuffed pillow | Old English bolster, a long stuffed pillow. To bolster something is to prop it up, the way the pillow props your head.
+ belly | English | potbelly, bellyache, bellyful
! bag = bags, purse, sack, wallet, pouch | The meaning of the root, from other ones.
!! bulk = bulky | It swells like the rest, but it is Old Norse for a ship’s cargo, from another root.
!! bell = bells | A bell swells, but its name comes from another root.
! money = cash, accounts, spending, finance, tax, taxes | What a budget is about now. What used to carry it?
! balloon = ball, balls | Swelling things from a neighboring root, not this one.

# glamour
? The root scratches marks into clay and stone. Its relatives {cover the walls of Pompeii = graffiti}, {weigh almost nothing = gram}, and {walk sideways on the beach = crab}.
*gerbʰ- | PIE | to scratch, to carve
  γράφω = grapho | Ancient Greek | to scratch, to write
    γραμματική = grammatike | Ancient Greek | the art of letters
      gramaire | Old French | grammar, learning
        ~grammar = grammars, grammatical | English | the art of letters | Greek grammatike, the art of letters. In the Middle Ages grammar meant all learning, Latin above all, and people suspected the learned of magic.
          glamer | Scots | a spell
            ~glamour = glamorous, glamor | English | a magic spell | A Scots form of grammar: learning, then occult learning, then a spell over the eyes. Walter Scott brought it into English in 1805, and Hollywood gave it the shine.
    γράμμα = gramma | Ancient Greek | a letter, a small weight
      ~gram = grams | English | a small weight | Greek gramma, a letter, and later a tiny weight, a twenty-fourth of an ounce. The French took it for their metric system in 1795.
      ~program = programs | English | a public notice | Greek programma, a notice written up in public. Then the list of a concert, then a plan, then instructions for a machine.
    γραφεῖον = grapheion | Ancient Greek | a stylus
      graphium | Latin | a stylus
        graffio | Italian | a scratch
          ~graffiti | English | scratchings | Italian graffiti, “scratchings”: first the words and pictures scrawled on the walls of Pompeii, which archaeologists found by the thousand.
        graife | Old French | a stylus
          ~graft = grafts, grafting | English | a pointed shoot | Old French graife, a stylus: the shoot cut to a point and pushed into another plant looked like one. Graft as dishonest money is probably another word.
  *krabbô | Proto-Germanic | crab
    crabba | Old English | crab
      crab = crabs | English | the scratcher | Old English crabba, “the scratcher”, which is just what one does to your hand. A crabby person pinches the same way.
  *kerbaną | Proto-Germanic | to cut
    ceorfan | Old English | to cut
      carve = carved, carving | English | to cut | Old English ceorfan, to cut: the same scratching, done with a knife. A carvery is where the roast gets the same treatment.
      kerf = kerfs | English | a saw cut | Old English cyrf, a cut: the slot a saw leaves behind as it goes. Carpenters still allow for it when they measure.
+ γράφω | English | graphic, paragraph, autograph, telegraph, photograph, biography, geography
+ γράμμα | English | epigram, telegram, diagram, anagram
! magic = spell, charm, enchant, enchantment, witchcraft | The meaning, from other roots. Look for the one that started out in a schoolroom.
!! glitter = glow, gleam, glimmer, glare, glisten | Bright gl- words, all from another root.
! scratch = scrape, scrawl, scribble | The meaning of the root, from other ones.
! crawl = crawled | It might belong with the scratcher on the beach, and it might not. Nobody is sure, so no points.
!! school = scholar | Where the art of letters was learned. It comes from Greek scholē, leisure, which is another root.

# flamingo
? The root shines and burns. Its relatives {burn down a whole city = conflagration}, {dress loudly enough to be seen across the room = flamboyant}, and {clog your throat when you have a cold = phlegm ~ mucus}.
*bʰleg- | PIE | to shine, to burn
  flamma | Latin | a flame
    flamme | Old French | a flame
      ~flame = flames, flaming | English | a blaze | Latin flamma, a blaze. An old flame is a love that once burned, and a flame war is the same fire, set on the internet.
      flamenc | Occitan | flame-colored
        flamengo | Portuguese | flamingo
          ~flamingo = flamingos, flamingoes | English | flame-colored | Portuguese flamengo, from Occitan flamenc, “flame-colored”. A flamingo hatches grey and turns pink from the shrimp and algae it eats, so zoos add pigment to its food.
      flamboyer | Old French | to blaze
        ~flamboyant = flamboyance | English | blazing | French flamboyant, “blazing”: first a late Gothic style whose stone window tracery curls like flames, then anyone dressed to be noticed from across the room.
    inflammāre = inflammo | Latin | to set on fire
      ~inflammation = inflamed, inflammatory | English | setting on fire | Latin inflammare, to set on fire: a red, hot, swollen wound looks like one. Inflammable means it burns easily, which is why fuel trucks switched to flammable.
  flagrāre = flagro | Latin | to burn
    ~flagrant = flagrantly | English | blazing | Latin flagrans, burning. A flagrant foul blazes so openly that no referee can miss it, and in flagrante delicto is “while the crime is still blazing”.
    ~conflagration = conflagrations | English | a burning together | Latin conflagrare, to burn up together. The word is kept for the big ones: the Great Fire of London in 1666 was a conflagration, and your burnt toast is not.
  fulmen | Latin | lightning
    ~fulminate = fulminating, fulmination | English | to hurl lightning | Latin fulminare, to strike with lightning. To fulminate is to hurl thunderbolts of words, the way an angry columnist does every Sunday.
  φλέγω = phlego | Ancient Greek | to burn
    φλέγμα = phlegma | Ancient Greek | inflammation
      ~phlegm = phlegmatic | English | inflammation | Greek phlegma, inflammation, then the slimy humor it was thought to produce. Too much of it made a person sluggish, so a phlegmatic one stays calm while everyone else catches fire.
    φλόξ = phlox | Ancient Greek | a flame
      ~phlox | English | a flame | Greek phlox, “flame”, for the blazing colors of the flowers. Botanists gave the name to a whole American family, mostly pink, purple and fire red.
  *blakaz | Proto-Germanic | burnt
    blæc | Old English | black
      black = blacken, blackness | English | burnt | Old English blæc, probably “burnt”: the color of what a fire leaves behind, soot and charcoal.
+ flamma | English | flammable, nonflammable, aflame, flambé
+ flagrāre | English | flagrancy
!! flamenco | Spanish for Flemish, for reasons nobody agrees on. Despite the swirling red skirts, it comes from another root.
! fire = fires, blaze, burn, burning | Plain English fire, from other roots.
! pink = rose | The bird’s color, from another root.
!! phoenix | Greek for a purple red, the dye of Phoenicia, and for the bird that rises from its ashes. Another root.
!! flash = flashes | It sounds like a cousin, but flash is an English sound word, from another root.

# insult
? The root jumps. Its relatives {leap about in a hot pan with butter = sauté}, {go heels over head on the lawn = somersault ~ cartwheel}, and {spring back into shape after a hard knock = resilient}.
*sel- | PIE | to jump
  salīre = salio | Latin | to jump
    insultāre = insulto | Latin | to jump on
      ~insult = insults, insulting | English | to jump on | Latin insultare, to leap upon, to trample a fallen enemy. Doctors still call any harm to the body an insult, and a stroke is an insult to the brain.
    saltāre = salto | Latin | to leap about
      ~assault = assaults | English | a leap at | Vulgar Latin assaltus, “a leap at”: the jump onto the enemy’s walls. Assault and insult are the same attack, one with a ladder and one with words.
      ~somersault = somersaults | English | a leap over | Old French sombresault, from Latin supra, over, and saltus, a leap. Children have been flipping heels over head under this name since the 1500s.
    sauter | French | to jump
      ~sauté = sauteed, saute, sautéed | English | jumped | French sauté, “jumped”: the pieces leap in the hot butter when you shake the pan. A good cook tosses them without a spoon.
    resilīre = resilio | Latin | to jump back
      ~resilient = resilience | English | jumping back | Latin resilire, to leap back. Physics came first: a resilient spring jumps back into shape. Then the word moved on to people who bounce back after a blow.
      resultāre = resulto | Latin | to rebound
        ~result = results | English | a rebound | Latin resultare, to spring back, to rebound. A result is whatever bounces back at you from what you did.
    exsultāre = exsulto | Latin | to leap up
      ~exult = exultant, exultation | English | to leap for joy | Latin exsultare, to leap up: the jump of pure joy. Exult and insult are mirror images, one leaping up and the other leaping on.
    ~salient = salience | English | leaping out | Latin saliens, leaping. A salient point jumps out at you, and a salient in a battle line juts out into enemy ground, as at Ypres.
    dēsultor | Latin | a circus rider
      ~desultory | English | jumping about | Latin desultor, a circus rider who leapt from horse to horse at full gallop. Desultory work skips around the same way, never settling on anything.
  ἅλλομαι = hallomai | Ancient Greek | to jump
    ἅλμα = halma | Ancient Greek | a jump
      ~Halma | English | a jump | Greek halma, “a jump”. George Howard Monks, a Boston surgeon, invented the board game in 1883, and Chinese checkers is its star-shaped grandchild.
+ salīre | English | assail, assailant, salience, resilience
! salmon | Latin salmo, perhaps a leaper, perhaps not. Nobody knows, so no points.
!! salt = salty, saline | It sounds right, but salt is from another root.
! jump = leap, spring, hop | The meaning of the root, in English from other roots.
! offend = offense, offensive | Another way to hurt, from another root.
!! salad = salads | Salted greens, from the root of salt, not this one.

# fool
? The root puffs things up with air. Its relatives {hold each hair at the root = follicle}, {drop into a box on election day = ballot}, and {charge around a china shop = bull}.
*bʰel- | PIE | to blow, to swell
  follis | Latin | bellows, a windbag
    fol | Old French | a madman
      ~fool = fools, foolish | English | a windbag | Latin follis, a bellows, a bag of wind: Roman slang for an airhead. The Old French fol was a madman, then the court jester, licensed to say what nobody else dared.
      ~folly = follies | English | madness | Old French folie, madness. A folly is also a useless tower on a rich man’s estate, and the Ziegfeld Follies were madness set to music.
    folliculus | Latin | a little bag
      ~follicle = follicles | English | a little bag | Latin folliculus, a little bag. Every hair grows out of one, and so does every egg in an ovary.
  *ballô | Proto-Germanic | a ball
    ~ball = balls | English | a swollen thing | Old English or Norse ball, a swollen round thing. The ball you dance at is another word, from Latin ballare, to dance.
    balla | Italian | a ball
      ballotta | Italian | a little ball
        ~ballot = ballots | English | a little ball | Italian ballotta, a little ball. In Venice citizens voted by dropping balls into a box, and blackballing someone still means voting no.
      pallone | Italian | a big ball
        ~balloon = balloons | English | a big ball | French ballon, from Italian pallone, a big ball. The first passengers of a Montgolfier balloon, in 1783, were a sheep, a duck and a rooster.
  *bullô | Proto-Germanic | a bull
    ~bull = bulls | English | the swollen one | Old Norse boli, probably “the swollen one”, a beast built like a barrel. Bull-headed and bull market both borrow its brute strength.
    bullock = bullocks | English | a young bull | Old English bulluc, a young bull, usually one gelded to pull the plow. In Australia the bullocky drove the ox teams, and was famous for what he shouted at them.
  *bullǭ | Proto-Germanic | a round vessel
    bowl = bowls | English | a round thing | Old English bolla, a round vessel. A stadium shaped like one gave American football the Rose Bowl, and then the Super Bowl.
+ follis | English | foolery, foolishness, foolproof, foolhardy, foolscap
+ *ballô | English | ballpark, ballroom
! jester = clown, buffoon, idiot | Other fools, from other roots.
!! foliage = folio, foil, leaf | It looks like a cousin, but folium is Latin for a leaf, from another root.
! wind = windbag, air | The joke behind the word. Now find the Latin bag.
!! bellows | A bag that blows, from a neighboring swelling root, not this one.
!! fall = fallen | Another root, though fools do it a lot.

# plague
? The root strikes a blow. Its relatives {pluck a guitar string = plectrum ~ pick}, {beat the breast in mourning = plangent}, and {strike a man down without warning = apoplexy}.
*pleh₂k- | PIE | to strike
  πλήσσω = plesso | Ancient Greek | to strike
    πλαγά = plaga | Ancient Greek | a blow
      plāga | Latin | a blow, a wound
        ~plague = plagues | English | a blow | Latin plaga, a blow, a stroke. The ten plagues of Egypt were blows from heaven, and after the Black Death the word meant any deadly epidemic.
    πλῆκτρον = plektron | Ancient Greek | a striker
      ~plectrum = plectra, plectrums | English | a striker | Greek plektron, a thing to strike with. Guitarists call it a pick, but the Greeks plucked their lyres with the same little blade.
    ἀποπληξία = apoplexia | Ancient Greek | a striking down
      ~apoplexy = apoplectic | English | a striking down | Greek apoplexia, “a striking down”: a stroke that fells a man without warning. An apoplectic boss is red enough to look about to suffer one.
    παραπληγία = paraplegia | Ancient Greek | a stroke on one side
      ~paraplegia = paraplegic | English | struck at the side | Greek paraplegia, a stroke on one side. Doctors now use it for the loss of both legs, and hemiplegia for one side of the body.
    πλάζω = plazo | Ancient Greek | to drive astray
      ~plankton | English | drifting | Greek planktos, driven astray, drifting, probably from the same striking root: things knocked about by the waves. Victor Hensen named the drifting sea life in 1887.
  plangere = plango | Latin | to beat the breast
    ~plaintive = plaintively | English | mourning | Old French plaintif, from Latin plangere, to beat the breast in grief. A plaintive song still sounds like someone beating theirs.
    ~complain = complaint, complaints | English | to lament together | Vulgar Latin complangere, to beat the breast together, to lament. Complaining has come down in the world since.
    ~plaintiff = plaintiffs | English | the lamenting one | Old French plaintif, the one who laments: the person who brings a complaint to court. Plaintiff and plaintive were once the same word.
+ plangere | English | plangent, complainant
!! plaque = plaques | A flat plate, from Middle Dutch placke, from another root, though your dentist may call it a plague.
!! pest = pestilence, pestilent | Another epidemic, from another root.
! epidemic = pandemic | Upon the people, from another root. What used to strike them?
!! plank = planks | It sounds like a drifting cousin, but a plank is Latin planca, a board, from another root.
! flog = flogging | It strikes, but it comes from another root.

# taxi
? The root touches. Its relatives {pass a cold from hand to hand = contagious}, {stay whole with nothing broken off = entire}, and {wait on your to-do list = task}.
*teh₂g- | PIE | to touch
  tangere | Latin | to touch
    taxāre = taxo | Latin | to touch, to assess
      taxa | Medieval Latin | a charge
        ~tax = taxes, taxation | English | an assessment | Latin taxare, to touch sharply, then to assess what a thing is worth. The tax man still lays a finger on everything you own.
        tasca | Medieval Latin | a tax in labor
          ~task = tasks | English | a tax in work | Medieval Latin tasca, a scrambled taxa: a tax paid in labor, so many days of work for the lord. Taking someone to task is demanding they pay up.
        Taxameter | German | a fare meter
          ~taxi = taxis, taxicab | English | a fare meter | German Taxameter, a meter that charged by distance. Cabs fitted with one became taximeter cabs, then taxis. Cab is short for cabriolet, a carriage that bounced like a goat.
    contingere = contingo | Latin | to touch on all sides
      ~contact = contacts | English | a touching | Latin contactus, a touching together. In the 1920s Americans began to contact people, and grammarians winced for a decade.
      contāgiō | Latin | a touching
        ~contagious = contagion | English | spread by touch | Latin contagio, a touching. Long before germs were understood, doctors knew some diseases passed by contact, and laughter spreads the same way.
    integer | Latin | untouched, whole
      ~integer = integers | English | untouched | Latin integer, “untouched”, so whole. Mathematicians use it for the numbers with no fraction broken off them.
      entier | Old French | whole
        ~entire = entirely | English | untouched | Old French entier, from Latin integer, “untouched”. An entire thing has had nothing taken from it, which is also what integrity means.
    ~tangent = tangents, tangential | English | touching | Latin tangens, touching. A tangent touches a circle at one point and flies off, which is what a speaker does when he goes off on one.
    ~tact = tactful, tactile | English | a sense of touch | Latin tactus, touch. Tact is a fine sense of touch for other people’s feelings, and tactile is the plain kind, in your fingertips.
+ tangere | English | tangible, intangible, contingent, contiguous
+ integer | English | integral, integrate, integrity
!! tangerine = tangerines | Named for Tangier in Morocco, not for touching.
!! cab = cabs | The other half of the name: short for cabriolet, a carriage that bounced like a goat, from another root.
! tango | Perhaps from Spanish tañer, to strum, from this root, perhaps from an African word. Nobody knows, so no points.
!! touch = touched | Old French tochier, probably a knocking sound, from another root.
!! tactics = tactic | Greek taktika, the art of drawing up troops, from another root.
! meter = metre | The other half of the name, Greek for measure, from another root.

# mosquito
? The root is a small buzzing fly. Its relatives {fire a lead ball with a bang = musket}, {swing swords for the king in a French novel = musketeer}, and {swarm hikers on still Scottish evenings = midge}.
*mu- | PIE | fly, gnat
  musca | Latin | fly
    mosca | Spanish | fly
      ~mosquito = mosquitoes, mosquitos | English | little fly | Spanish mosquito, “little fly”. It kills more people than any other animal, by carrying malaria, and only the females bite: they need the blood for their eggs.
    mosca | Italian | fly
      moschetto | Italian | sparrowhawk
        mousquet | French | musket
          ~musket = muskets | English | little fly | Italian moschetto, first a small sparrowhawk, “little fly”, then a crossbow bolt, then a gun. Weapons were often named after birds of prey, and this bird was named after a fly.
          ~musketeer = musketeers | English | soldier with a musket | French mousquetaire, a soldier with a musket. In Dumas’s novel the three musketeers almost never fire one: they fight with swords and talk a great deal.
    muscārius | Latin | of flies
      ~muscarine | English | mushroom poison | Latin muscarius, of flies. The poison was found in fly agaric, the red mushroom with white spots that was crumbled into a saucer of milk to kill flies.
  μυῖα = muia | Ancient Greek | fly
    ~myiasis | English | maggots in flesh | Greek muia, a fly: myiasis is a living body infested by fly larvae. Civil War surgeons noticed that wounds with maggots healed cleaner, and maggot therapy is back in hospitals.
  *mugjō | Proto-Germanic | gnat
    mycg | Old English | gnat
      midge = midges | English | gnat | Old English mycg, a gnat. Scottish midges rise on still summer evenings in clouds so thick that hikers wear head nets.
    Mücke | German | gnat | German Mücke, a gnat. To make an elephant out of a Mücke is the German way of making a mountain out of a molehill.
  муха = mukha | Russian | fly | Russian mukha, a fly. Mukha-Tsokotukha, the Buzzing Fly, is a 1924 children’s poem by Korney Chukovsky about a fly’s birthday party and a heroic mosquito.
! fly = flies | Plain English fly, from another root.
!! mosque | Arabic masjid, a place of kneeling, from another root.
!! musk | Persian mushk, from another root.
!! muscle | Latin musculus, a little mouse, from another root.
! gnat = gnats | Plain English gnat, from another root.
!! malaria | Italian mala aria, bad air, from another root. Nobody knew yet who was carrying it.

# crucial
? The root is two beams, one laid over the other. Its relatives {sail the Caribbean with a buffet on every deck = cruise}, {march east under emblems sewn on their tunics = crusade}, and {hurt so much you can barely say so = excruciating}.
crux | Latin | cross
  ~crucial = crucially | English | of the cross | Latin crux. Francis Bacon wrote of the instantia crucis, the signpost at a crossroads: the one test that shows which road a theory must take.
  ~crux = cruxes | English | cross | Latin crux, a cross, then the knot of a problem. Old editors marked a hopelessly garbled line in a manuscript with a dagger, the crux, and it still marks the spot.
  cruciāre = crucio | Latin | to torture
    ~excruciating = excruciate, excruciatingly | English | tortured | Latin excruciare, to torture, from crux. Excruciating once meant pain like crucifixion; now it is mostly a stubbed toe or a very long wedding speech.
  crucifer | Latin | cross-bearer
    Cruciferae | Latin | cabbage family
      ~cruciferous = crucifer, crucifers | English | cross-bearing | Latin crucifer, cross-bearer. Cabbage, broccoli and mustard all have four petals in a cross, so botanists call the whole family cruciferous.
  cros | Old Irish | cross
    kross | Old Norse | cross
      ~cross = crosses, crossing, crossed | English | cross | Latin crux, carried by Irish monks as cros, then by the Vikings as kross, and only then to English: the long way around.
  cruciāta | Medieval Latin | marked with the cross
    ~crusade = crusades, crusader, crusaders | English | marked with a cross | Medieval Latin cruciata: the knights sewed a cloth cross onto their tunics. Today anyone fighting hard for a cause is on a crusade, armor optional.
  kruisen | Dutch | to cross
    ~cruise = cruises, cruising, cruiser | English | to cross back and forth | Dutch kruisen, to cross: a warship cruising zigzagged across the sea, hunting for prey. Cruise ships kept the zigzag and dropped the hunting.
  crucibulum | Medieval Latin | night lamp
    ~crucible = crucibles | English | melting pot | Medieval Latin crucibulum, a night lamp, perhaps the one burning before a cross; nobody is sure. Alchemists melted metals in one, and Arthur Miller’s play puts a whole town in one.
  ~cruciverbalist = cruciverbalists | English | crossword fan | Latin crux, cross, and verbum, word: a lover of crosswords. A modern coinage, for people who finish the Sunday puzzle in ink.
  cruz | Portuguese | cross
    cruzeiro | Portuguese | the Southern Cross | Portuguese cruzeiro, named for the Southern Cross, which is on Brazil’s flag. Brazil’s money went by the name, on and off, until 1994, when it became the real.
+ crux | English | crucifix, crucifixion, cruciform
!! crude | Latin crudus, raw, from another root.
!! crutch = crutches | Plain English, from another root, though it makes an X under the arm.
!! croissant | French for crescent, from another root.
!! cruel | Latin crudelis, from another root.
!! crisis | Greek krisis, a decision, from another root, though just as decisive.
! vital | Latin vita, life, from another root.

# bandana
? The root ties things together. Its relatives {open their petals in Amsterdam in April = tulip}, {wind around a Sikh’s head every morning = turban}, and {lend a spy his name from a bird book = bond}.
*bʰendʰ- | PIE | to bind
  बन्ध = bandha | Sanskrit | binding
    बाँधना = bandhna | Hindi | to tie
      ~bandana = bandanas, bandanna, bandannas | English | tie-dyed | Hindi bandhnu, tie-dyeing: the cloth is knotted tight before it goes into the dye, so the knots stay pale. Hence the scattered white dots on the classic red ones.
  band | Persian | band, tie
    دلبند = dulband | Persian | turban
      turbante | Italian | turban
        ~turban = turbans | English | wound band | Persian dulband, a band wound around the head, by way of Turkish and Italian. A Sikh turban can be five meters of cloth, tied fresh every morning.
      tulipe | French | tulip
        ~tulip = tulips | English | turban | Turkish tülbent, a turban: Europeans thought the flower looked like one. The Ottomans grew it in palace gardens long before the Dutch went mad for the bulbs.
  *bindaną | Proto-Germanic | to bind
    bindan | Old English | to bind
      bind = binds, binding, bound, binder | English | to tie | Old English bindan, to tie. A bookbinder ties the pages together, and a person in a bind is tied up in trouble with no room to wriggle.
      bendan | Old English | to string a bow
        bend = bends, bent, bending | English | to string a bow | Old English bendan, to tie the string onto a bow, which bends it. Bending began as binding.
    bundel | Middle Dutch | bundle
      ~bundle = bundles, bundled | English | things tied together | Middle Dutch bundel, things tied together. A bundle of nerves is wound up tight, and a bundle of joy arrives wrapped in a blanket.
    band | Old Norse | cord
      ~band = bands, banded | English | cord | Old Norse band, a cord that ties. A wedding band ties two people, and a rubber band does the same for pencils.
      ~bond = bonds | English | tie | A spelling of band: whatever binds. A savings bond binds the government to repay you, and James Bond was named after an American bird expert.
    binda | Frankish | strip
      ~bandage = bandages, bandaged | English | binding strip | French bandage, from bande, a strip of cloth. A bandage binds a wound, and from the 1920s a Band-Aid has bound the little ones.
    Bund | German | league | German Bund, a binding, a league. The Bundestag is the parliament of the federation, and the Bundesliga is the league that binds the football clubs together.
      ~Bundt = bundt, bundts | English | ring cake | German Bundkuchen, probably a cake for a gathering. The ring pan became an American hit after a Houston baker won a 1966 contest with her Tunnel of Fudge.
! scarf = scarves | from another root.
!! bandit = bandits | Italian bandito, banished, from another root.
!! husband | Old Norse husbondi, master of the house, from another root.
!! bangle = bangles | Hindi bangri, a glass bracelet, from another root.
! ribbon = ribbons | Old French riban, from another root.
! tie = ties | Plain English tie, from another root.

# pirate
? The root tries, and takes risks. Its relatives {run tests in a lab coat = experiment}, {know everything about one very narrow subject = expert}, and {set your heart pounding in the dark = fear}.
*per- | PIE | to try, to risk
  πεῖρα = peira | Ancient Greek | attempt
    πειρατής = peirates | Ancient Greek | attacker
      pirata | Latin | sea robber
        ~pirate = pirates, piracy, piratical | English | attacker | Greek peirates, one who makes an attempt, an attacker. Real pirates rarely buried treasure: they spent it, usually in port, usually within the week.
    ἐμπειρία = empeiria | Ancient Greek | experience
      ~empirical = empiric, empiricism, empiricist, empirically | English | from experience | Greek empeiria, experience, literally being in the attempt. Empirical knowledge comes from trying things, not from thinking hard in an armchair.
  perīculum | Latin | trial, danger
    ~peril = perils, perilous, imperil | English | trial | Latin periculum, a trial, a danger. The Perils of Pauline, a 1914 film serial, left its heroine dangling over a cliff every week until the next one.
  experīrī = experior | Latin | to try out
    ~experiment = experiments, experimental | English | trial | Latin experimentum, a trial. Before science claimed the word, an experiment was any trial by experience, including tasting a strange fruit.
    ~expert = experts, expertise | English | tried | Latin expertus, “one who has tried”. An expert, Niels Bohr is supposed to have said, is someone who has made every possible mistake in a very narrow field.
    ~experience = experiences, experienced | English | trying out | Latin experientia, a trial: what you know because you tried it. In Oscar Wilde’s play, experience is the name everyone gives to their mistakes.
  *fērą | Proto-Germanic | danger
    fǣr | Old English | danger
      fear = fears, fearful, fearless | English | danger | Old English fær meant a sudden attack, a danger, not the feeling. The word slid over from the ambush to the shiver it causes.
    Gefahr | German | danger | German Gefahr, danger. German power boxes carry the warning Lebensgefahr, danger to life, beside a lightning bolt.
! fare = fares, farewell, welfare, warfare, thoroughfare, airfare, wayfarer, seafarer | From a close cousin of the root, to cross over: a journey, not a risk. A near miss, but no points.
!! buccaneer = buccaneers | French boucanier, a man who smoked meat on a Caribbean grill, from another root.
!! corsair = corsairs | Latin cursus, a raid, from another root.
!! danger = dangerous | Latin dominium, the power of a lord, from another root.
! terror = terrify | Latin terrere, to frighten, from another root.
! fright = frighten | Plain English, from another root.
!! parrot = parrots | From another root, though it rides on the shoulder.

# trouble
? The root stirs and whirls. Its relatives {hang on hotel doorknobs = disturb}, {rattle the drinks cart at thirty thousand feet = turbulence}, and {spin in the wind on a hilltop = turbine}.
*twerH- | PIE | to stir, to whirl
  turba | Latin | commotion, crowd
    turbāre = turbo | Latin | to stir up
      turbulāre | Vulgar Latin | to stir up
        troubler | Old French | to muddy
          ~trouble = troubles, troubled, troubling | English | stirred up | Old French troubler, to muddy water by stirring it. Fishing in troubled waters was once plain advice: fish bite better when the water is cloudy.
      ~disturb = disturbs, disturbing, disturbance | English | to stir apart | Latin disturbare, to throw into disorder. A sign on the doorknob asks that the commotion stay on the other side of the door.
      ~perturb = perturbed, perturbation | English | to stir through | Latin perturbare. In 1846 astronomers found Neptune from the perturbations it caused in the orbit of Uranus, before anyone had seen it.
    turbidus | Latin | muddy
      ~turbid = turbidity | English | muddy | Latin turbidus, full of stirred-up mud. Water engineers measure turbidity to see how cloudy a river runs after the rain.
    turbulentus | Latin | restless
      ~turbulence = turbulent | English | commotion | Latin turbulentus, restless. Turbulence lights the seatbelt sign, and physicists still cannot fully tame it with their equations.
  turbo | Latin | whirlwind, spinning top
    turbine | French | turbine
      ~turbine = turbines | English | spinning top | Latin turbo, a whirlwind, a spinning top. The French engineer Claude Burdin named the machine in 1822, after the whirling water that drove it.
      ~turbo = turbos, turbocharger | English | spinning | Short for turbocharger: exhaust spins a small turbine that crams more air into the engine. Then it came to mean anything fast, from turbo mode to turbo boost.
  τύρβη = turbe | Ancient Greek | uproar | Greek turbe, the uproar of a crowd. Whether the Romans borrowed it from Greek, or both grew from one root, is still argued.
  *sturmaz | Proto-Germanic | storm
    storm = storms, stormy | English | whirl | Old English storm, perhaps from the same root of stirring and whirling. A storm in a teacup is turbulence of the very smallest kind.
!! turban = turbans | Persian dulband, from another root, though it goes around and around.
!! turmoil | Of unknown origin, despite the look.
!! tumult = tumultuous | Latin tumultus, from another root.
!! bother = bothered | Probably Irish, from another root.
! stir = stirred | Plain English stir, from another root.
! whirlwind | Old Norse hvirfilvindr, from another root.

# anemone
? The root breathes. Its relatives {side with every other juror = unanimous}, {nurse a long grudge = animosity}, and {come out of Tokyo studios with enormous eyes = anime}.
*h₂enh₁- | PIE | to breathe
  ἄνεμος = anemos | Ancient Greek | wind
    ἀνεμώνη = anemone | Ancient Greek | windflower
      ~anemone = anemones | English | daughter of the wind | Greek anemone, perhaps “daughter of the wind”, for petals that scatter in a breeze. The sea anemone took the name for its crown of tentacles, open like a flower.
    ~anemometer = anemometers | English | wind measure | Greek anemos, wind, and metron, measure: the spinning cups on a weather mast. One on an Australian island clocked a gust of 253 miles an hour in 1996.
  anima | Latin | breath, soul
    ~animal = animals | English | a breathing thing | Latin animal, a creature with breath. Plants are alive, but they don’t breathe in and out, so the Romans left them out of the word.
    ~animate = animated, animation, inanimate | English | to give breath | Latin animare, to breathe life into. Animation breathes life into drawings, twenty-four of them every second.
      ~anime | English | Japanese cartoons | Japanese anime, short for the English animation. The word came back across the Pacific in the 1980s meaning only the Japanese kind, eyes and all.
    alma | Spanish | soul | Spanish alma, the soul, worn smooth from Latin anima. Not to be mixed up with alma mater, whose alma is another Latin word: nourishing.
  animus | Latin | spirit, mind
    ~unanimous = unanimously, unanimity | English | of one spirit | Latin unanimus, “one spirit”. A unanimous jury breathes as one: twelve people and not a single holdout.
    ~magnanimous = magnanimity | English | great-spirited | Latin magnanimus, “great of spirit”: the winner who walks over and shakes the loser’s hand.
    ~animosity = animosities | English | high spirits | Latin animositas, boldness, high spirits. Over the centuries the spirit soured, and now animosity means only hostility.
    ~pusillanimous = pusillanimity | English | tiny-spirited | Latin pusillus, very small, and animus: a spirit the size of a pea. A grand word for a coward.
  अनिल = anila | Sanskrit | wind | Sanskrit anila, the wind, and one of the names of Vayu, the god of the wind and of breath.
! wind = winds | Plain English wind, from another root.
!! anemia = anemic | Greek an-, without, and haima, blood, from another root, though it looks like a twin.
!! alma mater | Latin almus, nourishing, from another root.
! spirit = spiritual | Latin spirare, to breathe, from another root: yet another breath.
! cartoon = cartoons | Italian cartone, heavy paper, from another root.
!! enemy = enemies | Latin inimicus, not a friend, from another root.

# fence
? The root strikes, to kill. Its relatives {guard a car’s wheel = fender}, {carried a medieval woman’s name into battle = gun}, and {slowly ruin your existence = bane}.
*gʷʰen- | PIE | to strike, to kill
  dēfendere = defendo | Latin | to strike away
    ~defend = defends, defended, defender, defenders | English | to strike away | Latin defendere, to ward off a blow. A soccer defender still does exactly that, as often with the head as with the feet.
    ~defense = defenses, defensive | English | a warding off | Latin defensa, a warding off. When a crowd chants de-fense, it is shouting a word that has been fending off attacks since Rome.
      ~fence = fences, fenced, fencing | English | defense | Middle English fens, short for defense. A fence wards off cattle and neighbors, and fencing is the art of warding off a blade.
    ~fender = fenders | English | defender | Short for defender: the iron guard in front of a fireplace, then the guard over a car’s wheel. A fender bender is a small collision between two of them.
  offendere = offendo | Latin | to strike against
    ~offend = offends, offended, offense, offensive | English | to strike against | Latin offendere, to strike against, to stumble on. To offend is to bump into someone’s feelings, and the offense is the side that does the striking.
  infestus | Latin | hostile
    ~infest = infested, infestation | English | attacked | Latin infestus, hostile, under attack. An infestation of ants is an army that has struck your kitchen.
  manifestus | Latin | caught in the act
    ~manifest = manifests, manifesto, manifestation | English | plain to see | Latin manifestus, caught red-handed, perhaps “struck by the hand”. A manifesto makes its aims plain to see, as Marx and Engels did in 1848.
  *gunþiz | Proto-Germanic | battle
    gunnr | Old Norse | war
      Gunnhildr | Old Norse | battle-war
        ~gun = guns | English | battle-war | Probably Gunnhildr, a Norse woman’s name made of two words for battle. A giant crossbow at Windsor was called Lady Gunilda in 1330, and the nickname stuck to the weapons that came after.
    *banô | Proto-Germanic | killer
      bana | Old English | killer
        bane = banes, baneful | English | killer | Old English bana, a killer. The bane of your existence is whatever slowly kills it, and wolfsbane was a poison put out for wolves.
! wall = walls | Latin vallum, from another root.
! hedge = hedges | Plain English hedge, from another root.
! gate = gates | Plain English gate, from another root.
!! foil = foils | Old French, from another root, though it fences too.
! sword = swords | Plain English sword, from another root.
!! pistol = pistols | Czech pistala, a pipe, from another root.

# gusto
? The root tastes, and picks what it likes best. Its relatives {wrinkle your nose at spoiled milk = disgust}, {simmer all Sunday as a meat sauce = ragout}, and {ride over Norse battlefields picking out the dead = valkyrie}.
*ǵews- | PIE | to taste, to choose
  gustus | Latin | taste
    gusto | Italian | taste
      ~gusto | English | relish | Italian gusto, taste. To eat with gusto is to eat as if you mean it, and Spanish says mucho gusto, much pleasure, when it meets you.
    goût | French | taste
      ragoûter | French | to wake the appetite
        ~ragout = ragouts, ragu, ragù | English | a revived taste | French ragoût, from ragoûter, to wake up the appetite. Italy made it ragù, the meat sauce that simmers all Sunday morning.
      desgoust | Old French | distaste
        ~disgust = disgusted, disgusting | English | distaste | Old French desgoust, distaste: the face you make at a bad taste. Darwin collected photographs of it for his book on the expressions of emotion.
    dēgustāre = degusto | Latin | to taste fully
      ~degustation | English | a tasting | Latin degustare, to taste thoroughly. A degustation menu is twelve small plates, each a single bite, at the price of three large ones.
  γεῦσις = geusis | Ancient Greek | taste
    ~ageusia | English | loss of taste | Greek a-, without, and geusis, taste. Doctors knew the word for centuries; most people learned it in 2020, when coffee suddenly tasted of nothing.
  *keusaną | Proto-Germanic | to choose
    cēosan | Old English | to choose
      choose = chooses, chose, chosen, choosing | English | to taste | Old English ceosan. To choose was first to try something and see if you liked it: a taste test.
    *kausjan | Frankish | to choose
      chois | Old French | choice
        ~choice = choices | English | a choosing | Old French chois, from a Frankish word for choosing. A Hobson’s choice is no choice: the Cambridge stable keeper offered the horse by the door or none.
    kjósa | Old Norse | to choose
      valkyrja | Old Norse | chooser of the slain
        ~Valkyrie = Valkyries, valkyrie, valkyries | English | chooser of the slain | Old Norse valkyrja, from valr, the slain, and kjosa, to choose. The Valkyries picked which dead warriors would feast in Valhalla, and Wagner gave them their ride.
  gus | Old Irish | choice
    ~Angus = Fergus | English | one choice | Old Irish Oengus, “one choice”, and Fergus, “man of choice”. Aberdeen Angus cattle are named for the old Scottish county, which was named for a king.
!! taste = tasty | Old French taster, to touch, from another root.
! flavor = flavors | Old French flaor, a smell, from another root.
!! gust = gusts | A gust of wind is Old Norse, from another root.
!! savor = savory | Latin sapere, to taste and to be wise, from another root.
! appetite | Latin appetere, to reach for, from another root.
! select = selection | Latin seligere, to pick out, from another root.

# fragile
? The root snaps things into pieces. Its relatives {come back between the verses of a song = refrain ~ chorus}, {grow in cracks in the rock = saxifrage}, {make a straw look bent in a glass of water = refract}, {show up on an X-ray after a fall = fracture}, and {turn a pizza into eighths = fraction}.
*bʰreg- | PIE | to break
  frangere = frango | Latin | to break
    fragilis | Latin | breakable
      ~fragile = fragility | English | breakable | Latin fragilis, breakable. Stamped on boxes in red, it asks the delivery driver to do what the Latin says: don’t break it.
      ~frail = frailty | English | breakable | Old French fraile, the same Latin word worn down in French mouths. Frail and fragile are twins, one raised by the people and one by the scholars.
    ~fraction = fractions | English | a breaking | Latin fractio, a breaking. A fraction is a number in pieces, and a fractious child breaks every rule in the house.
    ~fracture = fractures | English | a break | Latin fractura, a break. Doctors prefer it to broken, perhaps because it sounds less like you fell off a bike.
    ~fragment = fragments | English | a broken piece | Latin fragmentum. Most of Sappho’s poems survive only as fragments, sometimes a single word on a scrap of papyrus.
    ~infringe = infringement | English | to break into | Latin infringere, to break in. To infringe a copyright is to break into somebody else’s work.
    refringere | Latin | to break back
      refraindre | Old French | to break off
        ~refrain = refrains | English | a breaking back | Old French refrain, from refraindre: the chorus that breaks into the song again and again. Refrain as in hold back comes from another word, a bridle.
      ~refraction = refract, refracted | English | a breaking back | Latin refringere, to break back. Light bends as it passes into water, which is why a straw looks snapped in a glass.
    saxifraga | Latin | stone-breaker
      ~saxifrage = saxifrages | English | stone-breaker | Latin saxifraga, the stone-breaker. The little plant grows in cracks in the rock, and old herbalists believed it broke up kidney stones too.
    frāctūra | Latin | a break
      Fraktur | German | broken script | German Fraktur, the broken script: blackletter type whose strokes snap at sharp angles. German books were printed in it until 1941.
  *brekaną | Proto-Germanic | to break
    brecan | Old English | to break
      break = breaks, broke, broken, breaking | English | to break | Old English brecan. Breakfast breaks the night’s fast, and a breakthrough breaks a wall that no one could get past.
! brittle | Plain English, from another root.
! glass = glasses | Plain English glass, from another root.
! delicate | Latin delicatus, from another root.
!! fragrant = fragrance | Latin fragrare, to smell, from another root.
!! fraught | Middle Dutch vracht, a load, from another root.
!! crack = cracks | Plain English, an echo of the sound, from another root.

# obese
? The root chews and swallows. Its relatives {turn up as flowers on a wedding cake = edible}, {gnaw at you with worry in the night = fret}, and {let acid bite lines into a copper plate = etch}.
*h₁ed- | PIE | to eat
  edere = edo | Latin | to eat
    obēsus | Latin | eaten up, fat
      ~obese = obesity | English | well fed | Latin obesus, from obedere, to eat all over: one who has eaten well. Doctors use it for a body mass index of 30 or more.
    edibilis | Late Latin | eatable
      ~edible = inedible, edibles | English | eatable | Late Latin edibilis, eatable. Edible flowers turn up on wedding cakes, and an inedible fruitcake turns up every Christmas.
    comedere = comedo | Latin | to eat up
      ~comestible = comestibles | English | eatable | Latin comedere, to eat up. Comestibles is a grand word for groceries, seen mostly on old shop signs.
      comedo | Latin | glutton
        ~comedo = comedones | English | glutton | Latin comedo, a glutton. Old doctors believed blackheads were tiny worms eating the skin, so they named them after gluttons.
      comer | Spanish | to eat | Spanish comer, to eat, from Latin comedere. Spain kept the long Latin verb and let the short one go.
    esca | Latin | food
      ~escarole | English | salad green | Latin esca, food, by way of Italian scarola. Escarole is a bitter leafy chicory, and in Italian wedding soup it floats among tiny meatballs.
  *etaną | Proto-Germanic | to eat
    etan | Old English | to eat
      eat = eats, ate, eaten, eating | English | to eat | Old English etan. Latin edere is the same old word, so eat and edible grew from one mouth.
    fretan | Old English | to devour
      fret = frets, fretting, fretful | English | to devour | Old English fretan, to eat up: worry gnaws at you. A moth that frets a coat eats holes in it.
    *atjaną | Proto-Germanic | to make eat
      ätzen | German | to etch
        ~etch = etched, etching, etchings | English | to make eat | Dutch etsen, from German ätzen, “to make eat”: acid eats lines into a metal plate. Rembrandt etched hundreds of them.
! fat = fatty | Plain English fat, from another root.
!! glutton = gluttony | Latin gluttire, to swallow, from another root.
! food | Plain English food, from another root.
!! devour = devours | Latin vorare, to swallow, from another root.
! weight | Plain English weight, from another root.
!! obscene | Latin obscenus, ill-omened, from another root, despite the look.

# loose
? The root undoes knots and lets things go. Its relatives {break a problem into its parts = analyze}, {speed up a reaction without being used up = catalyst}, and {vanish like sugar stirred into tea = dissolve}.
*lewH- | PIE | to loosen
  *lausaz | Proto-Germanic | loose
    lauss | Old Norse | free
      ~loose = looser, loosen, loosely, loosened | English | free | Old Norse lauss, free, untied. A loose cannon was a real one, broken free on a rolling deck and crushing sailors.
  *leusaną | Proto-Germanic | to lose
    losian | Old English | to perish
      lose = loses, lost, losing, loss | English | to perish | Old English losian, to perish, to go astray. Loose and lose differ by one o and a great many spelling tests.
    forlēosan | Old English | to lose utterly
      forlorn | English | utterly lost | Old English forloren, utterly lost. A forlorn hope is the Dutch verloren hoop, the lost troop sent first through a breach in the wall.
  λύω = luo | Ancient Greek | to loosen
    ~analysis = analyze, analyzed, analyses, analytic, analytical | English | a loosening up | Greek analusis, a loosening, breaking something into its parts. Psychoanalysis loosens a knotted mind, an hour at a time.
    ~paralysis = paralyze, paralyzed | English | a loosening beside | Greek paralusis, a loosening at the side: the limbs go slack. The Greeks used it for a stroke that left one side limp.
    palesie | Old French | palsy
      ~palsy = palsies | English | paralysis | Old French palesie: paralysis worn smooth by centuries of speech. Cerebral palsy keeps the older form alive.
    ~catalyst = catalysts, catalysis | English | a loosener | Greek katalusis, a dissolving. A catalyst loosens a chemical reaction and comes out unchanged, like a matchmaker at a wedding.
  solvere = solvo | Latin | to untie
    ~solve = solves, solved, solution, solutions | English | to untie | Latin solvere, to loosen, to untie: a solved problem is a knot undone. Alexander solved the Gordian knot with his sword, which is cheating.
    ~dissolve = dissolves, dissolved | English | to loosen apart | Latin dissolvere. Sugar dissolves in tea and a parliament dissolves before an election, both loosening into nothing.
    ~absolute = absolutely | English | untied | Latin absolutus, set loose from any condition. An absolute monarch answers to no one, and absolutely means no strings attached.
    ~solvent = solvents, insolvent | English | loosening | Latin solvens, loosening. A solvent dissolves things, and a solvent company can loosen its purse and pay its bills.
! slack | Plain English, from another root.
! free = freedom | Plain English free, from another root.
!! release | Latin relaxare, from another root.
!! lax = relax | Latin laxus, from another root, though just as loose.
!! louse = lice | Plain English louse, from another root, though only one letter away.
!! lust | Plain English lust, from another root.

# molasses
? The root is what bees make. Its relatives {spread on British toast at breakfast = marmalade ~ jam, Marmite}, {grow as gray fuzz on a shower curtain = mildew ~ mold}, and {pour from a voice like honey = mellifluous}.
*mélit | PIE | honey
  mel | Latin | honey
    mellāceum | Late Latin | honey-like
      melaço | Portuguese | molasses
        ~molasses | English | honey-like | Portuguese melaço, from Late Latin mellaceum, “honey-like”. In 1919 a tank of it burst in Boston and the sticky wave killed 21 people.
    ~mellifluous | English | flowing with honey | Latin mellifluus, “honey-flowing”: a voice so smooth it seems to pour from a jar.
    ~caramel = caramels | English | burnt sugar | Portuguese caramelo, perhaps from calamellus, a little reed of sugar cane, sweetened along the way by Latin mel. Nobody is quite sure.
    miel | Spanish | honey | Spanish miel, honey, and luna de miel, the honeymoon, for the sweet first month after a wedding.
  μέλι = meli | Ancient Greek | honey
    μέλισσα = melissa | Ancient Greek | honeybee
      ~Melissa | English | honeybee | Greek melissa, a honeybee. Melissa is also the botanical name of lemon balm, a herb that bees adore.
    μελίμηλον = melimelon | Ancient Greek | honey apple
      marmelo | Portuguese | quince
        ~marmalade = marmalades | English | quince paste | Greek melimelon, “honey apple”, became Portuguese marmelo, quince, and marmelada, quince paste. In Britain oranges took over the jar.
  *miliþ | Proto-Germanic | honey
    meledēaw | Old English | honeydew
      mildew = mildews, mildewed | English | honeydew | Old English meledeaw, “honeydew”, the sticky film aphids leave on leaves, where mold grows. The sweet name ended up on the gray fuzz in your shower.
  milit | Hittite | honey | Hittite milit, honey, pressed into clay tablets in Anatolia more than 3,000 years ago, and almost the same word as the Greek.
! honey | Plain English honey, from another root.
!! syrup = syrups | Arabic sharab, a drink, from another root.
!! treacle | Greek theriake, an antidote for snakebite, from another root.
!! mellow | Old English melu, meal, from another root, though just as smooth.
!! melody = melodies | Greek melos, a song, from another root.
! mead | Plain English mead, from another root, though it is made of honey.

# glacier
? The root freezes. Its relatives {wobble on a plate at children’s parties = jelly ~ Jell-O}, {are scooped in Rome in a dozen flavors = gelato}, {send a shiver down your back on a winter night = chill}, {make gummy bears chewy = gelatin}, and {thicken old gravy = congeal}.
*gel- | PIE | cold, to freeze
  glaciēs | Latin | ice
    glace | French | ice
      ~glacier = glaciers, glacial | English | ice field | French glacier, from glace, ice. Glaciers and ice sheets hold about two thirds of the world’s fresh water.
      ~glacé = glace | English | glazed | French glacé, iced or glazed with sugar. Marrons glacés, candied chestnuts, take three days to make and three seconds to eat.
  gelāre = gelo | Latin | to freeze
    gelée | French | frost
      ~jelly = jellies, jellyfish | English | frozen | Old French gelee, frost, then anything that sets like it. A jellyfish has no bones and no brain, and is about 95 percent water.
    gelato | Italian | frozen
      ~gelato = gelati | English | frozen | Italian gelato, frozen. It is churned slower than ice cream, so less air gets in, and served warmer, so it tastes stronger.
    gelatina | Italian | jelly
      ~gelatin = gelatine, gelatinous, gel, gels | English | jelly | Italian gelatina, what makes a jelly set. It is boiled out of bones and skin, which is why vegetarians pass on the gummy bears.
    congelāre = congelo | Latin | to freeze together
      ~congeal = congealed, congealing | English | to freeze together | Latin congelare. Gravy congeals on a cold plate, and blood congeals into a scab.
  *kaldaz | Proto-Germanic | cold
    ceald | Old English | cold
      cold = colder, coldest, coldly | English | cold | Old English ceald. A cold war is fought with spies and threats instead of armies, a phrase that caught on in 1947.
  *kōluz | Proto-Germanic | cool
    cool = cooler, cooled, coolly | English | cool | Old English col, a little cold. Jazz musicians of the 1940s made it mean calm and stylish, and it has stayed cool ever since.
  ciele | Old English | chill
    chill = chills, chilly, chilled | English | coldness | Old English ciele, coldness. A chill down the spine is cold you feel without a thermometer, and chill out came from American slang of the 1970s.
! ice = icy | Plain English ice, from another root.
! frost = freeze, frozen | Plain English frost, from another root.
!! glaze = glazed | Plain English glaze, from glass: another root.
!! iceberg = icebergs | Dutch ijsberg, ice mountain, from another root.
! jam = jams | Plain English jam, from another root.
! shiver = shivers | Plain English shiver, from another root.

# scribble
? The root scratches marks with a sharp point. Its relatives {sit cross-legged in an Egyptian office with a reed pen = scribe}, {are written by a doctor whose handwriting no pharmacist can read = prescription}, and {give a prisoner a quick last confession = shrift}.
*skreybʰ- | PIE | to scratch, to cut
  scrībere = scribo | Latin | to write
    ~scribe = scribes | English | writer | Latin scriba, a writer. Egyptian schoolboys copied out a text that told them why: a scribe never has to carry the hoe.
    scrībillāre = scribillo | Medieval Latin | to scribble
      ~scribble = scribbles, scribbled, scribbler | English | to write a little | Medieval Latin scribillare, to write a little, and badly. A scribbler is an author with more ink than talent.
    ~script = scripts, scripture, scriptures | English | a writing | Latin scriptum, something written. A film script and Holy Scripture are the same word, one with more car chases.
    ~describe = describes, description | English | to write down | Latin describere, to copy out, to draw. To describe a circle with a compass is still to draw one.
    ~manuscript = manuscripts | English | written by hand | Latin manu scriptus, written by hand. Monks copied them by candlelight and scribbled complaints in the margins: my hand is cold, the ink is thin.
    ~prescribe = prescription, prescriptions | English | to write first | Latin praescribere, to write first, to order in writing. A prescription is still a written order, legible or not.
    ~postscript = postscripts | English | written after | Latin postscriptum, written after. The P.S. is where the most important line of a letter often hides.
    *skrībaną | Proto-Germanic | to write
      scrīfan | Old English | to prescribe penance
        shrive = shriven, shrift | English | to confess | Old English scrifan, to prescribe a penance, from Latin scribere. Short shrift was the hurried confession allowed a prisoner before the hanging.
        Shrove = Shrovetide, Shrove Tuesday | English | confessed | Old English scrifan: Shrove Tuesday was the day to confess before Lent, and to use up the eggs and butter. Hence Pancake Day.
      schreiben | German | to write | German schreiben, to write, an early borrowing of Latin scribere. A German desk is a Schreibtisch, a writing table.
+ scrībere | English | inscribe, inscription, subscribe, subscription, transcribe, transcript, ascribe, conscript, nondescript, circumscribe, proscribe, scripted
! write = writes, writing, writer | Plain English write, from another root, though it too meant to scratch.
!! doodle = doodles | Probably Low German dudeltopf, a simpleton: another root.
!! pen = pens | Latin penna, a feather, from another root.
!! pencil = pencils | Latin penicillus, a little brush, from another root.
! letter = letters | Latin littera, from another root.
!! scroll = scrolls | Old French escroe, a strip, from another root.

# cascade
? The root falls. Its relatives {drop their leaves every autumn = deciduous}, {lie under a sheet in an anatomy lab = cadaver ~ corpse}, and {stand where the sun goes down = occident}.
*ḱh₂d- | PIE | to fall
  cadere = cado | Latin | to fall
    casicāre | Vulgar Latin | to fall
      cascata | Italian | waterfall
        ~cascade = cascades, cascading | English | a fall | Italian cascata, a waterfall, from cascare, to fall. A cascade of errors falls the same way, each one knocking down the next.
    cheoir | Old French | to fall
      chute | French | a fall
        ~chute = chutes, parachute, parachutes | English | a fall | French chute, a fall: of water, then a slide for coal, laundry or logs. A parachute is a guard against the fall.
      cheance | Old French | the fall of the dice
        ~chance = chances | English | the way things fall | Old French cheance, the way things fall, the dice first of all. A chance meeting falls out with nobody planning it.
    cadentia | Medieval Latin | a falling
      ~cadence = cadences | English | a falling | Medieval Latin cadentia, a falling: the drop of the voice at the end of a sentence, then the closing chords of a piece of music.
    occidere = occido | Latin | to fall down, to set
      ~Occident = occidental | English | the setting sun | Latin occidens, “falling”: the west, where the sun goes down. The Orient is where it rises, from oriri, to rise.
      ~occasion = occasions, occasional, occasionally | English | a falling toward | Latin occasio, a falling toward: a chance that drops into your lap. Special occasions fall on the calendar the same way.
    accidere = accido | Latin | to fall upon
      ~accident = accidents, accidental, accidentally | English | a falling upon | Latin accidere, to fall upon, to happen. An accident is whatever falls on you without asking first.
    cadāver | Latin | corpse
      ~cadaver = cadavers | English | the fallen | Latin cadaver, a corpse, probably “the one who has fallen”. Medical students learn anatomy on donated cadavers, and often give them names.
    dēcidere = decido | Latin | to fall off
      ~deciduous | English | falling off | Latin deciduus, falling off. Deciduous trees drop their leaves every autumn, and baby teeth, also deciduous, fall out the same way.
    dēcadere | Vulgar Latin | to fall away
      ~decay = decays, decayed, decaying | English | to fall away | Anglo-French decair, to fall away. Tooth decay, decaying empires and radioactive decay are all slow ways of falling apart.
    cāsus | Latin | a fall, an event
      ~case = cases | English | a fall, an event | Latin casus, a fall: the way things fall out. In grammar a noun’s case is the way it falls in the sentence.
      ~casualty = casualties, casual | English | an accident | Latin casualis, by chance. A casualty was first any accident, then its victim, and casual meant happening by chance long before it meant jeans.
+ cadere | English | decadent, decadence, incident, incidence, coincide, coincidence
! fall = falls, fell, fallen | Plain English fall, from another root.
! waterfall = waterfalls | Plain English, from other roots.
!! cataract | Greek katarraktes, a downrush, from another root.
!! suitcase = briefcase | Latin capsa, a box, from another root.
!! cadet = cadets | Gascon capdet, a little head, from another root.
! tumble = tumbles | Plain English tumble, from another root.
! case = cases | a box | Plain English case, a box or holder, from Latin capsa: another word, spelled the same.

# rhythm
? The root flows. Its relatives {ache in the knees of the old = rheumatism ~ arthritis}, {run downhill through a meadow = stream ~ brook, creek}, and {swallow ships off the coast of Norway = maelstrom ~ whirlpool}.
*srew- | PIE | to flow
  ῥέω = rheo | Ancient Greek | to flow
    ῥυθμός = rhuthmos | Ancient Greek | measured flow
      ~rhythm = rhythms, rhythmic, rhythmical | English | measured flow | Greek rhuthmos, a measured flow, like waves on a beach. It is one of the longest English words with no vowel but y.
    ῥεῦμα = rheuma | Ancient Greek | a flow
      ~rheumatism = rheumatic, rheum, rheumy | English | a flowing | Greek rheuma, a flow: doctors once blamed aching joints on a watery humor that ran into them. Rheumy eyes still run.
    κατάρρους = katarrhous | Ancient Greek | a flowing down
      ~catarrh | English | a flowing down | Greek katarrhous, a downflow: the mucus that runs from your nose into your throat with a cold.
    διάρροια = diarrhoia | Ancient Greek | a flowing through
      ~diarrhea = diarrhoea | English | a flowing through | Greek diarrhoia, a flowing through. Travelers in Mexico blame it on the revenge of Montezuma.
    αἱμορροΐς = haimorrhois | Ancient Greek | blood-flowing
      ~hemorrhoid = hemorrhoids | English | blood-flowing | Greek haimorrhois, “blood-flowing”. Napoleon is supposed to have suffered from them at Waterloo, which, some say, cost him the battle.
    ~logorrhea | English | a flood of words | Greek logos, word, and rhoia, flow: talking without end. A diagnosis for the dinner guest who will not stop.
  *straumaz | Proto-Germanic | stream
    strēam | Old English | stream
      stream = streams, streaming | English | flow | Old English stream. A stream of water, a stream of consciousness, and now a stream of a movie: the same flow, made of data.
    stroom | Dutch | stream
      maalstroom | Dutch | grinding stream
        ~maelstrom = maelstroms | English | grinding stream | Dutch maelstroom, from malen, to grind, and stroom, stream: a whirlpool off Norway. Poe and Jules Verne both sent ships into it.
  स्रवति = sravati | Sanskrit | it flows | Sanskrit sravati, it flows, from the same root. Sanskrit kept the S that Greek lost, which is why rhythm begins with an R.
+ ῥέω | English | rheostat, rheology
!! rhyme = rhymes | Probably Old French rime, a row, from another root; the h was added in the 1600s to look Greek.
! beat = beats | Plain English beat, from another root.
!! river = rivers | Latin ripa, a riverbank, from another root.
! flow = flows | Plain English flow, from another root.
!! tempo | Italian, from Latin tempus, time: another root.
! drum = drums | Dutch trom, an echo of the sound, from another root.

# lava
? The root washes. Its relatives {were long stone benches where Romans sat side by side = latrine}, {carried Noah’s ark = deluge}, and {hang on the line to dry on Monday = laundry}.
*lewh₃- | PIE | to wash
  lavāre = lavo | Latin | to wash
    lava | Italian | torrent
      ~lava = lavas | English | torrent | Neapolitan lava, a torrent of rain washing down the streets, probably from lavare, then the molten rock running down Vesuvius. Some lava flows outrun a person on a bicycle.
    lavātōrium | Medieval Latin | washing place
      ~lavatory = lavatories | English | washing place | Medieval Latin lavatorium, a basin for washing in a monastery, then the polite word for the room with the toilet.
    lavātrīna | Latin | bath
      ~latrine = latrines | English | washing place | Latin latrina, short for lavatrina, a place to wash. Roman public latrines had long stone benches with holes, and no partitions at all.
    lavandāria | Medieval Latin | things to be washed
      ~laundry = launder, laundered, launderette | English | things to be washed | Medieval Latin lavandaria. To launder money is to wash it clean of its past, a phrase from the Watergate years.
    lavandula | Medieval Latin | lavender
      ~lavender | English | perhaps for washing | Medieval Latin lavandula, perhaps from lavare, since Romans may have scented their baths with it. Nobody is quite sure, but laundry has smelled of it ever since.
    lōtiō = lotio | Latin | a washing
      ~lotion = lotions | English | a washing | Latin lotio, a washing. A lotion was first a medicinal wash for the skin, long before it moved into a pump bottle.
  dīluere = diluo | Latin | to wash away
    ~dilute = diluted, dilution | English | washed away | Latin diluere, to wash apart. A diluted drink has had its strength washed out of it.
    dīluvium | Latin | flood
      ~deluge = deluges | English | flood | Latin diluvium, a washing away: Noah’s flood. After me, the deluge, Louis XV is supposed to have said, and the Revolution proved him right.
  ablūtiō = ablutio | Late Latin | a washing off
    ~ablution = ablutions | English | a washing off | Late Latin ablutio, a washing away. Muslims perform ablutions before prayer, and British soldiers still call their washrooms the ablutions.
  *laugō | Proto-Germanic | bath, lye
    lēag | Old English | lye
      lye | English | washing water | Old English leag, water for washing, dripped through wood ash. Pioneers boiled it with fat in the backyard to make soap.
  *lauþrą | Proto-Germanic | washing soap
    lēaþor | Old English | washing soda
      lather = lathers, lathered | English | washing soap | Old English leathor, washing soda. To work yourself into a lather is to foam like a sweating horse.
+ lavāre | English | lavish, lavabo
!! magma | Greek magma, a kneaded paste, from another root.
! wash = washing, washed | Plain English wash, from another root.
! water | Plain English water, from another root.
!! volcano = volcanoes | Latin Vulcanus, the god of fire, from another root.
!! toilet = toilets | French toilette, a little cloth, from another root.
! soap = soaps | Plain English soap, from another root.

# ponder
? The root hangs things on a scale to weigh them. Its relatives {are said to be for thoughts in Hamlet = pansy}, {keep you on the edge of your seat in a Hitchcock film = suspense}, and {hang off your gut doing, doctors once thought, nothing at all = appendix}.
*(s)pend- | PIE | to hang, to stretch
  pendere = pendo | Latin | to hang, to weigh
    pondus | Latin | weight
      ponderāre = pondero | Latin | to weigh
        ~ponder = ponders, pondered, pondering, ponderous | English | to weigh | Latin ponderare, to weigh. To ponder is to weigh a thought, and a ponderous speech is one whose thoughts turned out to be very heavy indeed.
        ~preponderance | English | outweighing | Latin praeponderare, to weigh more, to tip the scales. The preponderance of the evidence is the standard in a civil trial: one side only has to outweigh the other.
      pondō | Latin | by weight
        ~pound = pounds | English | a weight | Old English pund, from Latin pondo, by weight. The £ sign is a fancy L, for libra, the Roman pound, and lb is the same libra.
    pēnsāre = penso | Latin | to weigh, to think over
      penser | French | to think
        ~pensive = pensively | English | thoughtful | French pensif, from penser, to think, which was first to weigh. Rodin’s Thinker sits pensive, chin on hand, and was first meant to be Dante.
        pensée | French | a thought
          ~pansy = pansies | English | a thought | French pensée, a thought: the flower’s face seems lost in thought. “There’s pansies, that’s for thoughts,” says Ophelia, handing out flowers in her madness.
    pēnsum | Latin | an amount weighed out
      ~poise = poised | English | balance | Old French pois, weight. Poise is the art of carrying your weight well: a ballerina has it, and so does a waiter with six plates.
      ~peso = pesos | English | weight | Spanish peso, a weight of silver. The Spanish peso, the famous piece of eight, circled the world, and the dollar sign may come from its pillars and ribbon.
    expendere = expendo | Latin | to weigh out
      ~spend = spends, spent, spending, expense, expenses | English | to pay out | Latin expendere, to weigh out money. Before coins were counted, silver was weighed on scales, so to spend was to weigh it out.
    pendulus | Latin | hanging
      ~pendulum = pendulums, pendulous | English | a hanging thing | Latin pendulus, hanging. Galileo is said to have timed a swinging lamp in Pisa cathedral against his pulse, and noticed every swing took the same time.
    suspendere = suspendo | Latin | to hang up
      ~suspense = suspend, suspended, suspension, suspenseful | English | a hanging | Latin suspendere, to hang up. Hitchcock explained suspense as a bomb under the table that the audience knows about and the characters don’t.
    appendere = appendo | Latin | to hang on
      ~appendix = appendices, appendixes, appendage | English | something hung on | Latin appendix, an addition. The one in your gut was long called useless, but it may store good bacteria to restock the gut after an illness.
      appendicium | Late Latin | an annex
        apentis | Old French | a lean-to
          ~penthouse = penthouses | English | a lean-to | Old French apentis, a lean-to, from Latin appendicium. It was a shed stuck to the side of a building long before it moved up to the top floor.
! think = thought, thinking | Plain English think, from another root.
! weigh = weight, weighing | Plain English weigh, from another root.
! wonder = wondering | Plain English wonder, from another root.
!! muse = mused, musing | French muser, to stand with your nose in the air, from another root.
!! pond = ponds | Plain English pond, from another root, despite the sound.
!! pander = panders | From Pandarus, a go-between in Troy: another root.
! pound = pounds | to strike | Plain English pound, to beat hard, from Old English punian: another word, spelled the same.

# amateur
? The root loves. Its relatives {are not your friends at all = enemy}, {climb in by the balcony after dark = paramour}, and {gave their name to the quiet island in Jaws = amity}.
amāre = amo | Latin | to love
  amātor | Latin | lover
    amateur | French | lover
      ~amateur = amateurs, amateurish | English | lover | French amateur, a lover: someone who does it for love, not money. Jim Thorpe lost his 1912 Olympic medals for having once been paid to play minor-league baseball.
  amor | Latin | love
    ~amorous = amour, enamored | English | full of love | Latin amor. In Rome Cupid was called Amor: his gold-tipped arrows made you enamored, and his lead-tipped ones made you run.
    par amour | Old French | by love
      ~paramour = paramours | English | by way of love | Old French par amour, for love’s sake. First a sweetheart, then a secret lover, the kind who climbs in by the balcony after dark.
  amanda | Latin | she who must be loved
    ~Amanda | English | she who must be loved | Latin amanda, “she who must be loved”. The name was invented by English playwrights in the late 1600s, and caught on.
  amīcus | Latin | friend
    inimīcus | Latin | unfriend
      ~enemy = enemies, inimical | English | not a friend | Latin inimicus, not a friend. An enemy is, letter for letter, an unfriend, a word Facebook brought back to life in 2009.
    ~amicable = amicably, amiable | English | friendly | Latin amicabilis. An amicable divorce is one where both sides keep the friends, if not the house.
    ~amity | English | friendship | Old French amitie, friendship. Amity Island, where the shark in Jaws comes to feed, is named for exactly the peace it fails to keep.
    ~amigo = amigos | English | friend | Spanish amigo, friend, from Latin amicus. Westerns taught the whole world the word, usually right before somebody drew a gun.
! love = loving, lover | Plain English love, from another root.
! friend = friends | Plain English friend, from another root.
!! romance = romantic | Latin Romanicus, Roman, from another root.
!! amen | Hebrew, “truly”, from another root.
!! amethyst | Greek amethystos, not drunk, from another root.
!! fan = fans | Probably short for fanatic, from Latin fanum, a temple: another root.

# cosmetic
? The root sets things in order and announces it. Its relatives {circle the Earth for the Soviet Union = cosmonaut ~ Sputnik}, {call no single city home = cosmopolitan}, and {send Joseph and Mary to Bethlehem to be counted = census}.
*ḱens- | PIE | to proclaim, to set in order
  κόσμος = kosmos | Ancient Greek | order, ornament
    κοσμητικός = kosmetikos | Ancient Greek | skilled at arranging
      ~cosmetic = cosmetics | English | putting in order | Greek kosmetikos, skilled at arranging. A cosmetic change puts the surface in order and leaves everything underneath exactly as it was.
    ~cosmos = cosmic | English | order, the universe | Greek kosmos, order, probably from the root of Latin censere, to set in order. Pythagoras is said to have been the first to call the universe a kosmos.
    ~cosmopolitan = cosmopolitans | English | citizen of the world | Asked where he came from, Diogenes the Cynic said he was a kosmopolites, a citizen of the world. The cocktail came along about 2,300 years later.
    ~cosmonaut = cosmonauts | English | sailor of the cosmos | Russian kosmonavt. Yuri Gagarin, the first, circled the Earth once in 108 minutes in April 1961, and landed by parachute in a farmer’s field.
    ~microcosm = microcosms | English | a small world | Greek mikros kosmos, a small world: the old idea that each human body mirrors the whole universe in miniature.
  cēnsēre = censeo | Latin | to assess, to judge
    ~census = censuses | English | an assessment | Latin census, a count of citizens and their property. In Luke, a Roman census is why Joseph and Mary travel to Bethlehem.
    ~censor = censors, censorship | English | assessor | In Rome the censor counted the citizens and judged their morals, and could strike a senator off the roll for bad behavior.
    ~censure = censured, censures | English | the censor’s judgment | Latin censura, the censor’s office and his verdict. When a parliament censures a minister, it is a scolding with an official seal on it.
  शंसति = shamsati | Sanskrit | he praises | Sanskrit shamsati, he recites, he praises. The hymns recited in Vedic ritual are called shastra, from the same root.
! makeup | Plain English, from other roots.
!! comet = comets | Greek kometes, long-haired, from another root.
!! universe = universal | Latin universus, turned into one, from another root.
!! galaxy = galaxies | Greek galaxias, the milky one, from another root.
! beauty = beautiful | Latin bellus, from another root.
! lipstick = lipsticks | Plain English, from other roots.

# ostracize
? The root is bone. Its relatives {were eaten raw by a very bold first diner = oyster}, {thin the bones of astronauts in space = osteoporosis}, and {dive feet-first into lakes after fish = osprey}.
*h₃est- | PIE | bone
  ὄστρακον = ostrakon | Ancient Greek | potsherd, shell
    ὀστρακίζω = ostrakizo | Ancient Greek | to banish by potsherd
      ~ostracize = ostracized, ostracism | English | to vote out by potsherd | Archaeologists found 190 potsherds with the name Themistocles, written by just 14 hands: someone had them ready for voters to drop in.
  ὄστρεον = ostreon | Ancient Greek | oyster
    ostrea | Latin | oyster
      ~oyster = oysters | English | the bony-shelled one | Greek ostreon, named for its bony shell. “He was a bold man that first ate an oyster,” said Jonathan Swift.
  ὀστέον = osteon | Ancient Greek | bone
    ~osteoporosis | English | bone full of holes | Greek osteon, bone, and poros, a passage. Astronauts lose bone this way too, about one percent a month in space.
    ~osteopath = osteopaths, osteopathy | English | bone healer | Andrew Taylor Still founded osteopathy in Missouri in 1874, convinced that most illness came from misplaced bones.
  os | Latin | bone
    ~ossify = ossified, ossification | English | to turn to bone | Latin os, bone. Babies are born with about 300 bones, which ossify and fuse into 206.
    ~ossuary = ossuaries | English | bone box | Latin ossuarium, a place for bones. The Capuchin crypt in Rome is decorated with the bones of some 3,700 friars, arranged in patterns.
    ossifraga | Latin | bone-breaker
      ~osprey = ospreys | English | bone-breaker | Probably Latin ossifraga, bone-breaker, first the vulture that drops bones to crack them. The osprey, which eats only fish, got the name by mistake.
  अस्थि = asthi | Sanskrit | bone | Sanskrit asthi, bone. In Hindu rites, the bones gathered after cremation are carried to a river, often the Ganges, and given to the water.
! exile = exiled | Latin exilium, from another root.
! banish = banished | Plain English, from another root.
! bone = bones | Plain English bone, from another root.
!! ostrich | Latin avis struthio, from another root, though it sounds close.
!! pearl = pearls | Latin perna, from another root.
!! skeleton | Greek skeletos, dried up, from another root.

# tennis
? The root stretches. It’s {in a shelter held up by ropes = tent}, {in a cramp that locks the jaw = tetanus}, and {in the long side of a triangle = hypotenuse}.
*ten- | PIE | to stretch
  tenēre = teneo | Latin | to hold
    tenir | Old French | to hold
      tenez | Old French | take it!
        ~tennis | English | take it! | Probably French tenez, “take it!”, which the server called out before hitting the ball. The French later borrowed it back from English, as if they had never seen it before.
      ~tenant = tenants, tenancy | English | holding | French for “holding”. The landlord owns the place, and the tenant only holds it.
      ~lieutenant = lieutenants | English | holding the place | French lieu tenant, “holding the place”: the officer who stands in when the captain is away. Why the British say “leftenant” is still an open question.
      entretenir | Old French | to keep together
        ~entertain = entertainer, entertaining, entertainment | English | to keep together | Old French entretenir, to keep up. A good host kept the guests going with food and a bed. The jokes and the music came later.
    continēns = continere | Latin | holding together
      ~continent = continents, continental | English | holding together | Latin terra continens, land that holds together with no sea in between. The continent that’s about bladders is the same word: holding it in.
  tendere = tendo | Latin | to stretch
    tente | Old French | stretched cloth
      ~tent = tents | English | stretched cloth | Cloth and tension, nothing more, as you find out when one rope comes loose at three in the morning.
    praetendere | Latin | to stretch in front
      ~pretend = pretender, pretending | English | to hold out in front | Latin praetendere, to hold out in front of you, like a curtain. A pretender to the throne held out a claim, true or not.
  *þunnuz | Proto-Germanic | stretched out
    þynne | Old English | stretched out
      thin = thinner, thinning | English | stretched out | What dough becomes when you pull it. English kept the root with a th, and Latin with a t, in tenuis, which gave us tenuous.
  τόνος = tonos | Ancient Greek | a stretching, a pitch
    ~tone = tones | English | a stretched string | Greek tonos, a stretching: tighten the string and the note goes up. The gym has the older meaning. Muscle tone is about tension, not music.
  τέτανος = tetanos | Ancient Greek | stretched stiff
    ~tetanus | English | stretched stiff | Greek tetanos, stretched rigid. The doctors around Hippocrates already described the locked jaw. The culprit is a bacterium in the soil, not the rust on the nail.
  ὑποτείνουσα = hypoteinousa | Ancient Greek | stretching under
    ~hypotenuse | English | stretching under | Greek for “stretching under” the right angle, like a string pulled tight between the two other sides.
  तन्त्र = tantra | Sanskrit | a loom
    ~tantra = tantric | English | a loom | Sanskrit tantra was a loom with its stretched threads, then a framework, then a teaching, then the books that hold it.
  تار = tar | Persian | string
    سه تار = setar | Persian | three strings
      ~sitar = sitars | English | three strings | Persian setar, “three strings”. India took the name and went on adding strings: a sitar today has about twenty.
!! ten | The number is from another root, and it isn’t the score either.
! racket = racquet, net, serve, ball, court, match, umpire, volley | It’s all on the court, but not in the family.
! dance = dancer, dancing | Perhaps from a word for stretching out in a line. Too unsure for points.
!! tongue | It does stretch, but it’s from another root.
! elastic = stretch, rubber | That’s the meaning of the root, from other words.

# team
? The root pulls. It {leads an army and a city full of gondolas = doge}, {brings water over a valley on arches = aqueduct}, and {knots something around your neck = tie}.
*dewk- | PIE | to pull, to lead
  *teuhaną | Proto-Germanic | to pull
    *taumaz | Proto-Germanic | a pulling, a brood
      tēam | Old English | a brood, a yoke of oxen
        team = teams, teammate | English | animals pulling together | Old English team was a brood of young, and then the animals harnessed to one plow. There was an ox in it long before anyone noticed there’s no I.
        teem = teeming | English | to bring forth young | To bring forth a brood. A pond teeming with tadpoles is the oldest meaning, still in use.
    *tugōną | Proto-Germanic | to pull
      tow = towing, towed | English | to pull
      tug = tugs, tugboat | English | to pull hard | A small boat with one job. In a tug of war between two teams, the root pulls on both ends of the rope.
    tēag | Old English | rope
      tie = ties, tied, necktie | English | rope | Old English teag, a rope, something to pull tight. The one for the office began as a soldier’s scarf.
    togen | Old English | brought up
      wanton | English | badly brought up | Middle English wan-towen: wan, “lacking”, and towen, “brought up”. A wanton child had no manners. The rest of its reputation came later.
  dux = ducem | Latin | leader
    duc | Old French | leader
      ~duke = dukes, dukedom, duchess, duchy | English | leader | Latin dux was a general, the one who walks in front. Mussolini dug up the same word for himself: il Duce.
    doge | Italian | leader
      ~doge | English | leader | The Venetian form of duke. Venice chose its doge in ten rounds of lots and votes, so that nobody could fix the result.
  dūcere = duco | Latin | to lead
    ēducāre = educo | Latin | to bring up
      ~educate = education, educator | English | to bring up | Latin educare, to bring up a child or a plant, close kin of educere, to lead out. Teachers like the second meaning better.
    aquaeductus | Latin | a leading of water
      ~aqueduct = aqueducts | English | leading water | Latin for “leading water”. The arches get all the photographs, but most of a Roman aqueduct ran underground.
    condūcere | Latin | to lead together
      ~conductor = conduct, conductors | English | leading together | Latin conducere, to lead together. In front of an orchestra, on a train or in a copper wire, it brings everything along.
    prōdūcere | Latin | to lead forward
      ~produce = producer, product, production | English | to bring forward | Latin producere, to bring forward. The farmer brings forward carrots, and the producer brings forward money.
    abdūcere | Latin | to lead away
      ~abduct = abduction, abductor | English | to lead away | Latin abducere, to lead away. Your hips have abductors too: the muscles that take one leg away from the other.
! lead = leader, pull | That’s the meaning of the root, from other words.
!! train = trainer, training | Latin trahere, to drag. The same idea, from another root.
! group = crew, squad, player, players, coach, captain, club | They’re on the bench, but not in the family.
!! steam | One letter more, and nothing else in common.
! duck | It only swims past.

# torch
? The root twists. It’s {in a flat corn bread = tortilla ~ taco, nacho}, {in a pasta folded around a finger = tortellini}, {in a flower that wrinkles your nose = nasturtium}, and {in the worst room of a castle = torture}.
*terkʷ- | PIE | to twist
  torquēre = torqueo | Latin | to twist
    torche | Old French | a bundle of twisted straw
      ~torch = torches | English | twisted straw | Old French torche, a bundle of twisted straw, probably from Latin torquere, to twist. Dip it in wax and light it. In Britain it now runs on batteries.
    tortūra | Late Latin | a twisting
      ~torture = tortured, torturer | English | a twisting | Late Latin tortura, a twisting. The rack did it to arms and legs, and the courts hoped it would straighten out the truth.
    tormentum | Latin | a machine of twisted rope
      ~torment = tormentor, tormented | English | a machine of twisted rope | Latin tormentum was a catapult, driven by twisted ropes. The same word served for the rack.
    torta | Late Latin | a round loaf
      ~tortilla = tortillas | Spanish | little cake
        ~tortilla = tortillas | English | little cake | Spanish for “little cake”, from Late Latin torta, a round loaf, perhaps a twisted one. Mexico had the bread long before the name. In Spain, a tortilla is an omelet.
      tortello | Italian | stuffed pasta
        ~tortellini | English | little stuffed pastas | Italian torta made small, and then made small again. In Bologna they say the shape was copied from the navel of Venus, seen through a keyhole.
      tarte | Old French | flat pie
        ~tart = tarts, tartlet | English | flat pie | Old French tarte, perhaps a changed form of torta. Alice’s Knave of Hearts was tried for stealing some.
    ~torque | English | twisting force | The force that turns a shaft, named from the Latin verb in the 1880s. An older torque is the twisted gold ring that Celts wore around the neck.
    nasturtium | Latin | nose-twister
      ~nasturtium = nasturtiums | English | nose-twister | The Romans explained it as nasus tortus, “twisted nose”. It was their name for sharp-tasting cress, and the orange garden flower took it over.
    extorquēre | Latin | to twist out
      ~extort = extortion | English | to twist out | Latin extorquere, to twist something out of a person’s hand.
    retorquēre | Latin | to twist back
      ~retort = retorts | English | to twist back | Latin retorquere, to twist back: you catch the insult and send it home. The chemist’s retort is a flask with its neck bent backwards.
  *þwerhaz | Proto-Germanic | crosswise
    þvert | Old Norse | across
      ~thwart = thwarted, athwart | English | across | Old Norse þvert, across. To thwart a plan is to lie across its path. The bench across a rowboat is a thwart too.
! tart | sour, sharp | Old English teart, sharp, probably from a root about tearing: another word.
! tortoise = turtle | Perhaps named for its crooked feet, perhaps a beast of the underworld. Too unsure for points.
!! turn | The same movement, but it’s from a lathe.
!! twist = twisted | That’s the meaning of the root, in a word that comes from “two”.
! fire = flame, light, lamp, candle, burn, flashlight, lantern | They all give light, but none on this tree.
!! scorch = porch | It burns and it rhymes. No relation is known.

# ransom
? The root takes. Look for {the cubes of cheese a supermarket gives away = sample}, {a good year in Bordeaux = vintage}, and {someone who’s always exactly on time = prompt}.
*h₁em- | PIE | to take
  emere = emo | Latin | to take, to buy
    redimere = redimo | Latin | to buy back
      redēmptiō | Latin | a buying back
        raençon | Old French | a buying back
          ~ransom = ransoms, ransomed | English | a buying back | Latin redemptio, worn down in French mouths. In 1193 England paid a mountain of silver to get Richard the Lionheart back.
        ~redemption | English | a buying back | The same Latin word as ransom, kept whole by the Church. One buys back a king, and the other a soul.
      ~redeem = redeemer, redeemed, redeemable | English | to buy back | Latin redimere, to buy back. You can do it to a soul, a pawned watch, or a coupon for shampoo.
    eximere | Latin | to take out
      exemplum | Latin | something taken out
        ~example = examples | English | something taken out | Latin exemplum, one piece taken out to stand for the rest.
        essample | Old French | something taken out
          ~sample = samples, sampler, sampling | English | something taken out | Example with its head cut off. The cheese, the blood test and the drum loop are each a bit taken out of something bigger.
      ~exempt = exemption | English | taken out | Latin exemptus, taken out: your name has been lifted off the list.
    praemium | Latin | what you take first
      ~premium = premiums | English | what you take first | Latin praemium, from prae, before, and emere: the share of the booty you took before the others. An insurance premium goes the other way.
    prōmptus | Latin | taken out, ready
      ~prompt = promptly, prompter | English | taken out, ready | Latin promptus, taken out and ready at hand. The prompter in a theater has your next line ready.
    vīndēmia | Latin | grape-picking
      ~vintage = vintages | English | grape-picking | Latin vindemia: vinum, wine, and demere, to take off. First it was the picking, then the wine of that year, then any old lamp.
    sūmere = sumo | Latin | to take up
      sūmptus | Latin | expense
        ~sumptuous = sumptuary | English | expensive | Latin sumptus, expense. Rome made laws against dinners that were too sumptuous, and had to keep making them.
      cōnsūmere | Latin | to take up entirely
        ~consume = consumer, consumption | English | to take up entirely | Latin consumere, to use up. Tuberculosis was called consumption because it seemed to eat people away.
!! random | Old French randon, a rush. Only the ending sounds alike.
!! handsome | First it meant “easy to handle”.
! simple | One letter away from a relative, but it’s from a root that means “one”.
! money = hostage, kidnap, kidnapper, captive, prisoner, pirate, reward | They’re in the same film, but not in the family.
! buy = take, steal, grab | That’s the meaning of the root, from other words.

# armadillo
? The root fits things together. It’s {in a choir that sings in tune = harmony}, {in stiff knees = arthritis}, {in sums on a blackboard = arithmetic}, and {in the ring that wakes you up = alarm}.
*h₂er- | PIE | to fit together
  arma | Latin | gear, weapons
    armado | Spanish | in armor
      ~armadillo = armadillos | English | little one in armor | Spanish for “little one in armor”. The Aztecs called it a turtle-rabbit. One common kind nearly always has four babies, all identical.
    armāta | Latin | armed
      armada | Spanish | armed fleet
        ~armada = armadas | English | armed fleet | Spanish for “armed”. The one of 1588 was beaten by the English and finished off by the weather.
      armée | French | armed force
        ~army = armies | English | armed force | French armée, “armed”. It’s the same Latin word as armada: one stayed on land, and the other went to sea.
    all’arme = all arme | Italian | to arms!
      ~alarm = alarms, alarming, alarmed | English | to arms! | Italian all’arme!, “to arms!”: the shout of a sentry who has seen the enemy. Now your phone does it every morning.
  *armaz | Proto-Germanic | what’s joined on
    earm | Old English | upper limb
      arm = arms, armpit, armchair | English | what’s joined on | The part that’s fitted to your shoulder. The arms you fight with are Latin, and got their name from the same root.
  ars = artem | Latin | skill
    ~art = artist, artisan, arts, artful | English | skill | Latin ars, the skill of putting things together. For a long time a good shoemaker had as much of it as a painter.
    iners | Latin | without skill
      ~inert = inertia | English | without skill | Latin iners, without skill, and so idle. The inert gases do nothing at all.
  articulus | Latin | little joint
    ~article = articles, articulate | English | little joint | Latin articulus, a little joint. A contract, a newspaper and a sentence all have them.
  ἁρμονία = harmonia | Ancient Greek | a joint
    ~harmony = harmonious, harmonica, harmonic | English | a joint | Greek harmonia joined planks before it joined notes. Odysseus holds his raft together with it.
  ἄρθρον = arthron | Ancient Greek | joint
    ~arthritis = arthritic | English | joint trouble | Greek arthron, a joint, and -itis, which doctors use for inflammation.
    ~arthropod = arthropods | English | jointed foot | Greek for “jointed foot”: insects, spiders, crabs. Most known kinds of animal are in this club.
  ἀριθμός = arithmos | Ancient Greek | number
    ~arithmetic = arithmetical | English | the art of number | Greek arithmos, number: things put together in order and counted.
    ~logarithm = logarithms, logarithmic | English | ratio number | John Napier built it from Greek logos and arithmos in 1614. It turned multiplying into adding, and astronomers were grateful for centuries.
! turtle = tortoise, shell, anteater, sloth, pangolin, animal, Texas | A neighbor or a lookalike, but not a relative.
!! algorithm | Named after al-Khwarizmi, a scholar in Baghdad. Only the spelling was bent to match the Greek.
!! aroma | Greek for a spice. Where the Greeks got it, nobody knows.
!! arrow = arch, archer, archery, arc | These are from a root for a bow.
!! dill | Only the letters.
! fit = join, joint, fitting | That’s the meaning of the root, from other words.

# peasant
? The root drives a stake into the ground. It’s {in a fence = palisade}, {in a truce = peace}, {in a snake’s mouth = fang}, {in a book = page}, and {in what a ministry of information plants = propaganda}.
*peh₂ǵ- = pag | PIE | to fasten, to drive in
  pāgus | Latin | a staked-out district
    païs | Old French | country
      ~peasant = peasants, peasantry | English | from the country | Old French païsant, someone from the païs, the country. Behind it is Latin pagus, a district, first marked out with stakes in the ground.
    pāgānus | Latin | villager
      ~pagan = pagans, paganism | English | villager | Latin paganus, villager. Perhaps the old gods held out longest in the villages. Or it was army slang for a civilian, someone not in the army of Christ.
  pāgina | Latin | a column of writing
    ~page = pages, pagination | English | a column of writing | Latin pagina, a column of writing, laid out like vines tied to a trellis.
  prōpāgāre | Latin | to plant shoots
    ~propaganda = propagandist | English | to be spread | In 1622 the Pope set up an office de propaganda fide, for spreading the faith. The Latin verb is a gardener’s: to multiply plants by pegging down shoots.
  pālus | Latin | stake
    ~pole = poles, beanpole | English | stake
    ~pale | English | stake | A stake, then a fence of stakes, then the land inside. The Pale was the part of Ireland under English rule. Outside it you were beyond the pale.
    ~impale = impaled | English | to put on a stake | Medieval Latin impalare, to put on a stake. Vlad of Wallachia did it to thousands, and Bram Stoker took his other name, Dracula.
    ~palisade = palisades | English | fence of stakes | A fence of stakes. The cliffs across the Hudson from New York are the Palisades, because they look like one.
  pāx = pacem, pacis | Latin | a binding agreement
    ~peace = peaceful, peacefully | English | a binding agreement | Latin pax was the agreement that fastened two enemies to their word. Quiet was only what came of it.
    pācāre | Latin | to calm
      ~pay = payment, paid, payer | English | to calm | Latin pacare, to calm. In French it came to mean calming the man you owed money to.
  impingere | Latin | to drive into
    ~impact = impacts, impacted | English | driven into | Latin impactus, driven in. Dentists had impacted teeth long before anything had an impact on society.
  *fangōną | Proto-Germanic | to seize
    fang = fangs, fanged | English | what seizes | It was once the thing caught, the booty. In the 1500s it moved to the teeth that do the catching.
+ pāx | English | appease, pacify, Pacific, pacifist
+ impingere | English | impinge
+ prōpāgāre | English | propagate, propagation
! page | a boy servant | Perhaps from Greek pais, child: another word.
! pole | the end of an axis | Greek polos, a pivot, as at the North Pole: another word.
! pale | light in color | Latin pallidus, pale: another word.
!! pheasant | Greek phasianos: the bird from the river Phasis, in today’s Georgia.
!! pleasant = please, pleasure | Latin placere, to please, from another root.
! farmer = farm, field, village, villager, serf, plow, rural, harvest | They work the same land, but their roots are elsewhere.
!! peanut = peacock | Peas and peafowl, and no relation to each other either.

# coy
? The root rests. It {sings the dead to sleep = requiem}, {lets a prisoner walk out of court = acquit}, and {fills the time until something happens = while}.
*kʷyeh₁- | PIE | to rest
  quiēs = quietem | Latin | rest
    requiēs | Latin | rest
      ~requiem = requiems | English | rest | The first word of the Latin Mass for the dead: requiem aeternam, “eternal rest”. Mozart died before he could finish his.
    quiētus | Latin | at rest
      coi | Old French | calm, still
        ~coy = coyly, coyness | English | calm, still | Old French coi, calm and still. First you were coy because you were shy. Later it was enough to look it.
      ~quiet = quietly, quieten, quietude, disquiet | English | at rest | The same Latin word as coy. One came through the streets of France, and the other through books.
      ~quietus | English | at rest | Quietus est, “he is at rest”, was written on an account that had been paid. Hamlet thinks of settling his with a dagger.
      quite | Old French | free, clear
        ~quit = quits, quitter, quitting | English | free, clear | At rest from your creditors, free of debt. Then free of anything, such as a job.
        ~quite | English | free, clear | The same word as quit: free and clear, so completely. In Britain it has sunk to “fairly”, so take care with “quite good”.
        ~acquit = acquittal, acquitted | English | to set free | Old French aquiter, to settle a debt. A court that acquits you says you owe nothing.
        ~requite = unrequited | English | to pay back | To pay back, so that you’re even. Unrequited love is a debt that nobody is paying.
    acquiēscere | Latin | to settle down to rest
      ~acquiesce = acquiescence | English | to settle down to rest | Latin acquiescere, to settle down to rest: saying yes by not getting up.
    tranquillus | Latin | calm
      ~tranquil = tranquility, tranquilizer | English | calm | Perhaps trans- and quies: beyond quiet. The first people on the Moon landed in the Sea of Tranquility, which is dry.
  *hwīlō | Proto-Germanic | a rest, a time
    hwīl | Old English | a space of time
      while = awhile, whilst, meanwhile | English | a rest, a time | It was a noun first: a pause, a stretch of time. You still have it in “once in a while”, and when you while away the afternoon.
!! decoy | Probably Dutch de kooi, “the cage”, for catching ducks.
!! koi | Japanese for carp.
! shy = bashful, timid, flirt, flirty, demure, cute | That’s how it looks from outside, but it’s from other roots.
! toy = boy, joy | They only rhyme.
! silent = silence, calm, rest, sleep, pause | That’s close to the meaning of the root, from other words.

# duty
? The root takes and holds. {A monk wears it, and a smoker can’t break it = habit}. {It also comes in a box with a bow = gift}.
*gʰeh₁bʰ- | PIE | to take, to hold
  habēre = habeo | Latin | to have, to hold
    dēbēre = debeo | Latin | to owe
      deu | Old French | owed
        ~due = dues, overdue | English | owed
          duty = duties, dutiful | English | what is owed | What is due. Latin debere, to owe, is de- plus habere: to have something that belongs to someone else, such as your country, or the customs office.
      dette | Old French | what is owed
        ~debt = debts, debtor, indebted, debit | English | what is owed | Nobody ever pronounced the b. Scholars put it in to honor Latin debitum, and every schoolchild has been paying for it since.
      devoir | French | to owe
        ~endeavor = endeavour, endeavors | English | to make it your task | French mettre en devoir, to make something your task. The space shuttle was spelled with a British u, after Captain Cook’s ship.
    habilis | Latin | easy to hold
      ~able = ability, unable, enable, disable, rehabilitate | English | easy to hold | Latin habilis, easy to hold, handy. It went from the tool to the person using it.
    male habitus | Latin | badly kept
      ~malady = maladies | English | badly kept | Late Latin male habitus, “badly kept”, in poor condition. That’s how you say you’re not feeling well when you’re Roman.
    habitus | Latin | condition, dress
      ~habit = habits, habitual | English | how you hold yourself | Latin habitus, how you hold yourself. First it was the clothes, as a nun’s still are, and then whatever you can’t stop doing.
    habitat | Latin | it lives
      ~habitat = habitats, inhabit, habitable, cohabit | English | it lives | Latin for “it lives”. Old books of plants and animals began that way: habitat in Europa, “it lives in Europe”.
    exhibēre | Latin | to hold out
      ~exhibit = exhibits, exhibition | English | to hold out | Latin exhibere, to hold out for people to see.
    prohibēre | Latin | to hold off
      ~prohibit = prohibition, prohibited | English | to hold off | Latin prohibere, to hold off. America tried it with alcohol for thirteen years, and got Al Capone.
  *gebaną | Proto-Germanic | to give
    give = given, giving, forgive | English | to give | Not everyone agrees that it belongs here. If it does, one root did both the taking and the giving: the same hand, going the other way.
    *giftiz | Proto-Germanic | something given
      gift = gifts, gifted | English | something given | In German, Gift means poison. It started as a polite way of saying “a dose”: something you were given.
!! have = has, had, having | The most famous trap in the field. It means the same as Latin habere, but it’s from another root.
!! duet = duo, dual, duel | These are from two, or were thought to be.
! task = job, chore, obligation, responsibility, honor, work, soldier | That’s what it means, but they’re from other roots.
!! dude | Nobody is sure where it’s from. Perhaps it’s Yankee Doodle, cut short.
! tax = customs, tariff | It’s the same counter at the airport, but another root.

# mustang
? The root stirs things together. It’s {in a brawl = melee}, {in a string of old hit songs = medley}, {in a potato = mash}, {in a nose stuck into other people’s business = meddle}, and {in a drawer of batteries, string, and old keys = miscellaneous}.
*meyḱ- | PIE | to mix
  miscēre = misceo | Latin | to mix
    mixta | Latin | mixed
      mesta | Spanish | herders’ guild
        mestengo | Spanish | a stray
          ~mustang = mustangs | English | a stray | Spanish mestengo, a stray, probably from the mesta, the guild of herders whose animals got mixed together. The wild ones descend from horses that got away.
    ~mix = mixture, mixer, mixed, remix | English | to mix
    mixtīcius | Late Latin | of mixed descent
      mestizo | Spanish | of mixed descent
        ~mestizo = mestizos, mestiza | English | of mixed descent | Spanish for a person of European and Native American descent.
      métis | French | of mixed descent
        ~Métis | English | of mixed descent | The French twin of mestizo. In Canada, the Métis are a people with their own language, Michif, which takes its nouns from French and its verbs from Cree.
    *misculāre | Vulgar Latin | to mix up
      mesler | Old French | to mix up
        ~meddle = meddler, meddling, meddlesome | English | to mix in | Old French mesler, to mix. You mix yourself into what isn’t your business.
        ~medley = medleys | English | a mixture | In the Middle Ages it was a fight. Swimmers now do it in four strokes, and wedding bands in twelve minutes.
      mêlée | French | mixed up
        ~melee = mêlée | English | mixed up | French mêlée, “mixed up”: a fight so tangled that nobody knows who’s hitting whom. In France it’s also a rugby scrum.
      pêle-mêle | French | all mixed up
        ~pell-mell = pellmell | English | all mixed up | French pêle-mêle, all mixed up. The first half is there mostly for the rhyme.
    prōmiscuus | Latin | mixed, open to all
      ~promiscuous = promiscuity | English | mixed, open to all | Latin promiscuus, mixed together. In the 1800s, a promiscuous audience was one where men and women sat in the same room.
    miscellus | Latin | mixed
      ~miscellaneous = miscellany, misc | English | mixed | The drawer in your kitchen, in Latin.
  *maiskaz | Proto-Germanic | a mixture
    māsc = masc | Old English | malt mixed with water
      mash = mashed, mashup, masher | English | malt mixed with water | A brewer’s word: crushed malt stirred into hot water. Potatoes had to wait until they reached Europe.
!! mingle = mingling, commingle | It means the same, but it’s from a root about kneading.
! horse = pony, stallion, mare, colt, bronco, gallop, saddle, cowboy, wild | They run in the same herd, but the roots are elsewhere.
! car = Ford, engine | It was named after the horse, or after a fighter plane. Either way, no points.
!! mustard | From must, the young wine that the seeds were ground up in.
!! mustache | Greek mystax, the upper lip.
!! mess = messy | Latin missus, sent: a dish sent to the table.

# district
? The root rubs and draws tight. It’s {in a bolt of lightning = strike}, {in a narrow sea between two shores = strait ~ channel}, and {in your shoulders before an exam = stress}.
*streyg- | PIE | to rub, to draw tight
  stringere = stringo | Latin | to draw tight
    distringere = distringo | Latin | to hold in a grip
      districtus | Medieval Latin | under a lord’s grip
        ~district = districts | English | under a lord’s grip | Medieval Latin districtus, the land where a lord could squeeze people by law. License plates in the District of Columbia still complain about taxes.
      destrece | Old French | tightness
        ~distress = distressed, distressing | English | a tight grip | Old French destrece, a tight place. A damsel could be in it, and now a pair of jeans can.
          stress = stressed, stressful | English | a tight grip | Mostly distress with its head cut off. Engineers used it for the load on a beam, and in the 1930s doctors began using it for people.
    strictus | Latin | drawn tight
      ~strict = strictly, stricter | English | drawn tight | Latin strictus, drawn tight, like a belt with no more holes.
      estreit | Old French | narrow
        ~strait = straits, straitjacket, straitlaced | English | narrow | Old French estreit, narrow. A strait is a narrow sea, and a straitjacket a narrow jacket. That’s why there’s no gh in it.
    estreindre | Old French | to squeeze
      ~strain = strained, strainer | English | to squeeze | Old French estreindre, to squeeze. It’s what you do to a muscle, and to spaghetti.
    restringere | Latin | to draw back tight
      ~restrain = restraint, restrained | English | to draw back tight | Latin restringere, to draw back tight, as with a dog on a leash.
    cōnstringere | Latin | to draw together
      ~constrict = constrictor, constricted | English | to draw together | Latin constringere, to draw together. The boa took it as a last name.
    astringere | Latin | to draw together
      ~astringent | English | drawing together | Latin astringere, to draw together. It’s what strong tea does to your tongue and aftershave to your skin.
  *strīkaną | Proto-Germanic | to stroke
    strīcan | Old English | to stroke
      strike = strikes, struck, striking, striker | English | to stroke | It began as a soft touch. Sailors struck their sails, that is, took them down. In 1768 they did it to stop work, and the word stuck.
    *straikaz | Proto-Germanic | a rub
      stroke = strokes | English | a rub | You do it to a cat and in a pool. The illness was “the stroke of God’s hand”.
    strica | Old English | a line
      streak = streaks, streaky | English | a line | Old English strica, a line drawn in one rub. Only in the 1970s did people start running one naked across football fields.
+ restringere | English | restrict, restriction
+ cōnstringere | English | constrain, constraint
! prestige | First it was a conjurer’s trick. Perhaps the audience was blindfolded, perhaps dazzled. Too unsure for points.
!! string = strings, strong, strength | Latin stringere has fooled many people. These are Germanic, from a root of their own.
! straight = stretch | They look right, but they’re from another root.
!! street | Latin strata, a paved road.
! area = region, zone, neighborhood, county, city, state, quarter, borough | That’s where you are on the map, not on the tree.

# toast
? The root is dry. It’s {in a small dog that digs = terrier}, {in a sea with countries all around it = Mediterranean}, {in a soup bowl = tureen}, and {in what salty chips give you = thirst}.
*ters- | PIE | dry
  torrēre = torreo | Latin | to dry, to burn
    tostāre | Late Latin | to roast
      toster | Old French | to roast
        ~toast = toasts, toaster, toasted | English | to roast | Late Latin tostare, to roast. People used to drop spiced toast into their wine. In the 1600s, they said that a lady’s name flavored it better: hence the speech.
    torrēns | Latin | burning, rushing
      ~torrent = torrents, torrential | English | burning, rushing | Latin torrens, burning, then boiling, then a rushing stream. A root that means “dry” ended up as a flood.
    torridus | Latin | burned dry
      ~torrid | English | burned dry | Latin torridus, burned dry. Good for a desert and for a love affair.
  terra | Latin | dry land
    terrier | French | of the earth
      ~terrier = terriers | English | of the earth | French chien terrier, “earth dog”. It was bred to go down the hole after the fox.
    terrine | French | earthen dish
      ~tureen = tureens, terrine | English | earthen dish | French terrine, an earthen dish. English changed the spelling and forgot the earth. The pâté called terrine is named after what it’s baked in.
    terrasse | Old French | heap of earth
      ~terrace = terraces, terraced | English | heap of earth | Old French terrasse, a bank of earth. Rice grows on one, and tourists drink coffee on another.
    mediterrāneus | Latin | in the middle of land
      ~Mediterranean | English | in the middle of land | Latin for “in the middle of land”. The Romans simply called it mare nostrum, “our sea”.
    terra cotta | Italian | baked earth
      ~terracotta = terra-cotta | English | baked earth | Italian for “baked earth”. A Chinese emperor took about 8,000 soldiers made of it into his tomb.
    enterrer | Old French | to put in the earth
      ~inter = interred, interment, disinter | English | to put in the earth | Old French enterrer, to put in the earth. Mark Antony says the good that men do is “oft interred with their bones”.
    ~extraterrestrial = extraterrestrials, terrestrial | English | from outside the earth | Latin extra, outside, and terra. Spielberg cut it to two letters.
  *þurstuz | Proto-Germanic | dryness
    þurst | Old English | dryness
      thirst = thirsty | English | dryness | Dryness of the throat. The only one here that English has always had, and didn’t get from Latin.
!! terror = terrify, terrible, terrific | Latin terrere, to make someone tremble, from another root.
! bread = butter, jam, crumb, breakfast, brown, slice, crust | It’s on the same plate, but not on the tree.
!! roast = coast, boast, most | They rhyme, that’s all.
! drink = cheers, glass, wine, champagne, speech | A good occasion, but another root.
! desert = dry, arid, drought | That’s the meaning of the root, from other words.

# talent
? The root carries a load. {A giant holds up the heavens with it = Atlas}, {a government brings in laws with it = legislate}, and {you do it with a noisy neighbor = tolerate}.
*telh₂- | PIE | to carry, to bear
  τάλαντον = talanton | Ancient Greek | scales, a weight
    talentum | Latin | a weight of silver
      ~talent = talents, talented | English | a weight of silver | A weight of silver, about 26 kilos. In a parable of Jesus, a servant buries his instead of putting it to use. That’s how money became ability.
  Ἄτλας = Atlas | Ancient Greek | the bearer
    ~atlas = atlases | English | the bearer | Greek for “the bearer”, probably: the giant who held up the sky. Mercator put a King Atlas on his book of maps in 1595.
    Ἀτλαντικός = Atlantikos | Ancient Greek | of Atlas
      ~Atlantic = transatlantic | English | of Atlas | Greek for “of Atlas”. He stood at the western edge of the world, and this was the sea behind him.
    Ἀτλαντίς = Atlantis | Ancient Greek | island of Atlas
      ~Atlantis | English | island of Atlas | “The island of Atlas”. Plato is our only source for it, and he may have made it up to prove a point.
  Τάνταλος = Tantalos | Ancient Greek | a king in Hades
    ~tantalize = tantalizing, Tantalus | English | to treat like Tantalus | King Tantalus stood in water that sank when he bent to drink, under fruit that swung away. His name perhaps means “the one who bears”.
  tolerāre | Latin | to bear
    ~tolerate = tolerant, tolerance, intolerant, tolerable | English | to bear | Latin tolerare, to bear. It’s not the same as liking.
  tollere = tollo | Latin | to lift
    extollere | Latin | to lift up
      ~extol = extolled | English | to lift up | Latin extollere, to lift up high, in this case with words.
  lātus = latum | Latin | carried
    relātus | Latin | carried back
      ~relate = relative, relation, related | English | carried back | Latin relatus, carried back. You relate what happened, and so do your relatives.
    ēlātus | Latin | carried up
      ~elated = elate, elation | English | carried up | Latin elatus, carried up high. On cloud nine, in other words.
    trānslātus | Latin | carried across
      ~translate = translation, translator | English | carried across | Latin translatus, carried across. The bones of a saint could be translated too, from one church to another.
    lēgis lātor | Latin | bringer of a law
      ~legislator = legislate, legislation, legislature | English | bringer of a law | Latin legis lator, one who brings in a law. A bill has to be carried before it can pass.
    superlātus | Latin | carried beyond
      ~superlative = superlatives | English | carried beyond | Latin superlatus, carried beyond. The most, the best, the greatest.
! skill = ability, gift, gifted, genius, artist, star | That’s what it means now, but they’re from other roots.
!! lateral = latitude | Latin has two more words that look like the one for “carried”: a side, and broad.
! late = later, plate | English and Greek, and only the letters match.
!! retaliate | Latin talis, such: like for like.
!! tall = tale, talk | They begin well, but they’re from other roots.
! sky = giant, map, ocean | You’re close to someone who’s on the tree.

# sky
? The root covers. It’s {on your legs = hose}, {around your fingernails = cuticle}, and {on top of your soup = scum}. It {guards prisoners = custody} and {carries a knight’s gear = squire}.
*(s)kewH- | PIE | to cover, to hide
  *skiwją | Proto-Germanic | cloud cover
    ský | Old Norse | cloud
      ~sky = skies | English | cloud | Old Norse for a cloud. The English looked up, saw mostly that, and gave the name to all the rest.
  *skūmaz | Proto-Germanic | foam
    ~scum = scummy | English | foam | What covers the pot when you boil a chicken. It has been used for people since the 1500s.
    escumer | Old French | to take off the foam
      ~skim = skimmed, skimming | English | to take off the foam | To take off what covers the top. You do it with milk, and with the terms and conditions.
  *hūdiz | Proto-Germanic | skin
    hȳd | Old English | skin
      hide = hides, hidden, hiding | English | skin | An animal’s hide is its cover. To hide is to go under cover. They’re two old words from one root.
  *hūsą | Proto-Germanic | shelter
    hūs | Old English | shelter
      house = houses, housing | English | shelter | Probably “the cover”: a roof before it’s anything else.
    huusken | Middle Dutch | little house
      ~husk = husks, husky | English | little house | Probably Dutch huusken, “little house”. That’s where the corn lives.
  *hudjǭ | Proto-Germanic | cover
    hutte | French | cottage
      ~hut = huts | English | cottage | Probably soldiers brought it home. French had it from German, and English from French.
  *husǭ | Proto-Germanic | leg cover
    hosa | Old English | leg cover
      hose = hosiery, pantyhose | English | leg cover | Men’s tights, under the doublet. The garden kind is the same thing without a leg in it.
  scūtum | Latin | shield
    escuier | Old French | shield-bearer
      ~squire = squires, esquire | English | shield-bearer | Late Latin scutarius, shield-bearer. The young man carried the knight’s shield. Lawyers in America still put Esq. after their names.
    escuchon | Old French | coat of arms
      ~escutcheon | English | shield | A coat of arms is painted on a shield. If you disgrace the family, you leave a blot on it. The metal plate around a keyhole has the same name.
  cutis | Latin | skin
    cutīcula | Latin | little skin
      ~cuticle = cuticles | English | little skin | Latin cuticula, “little skin”.
    ~subcutaneous | English | under the skin | Latin for “under the skin”, where many injections go.
  custōs = custodis | Latin | guard
    ~custody = custodian, custodial | English | guarding | Latin custos, a guard, probably “the one who covers”. A museum, a school and a divorced parent can all have it.
!! skin | From Old Norse, and from a root about peeling and cutting.
!! obscure | Latin obscurus, dark. It used to be counted in this family, but newer dictionaries give it a root of its own.
!! ski | From Old Norse too, but it’s a piece of split wood.
! cloud = heaven, star, sun, moon, blue, air, bird, rain, horizon | You’re looking up. Try looking for things that cover.
! cover = roof, lid, blanket | That’s the meaning of the root, from other words.
!! skull = scalp | On top of you, but not in this family.

# modern
? The root measures. It’s {in a doctor’s bag = medicine}, {in a cross-legged seat on a cushion = meditate}, {on a runway in Milan = model}, and {on a head full of snakes = Medusa}.
*med- | PIE | to measure, to take care
  modus | Latin | measure, manner
    modo | Latin | just now
      modernus | Late Latin | of just now
        ~modern = modernize, modernity, modernist, postmodern | English | of just now | Latin modo, “just now”, by the measure of time. People have been calling themselves modern for more than 1,500 years.
    ~mode = modes, modal | English | measure, manner
    modulus | Latin | small measure
      modle | Old French | a form for casting
        ~mold = mould, molds, molding | English | a form for casting | Latin modulus, a small measure. It’s the form you pour the jelly into, and not what grows on it afterwards.
      ~module = modules, modular | English | small measure | Latin modulus, “small measure”. Architects used it first, for the width of a column, and then built everything out of it.
      modello | Italian | small measure
        ~model = models, modeling | English | small measure | Italian modello, the artist’s small version of the big work. Then it was the person who posed for it.
    modestus | Latin | keeping measure
      ~modest = modesty, immodest | English | keeping measure | Latin modestus, someone who keeps within measure.
    commodus | Latin | convenient
      ~commode = commodes | English | convenient | French for “convenient”: a handy chest of drawers. Then, more discreetly, a chair with a pot in it.
      ~accommodate = accommodation | English | to make convenient | Latin accommodare, to make fit. Two c’s and two m’s: there’s room for everyone.
  medērī = medeor | Latin | to heal
    ~medicine = medical, medic, medicinal, medication | English | the healer’s art | Latin mederi, to heal: to take the right measures.
    remedium | Latin | cure
      ~remedy = remedies, remedial | English | cure | Latin remedium, what makes you well again.
  meditārī | Latin | to think over
    ~meditate = meditation, premeditated | English | to think over | Latin meditari, to measure something in your mind. A monk does it on a cushion, and a murderer before the crime.
  *mōtaną | Proto-Germanic | to be allowed
    mōste | Old English | was allowed
      must | English | was allowed | In Old English it meant “was allowed to”. Somewhere on the way, permission became an order.
  *metaną | Proto-Germanic | to measure
    metan | Old English | to measure
      mete = metes | English | to measure | To measure out. By now it’s used almost only for punishment.
  Μέδουσα = Medousa | Ancient Greek | the ruling one
    ~Medusa | English | the ruling one | Greek for “she who rules” or “she who guards”: ruling is taking measures too. In many languages, a medusa is a jellyfish.
! mold | the furry stuff on old bread | A Norse word for something that has gone soft and moist: another word.
! must | the juice of new wine | Latin mustum, new: another word.
! meter = metric, measure | It means the same, but it’s from another root.
! new = recent, current, contemporary, now, today, ancient, old | That’s what it means, or the opposite, but from other roots.
!! medium = media, medieval, median | Latin medius, in between, from another root.
!! mood = mad, mud | Only the letters come close.

# mezzanine
? The root is halfway. It’s {in a land between two rivers = Mesopotamia}, {in one half of an inheritance = moiety}, {on a mast = mizzen}, and {in a film you’ve already forgotten = mediocre}.
*médʰyos | PIE | in between
  medius | Latin | in between
    mediānus | Latin | in between
      mezzanino | Italian | little in-between floor
        ~mezzanine = mezzanines | English | little in-between floor | Italian mezzanino, the low floor between two proper ones. In an American theater it’s the best of the balconies, or the ticket office says so.
      mezzana | Italian | a sail
        ~mizzen = mizzenmast | English | a mast | The name seems to say it stands in between, but the mast stands at the back. Sailors have been explaining that ever since.
      meien | Old French | in between
        ~mean = means | English | the average | Old French meien, in between. The average is in between, and your means are what stands between you and what you want.
      ~median = medians | English | in between | Half the people earn more than this, and half less. American roads have one too: the strip of grass.
    medietās | Latin | a half
      ~moiety = moieties | English | a half | Old French moitié, a half, from Latin medietas. Lawyers divide estates into moieties, and anthropologists tribes.
    mediocris | Latin | halfway up
      ~mediocre = mediocrity | English | halfway up the mountain | Latin medius and ocris, a rugged mountain: someone who got halfway up and stayed there.
    mezzo | Italian | half
      ~mezzo-soprano = mezzo, mezzosoprano, intermezzo | English | half a soprano | Italian for “half a soprano”: the voice below the top one. She usually plays the witch, the rival or a boy.
    medium | Latin | what’s in between
      ~media = medium, mediums, multimedia | English | what’s in between | Latin medium, what’s in between. A newspaper stands between you and the news, and a medium between you and your late aunt.
    immediātus | Late Latin | with nothing in between
      ~immediate = immediately | English | with nothing in between | Late Latin immediatus, with nothing in between.
    ~medieval = mediaeval | English | of the age in between | Modern Latin medium aevum, the age in between. Nobody who lived in it knew that.
    milieu | French | the place in between
      ~milieu = milieus | English | the place in between | French mi, half, and lieu, place: the surroundings you’re in the thick of.
  Μεσοποταμία = Mesopotamia | Ancient Greek | between rivers
    ~Mesopotamia = Mesopotamian | English | between rivers | Greek for “between rivers”, the Tigris and the Euphrates. A hippopotamus is a river horse.
  *midjaz | Proto-Germanic | in between
    middel | Old English | in between
      middle = mid, midst, amid, middling | English | in between | The plain English one. Norse gods called our world Midgard, the yard in between, and Tolkien made it Middle-earth.
! mean | unkind, or to have in mind | Unkind is Old English gemæne, common. To have in mind is Old English mænan. Neither is the one in between.
!! meaning = meaningful, meaningless | About having something in mind: another word.
! balcony = theater, theatre, floor, stage, stairs, loft, seat | They’re in the same building, but not in the family.
!! maze = amaze | Old English for confusion.
!! magazine | Arabic for a storehouse.
!! medicine = medical, medal | They look right, but they’re from other roots.
! center = half, between | That’s what the root says, but these are other words.

# pretzel
? The root means short. It’s {in a lawyer’s summary = brief}, {around your wrist = bracelet ~ watch, bangle}, {in the darkest week of the year = brumal}, and {in a laugh that makes an evening fly by = mirth}.
*mréǵʰus | PIE | short
  βραχύς = brachys, brachus | Ancient Greek | short
    βραχίων = brachion | Ancient Greek | upper arm, the shorter part
      bracchium | Latin | arm
        *brachitella | Vulgar Latin | little arms
          Brezel | German | folded arms
            ~pretzel = pretzels | English | little arms | “Little arms”, from Latin bracchium: the dough is folded across like a monk’s arms at prayer. That a monk invented it as a prize for children is a pretty legend, and no more.
        brace | Old French | both arms
          ~brace = braces, bracing | English | both arms | Old French brace, the span of two arms. Whatever holds something tight can be one, even on teeth.
          ~embrace = embraces, embraced | English | to take in one’s arms | Old French embracer, to take into your arms. It works for people, and also for ideas.
        bracel | Old French | arm guard
          ~bracelet = bracelets | English | little arm guard | Latin bracchiale, something for the arm. Archers wore one of leather so that the bowstring wouldn’t skin them.
        brassière | French | little sleeved vest
          ~bra = bras, brassiere, brassieres | English | little sleeved vest | Short for brassiere, from French bras, an arm: first a baby’s vest with sleeves. The French say soutien-gorge instead, “throat support”.
        ~brachiosaurus | English | arm lizard | Greek for “arm lizard”, because its front legs are longer than its back ones. Nobody named it for the neck.
  brevis | Latin | short
    bref | Old French | short
      ~brief = briefs, briefly, briefing, debrief, briefcase | English | short | A short letter first. A lawyer’s brief sums up the case. The cotton ones are just short.
    ~brevity | English | shortness | “Brevity is the soul of wit”, says Polonius in Hamlet, and then he goes on and on.
    ~breve = breves | English | short note | In medieval music this was the short note. The others have shrunk so much since then that now it’s the longest.
    abbreviāre | Late Latin | to shorten
      ~abbreviate = abbreviation, abbreviated | English | to shorten | Latin for “to make short”. The noun needs five syllables to say so.
      abregier | Old French | to shorten
        ~abridge = abridged | English | to shorten | Old French abregier, to shorten. There’s no bridge in it. An abridged Moby-Dick has the whale, but not the whaling.
    breviārium | Latin | summary
      ~breviary = breviaries | English | summary | The prayers of the whole year, shortened to fit into one book, so that a friar could take them along on the road.
    brūma | Latin | shortest day
      ~brumal = brume | English | of midwinter | Latin bruma, the shortest day of the year, squeezed together from brevima. Brumal is what the weather is then, and brume is the fog.
  *murguz | Proto-Germanic | short
    myrige | Old English | pleasant
      merry = merrily, merriment | English | short | Probably “short”: whatever is pleasant makes the time seem short. So a merry Christmas is one that’s over too soon.
    myrgþ | Old English | joy
      mirth = mirthful | English | joy | From the same old word for short as merry. Boredom takes long, in every language.
!! bracket = brackets | It looks like an arm holding up a shelf, but it goes back to a word for trousers: French braguette, the fly.
!! bread = breadcrumb | Dough too, but an old Germanic word, perhaps from brewing.
!! pretty = pretend, pretext | Old English praettig, cunning. Only the first letters are the same.
!! bridge = abroad | Old English brycg. Latin had nothing to do with it.
! short = shorten, shorts, shortly | That’s the meaning of the root, from another word, for cutting.
! arm = arms, army, elbow, hand | That’s where it leads, but from another root.
! snack = salt, knot, twist, dough, beer, baker, mustard, bakery, chips | On the same table, but not in the same family.

# send
? The root sets out on a path. It’s {in a bottle of perfume = scent}, {in a grudge = resent}, {in a judge’s last word = sentence}, and {in someone listening at the gate at night = sentinel}.
*sent- | PIE | to go, to head for
  *sandijaną | Proto-Germanic | to make go
    sendan | Old English | to make go
      send = sends, sent, sender, sending, godsend | English | to make go | Old English sendan, to make someone go. For most of history, a message had legs.
  *sinnaz | Proto-Germanic | way, direction
    ~widdershins = withershins | English | the opposite way | Low German for “the opposite way”: against the sun. In Scotland it was how you walked around a church if you wanted trouble with the Devil.
  sentīre = sentio | Latin | to feel, to find one’s way
    ~sentient = sentience | English | feeling | Latin for “feeling”. Animals are, stones aren’t, and about computers people argue.
    ~sentiment = sentimental, sentiments | English | feeling | Latin sentire, to feel. In the 1700s a sentimental traveler was one with a fine heart. Then there were too many.
    sentir | French | to feel, to smell
      ~scent = scents, scented | English | to smell | French sentir, to feel and to smell. The c was added in the 1600s. It does nothing, and it smells of nothing.
      ressentir | French | to feel strongly
        ~resent = resentment, resentful | English | to feel again | French ressentir, to feel again. In the 1600s you could still resent a kindness.
    sentinella | Italian | guard
      ~sentinel = sentinels | English | one who listens | Italian sentinella, probably from sentire, to hear: the one who listens in the dark.
        ~sentry = sentries | English | guard | Probably a sentinel cut short. They stand for hours, and there’s no need for a long word.
    sententia | Latin | opinion
      ~sentence = sentences, sententious | English | opinion | Latin sententia, an opinion: a judge’s, and then a writer’s, from the capital letter to the period.
    sēnsus | Latin | feeling
      ~sense = senses, sensible, sensitive, nonsense, senseless, sensor | English | feeling | Latin sensus, a feeling. A sensible person used to be one who felt a lot. Now it’s one who takes an umbrella.
      ~sensation = sensational | English | feeling
      ~sensual = sensuous | English | of the senses | Milton made up sensuous, because this one already had a bad name. It didn’t help for long.
    cōnsentīre | Latin | to feel together
      ~consent = consents, consensual | English | to feel together | Latin consentire, to feel the same. Both have to.
      ~consensus | English | a feeling together | Latin for “feeling together”. It’s spelled with an s in the middle because nobody is counting, as they would in a census.
    dissentīre | Latin | to feel otherwise
      ~dissent = dissenter, dissension | English | to feel otherwise | Latin dissentire, to feel differently. In a high court, the losing judges get to write one.
    ~assent | English | to feel toward
    ~presentiment | English | feeling beforehand | A feeling that comes before the thing itself. In films, the dog has it first.
!! sand = sandy | Only two letters away, and simply an old Germanic word for sand.
!! ascend = descend, ascent, descent | Latin scandere, to climb.
!! senate = senior, senator | Latin senex, an old man.
!! census = censor, censure | Latin censere, to count and to judge.
! present = absent, essence | Latin esse, to be: another family.
! cent = century, percent, center | It sounds the same, but it’s about a hundred.
! mail = post, letter, parcel, package, deliver, ship, email, message, stamp | That’s how it goes today, but from other roots.
! go = way, path, travel, road, walk | That’s the meaning of the root, from other words.

# dean
? The root is a number. It’s {in a coin in your pocket = dime}, {in a winter month = December}, {in a box of eggs = dozen}, {in stockings = denier}, and {in what a farmer owed the church = tithe}.
*déḱm̥ | PIE | ten
  decem | Latin | ten
    decānus | Late Latin | leader of ten
      deien | Old French | leader of ten
        ~dean = deans | English | leader of ten | Late Latin decanus, the man in charge of ten soldiers, and then of ten monks. The universities kept the title and stopped counting.
      ~doyen = doyenne, doyens | English | leader of ten | The same word as dean, borrowed from French a second time: the senior member, among ambassadors or fashion designers.
    ~December | English | tenth month | “The tenth”, in a Roman year that began in March. It has been two months off for more than 2,000 years, and nobody has complained.
    decimus | Latin | tenth
      disme | Old French | tenth
        ~dime = dimes | English | a tenth | Old French disme, a tenth: of a dollar, in this case. The very first ones, in 1792, still had DISME on them.
      ~decimate = decimated, decimation | English | to take every tenth | Latin decimare: one soldier in ten, drawn by lot, was killed by the other nine. It was a Roman punishment for cowards.
      ~decimal = decimals | English | of tenths
      ~decibel = decibels | English | a tenth of a bel | A tenth of a bel, named after Alexander Graham Bell. Hardly anyone has ever needed a whole one.
    dēnārius | Latin | a coin worth ten
      دينار = dinar | Arabic | gold coin
        ~dinar = dinars | English | a coin worth ten | Latin denarius, a coin worth ten small ones. Rome is gone, and you can still pay with it in Baghdad and Belgrade.
      ~denier | English | a small coin | A French penny, once a Roman denarius. It’s also a tiny weight, and stockings are still measured with it.
    duodecim | Latin | twelve
      ~dozen = dozens | English | two and ten | Latin duodecim, two and ten. A baker’s dozen has one more, so that nobody could say he cheated.
    decuria | Latin | group of ten
      ~dicker = dickering, dickered | English | ten hides | Latin decuria, a set of ten. Fur traders counted hides by the dicker, and to dicker was probably to haggle over them.
  *tehun | Proto-Germanic | ten
    tīen | Old English | ten
      ten = tens, tenth, teen, teens, teenager, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen | English | ten
    -tig | Old English | tens
      twenty = thirty, forty, fifty, sixty, seventy, eighty, ninety | English | two tens
    tēoþa | Old English | tenth
      tithe = tithes, tithing | English | a tenth | Old English teotha, a tenth: of your grain, your eggs and your honey, every year, for the church.
  *ḱm̥tóm | PIE | hundred, ten tens
    centum | Latin | hundred
      ~cent = cents, percent, percentage | English | a hundredth | Latin centum. The coin is only a hundredth part, so its name is worth more than its metal.
      ~century = centuries, centurion, centennial | English | a hundred
      centēnārium | Latin | hundredweight
        قنطار = qintar | Arabic | a big weight
          ~quintal = quintals | English | hundredweight | Latin centenarium, a hundred pounds, went east, turned into Arabic qintar, and came home with the traders. Half the world weighs its wheat in them.
    *hundą | Proto-Germanic | hundred
      hund | Old English | hundred
        hundred = hundreds, hundredth | English | hundred count | Old English hund, and -red, a count. It’s thought to go back to the word for ten, with the front worn away.
    ἑκατόν = hekaton | Ancient Greek | hundred
      ~hecatomb = hecatombs | English | a hundred oxen | Greek for “a hundred oxen”: the great sacrifice. The gods got the smoke, and the people got the beef.
  δέκα = deka | Ancient Greek | ten
    ~decade = decades | English | a group of ten
    ~decathlon = decathlete | English | ten contests
/ deci- | decimus | decima*, decimat*, decibel*, decile*
/ centi- | centum | centipede*, centigrade*, centime*, centimeter*
/ deca- | δέκα | decade*, decathl*, decalog*, decapod*, Decameron
!! deacon | Greek diakonos, a servant. He never had anyone to count.
!! denim | French serge de Nîmes, cloth from the town of Nîmes.
!! decent = decor, decorate, decorum | Latin decere, to be fitting.
!! den | Old English denn, a wild animal’s home.
! college = university, professor, student, school, faculty, dorm, principal | They work in the same building, but they’re from other roots.
! nine = eight, seven, six, eleven, twelve, five, number, thousand | A number, but not from this root.

# venom
? The root wants something badly. It’s {in a planet = Venus}, {on a hunter’s table = venison}, {over the candles on a birthday cake = wish}, and {at the top of the podium = win}.
*wenh₁- = wen | PIE | to desire
  venus | Latin | desire, love
    ~Venus = Venusian | English | goddess of love | Latin for desire, and then the goddess of it. The planet got her name because it shines so beautifully. Up close, its clouds are acid.
    ~venereal | English | of Venus | “Of Venus”. No doctor has ever put bad news more politely.
    venēnum | Latin | love potion, drug
      venim | Old French | poison
        ~venom = venomous, venoms, antivenom | English | love potion | Latin venenum, a potion that changes you. The first kind, it seems, was for making someone fall in love. Some recipes must have gone wrong.
    venerārī | Latin | to worship
      ~venerate = venerable, veneration, venerated | English | to worship | Latin venerari, to win a god’s favor with a gift and kind words.
    venia | Latin | favor, pardon
      ~venial | English | pardonable | Latin venia, pardon. A venial sin is the small kind. For a mortal one you’ll need more than an apology.
  vēnārī | Latin | to hunt
    veneison | Old French | the hunt
      ~venison | English | what’s hunted | Latin venari, to hunt, probably from the same desire. It used to be the meat of anything you’d chased, hares included.
    ~venery | English | the hunt | There are two: one is hunting, from venari, and the other is lust, from Venus. Both go back to wanting.
  *winnaną | Proto-Germanic | to strive
    winnan | Old English | to strive
      win = wins, winner, winning, won | English | to strive | Old English winnan, to struggle. In those days you could win and still lose.
  *wunskaz | Proto-Germanic | a wish
    wȳscan | Old English | to wish
      wish = wishes, wishful, wished | English | to desire | The plain desire, with nothing done about it.
  *wunjō | Proto-Germanic | delight
    wynn | Old English | joy
      winsome | English | full of joy | Old English wynn, joy, and -some, full of. It was the joy you felt. Now it’s the one you give, usually by smiling.
  *wanjaną | Proto-Germanic | to accustom
    wenian | Old English | to accustom
      wean = weaned, weaning | English | to accustom | Old English wenian, to get someone used to a thing: a baby to porridge, for instance. Only later was it about what you give up.
  *wunāną | Proto-Germanic | to be content
    gewunod | Old English | used to
      wont = wonted, unwonted | English | used to | Old English gewunod, used to something. We’re wont to like what we already know.
  *wēnijaną | Proto-Germanic | to hope
    wēnan | Old English | to hope, to suppose
      overweening = ween | English | supposing too much | Old English wenan, to suppose. The overweening suppose too much, and always about themselves.
!! vein = veins | Latin vena, a blood vessel. The poison travels in it, but the word doesn’t.
!! want = wants, wanted | It’s what the root means, but this one is Old Norse for lacking something.
!! revenge = vengeance, avenge | Latin vindicare, to lay claim to something.
!! venture = adventure, event, avenue, convene | Latin venire, to come.
! Venice | Named after the Veneti, who lived nearby. What their name meant, nobody knows.
! poison = snake, toxin, viper, bite, fang, sting, cobra, spider, serpent, antidote | It hurts just the same, but it’s from another root.
! love = desire, lust, longing | That’s the meaning of the root, from other words.

# street
? The root spreads things out. It’s {under a horse = straw}, {over your heart = sternum}, {on top of a coffee cake = streusel}, {in a general’s plans = strategy}, and {in a flat gray cloud = stratus}.
*sterh₃- | PIE | to spread out
  sternere = sterno | Latin | to spread, to pave
    via strāta | Late Latin | paved road
      strǣt | Old English | paved road
        ~street = streets | English | paved road | Latin via strata, a road spread with stones. The tribes in the north had nothing like it, so they borrowed the word along with the road.
      estraier | Old French | to roam
        ~stray = strays, astray, straying | English | to roam | Perhaps Old French estraier, to roam the streets. It suits a dog without a collar.
    strātum | Latin | something spread
      ~stratum = strata, stratify, substrate | English | a layer
      ~stratosphere = stratospheric | English | sphere of layers | “The sphere of layers”. The air up there lies in calm sheets, which is why airliners like it.
      ~stratus | English | spread out | Latin for “spread out”: the cloud like a gray blanket. A London pharmacist, Luke Howard, sorted the clouds in 1802 and gave them their Latin names.
    prōsternere | Latin | to lay flat
      ~prostrate = prostration | English | laid flat | Latin for “spread out in front”: flat on your face. The gland is another word, with one r less.
    cōnsternāre | Latin | to throw into panic
      ~consternation | English | panic | Latin consternare, to scatter in panic, like a herd or an army. In English it mostly happens at meetings.
  στέρνον = sternon | Ancient Greek | chest
    ~sternum | English | chest | Greek sternon, the chest: the part of you that’s spread out wide.
  στρατός = stratos | Ancient Greek | army, camp
    ~strategy = strategic, strategist, strategies | English | leading an army | Greek stratos, an army, spread out in its camp, and agein, to lead. Now you need one for selling yogurt.
    ~stratagem = stratagems | English | a general’s trick | A general’s trick, in Greek. Leaving a wooden horse outside the gates is the famous one.
  *strawą | Proto-Germanic | what’s scattered
    strēaw | Old English | dry stalks
      straw = straws | English | what’s scattered | What you scatter on the floor of a barn. People drank through one for ages before there was plastic.
      strawberry = strawberries | English | straw berry | Nobody remembers why. Perhaps for the runners that it scatters all around, or for the seeds, like bits of chaff.
    strewian | Old English | to scatter
      strew = strewn, bestrew | English | to scatter
    streuen | German | to scatter
      ~streusel | English | something sprinkled | German for “something sprinkled”: the crumbs on top of the cake, which many people eat first.
  srath | Old Irish | river valley
    ~strath | English | broad valley | A broad river valley in Scotland. The Clyde runs through Strathclyde.
  struere = struo | Latin | to pile up
    ~structure = structures, structural, infrastructure | English | piled up | Latin struere, to pile up. It’s probably from the same root: you spread one layer over the last.
    ~construct = construction, construe, constructive | English | to pile together
    ~destroy = destruction, destructive, destroyer | English | to unpile | Latin destruere, to unbuild. It’s the faster of the two jobs.
    ~instruct = instruction, instructor | English | to pile into
    ~instrument = instruments, instrumental | English | equipment
    ~obstruct = obstruction | English | to pile up against
!! star = stellar, starlight, disaster | From a root of its own, though the stars are spread out nicely.
!! strict = strait, stress, strain, district | Latin stringere, to draw tight: quite the opposite.
!! stern | Old English styrne, harsh. The back of a ship is another word, from steering.
!! stream = streaming | From a root for flowing water.
! straight = stretch | Old English streccan. The road may be, but it’s another root.
! road = avenue, lane, alley, way, path, highway, house, sidewalk, city, pave, pavement, boulevard | In the same town, but not in the same family.

# cement
? The root strikes with a blade. It’s {in a sculptor’s hand = chisel}, {in your front teeth = incisor}, {in the pause in the middle of a verse = caesura}, and {in the end of a sleepless night of doubts = decide}.
*keh₂id- | PIE | to strike, to cut
  caedere = caedo | Latin | to cut
    caementum | Latin | chips of stone
      ciment | Old French | mortar
        ~cement = cemented | English | chips of stone | Latin caementum, chips of cut stone. The Romans stirred them into lime and volcanic ash, and some of their harbors are still there, under the waves.
    dēcīdere | Latin | to cut off
      ~decide = decision, decisive, decided, undecided, decisions | English | to cut off | Latin decidere, to cut off: all the other possibilities. No wonder it hurts.
    praecīsus | Latin | cut off in front
      ~precise = precision, precisely, imprecise | English | trimmed | Latin praecisus, cut off in front: trimmed until nothing hangs over.
    concīsus | Latin | cut up
      ~concise = concisely | English | cut short | Latin concisus, cut up small.
    cīsōrium | Late Latin | cutting tool
      ~chisel = chisels, chiseled, chiseling | English | cutting tool | Late Latin cisorium, a cutting tool. In slang, a chiseler takes a little off everything that passes through his hands.
      ~scissors = scissor | English | cutting tools | Late Latin cisoria. The first s is a mistake from the 1500s: scholars were thinking of scindere, to split, which isn’t related.
    incīdere | Latin | to cut into
      ~incisor = incisors, incision, incisive, incise | English | cutter | Latin for “the one that cuts”: a front tooth. A remark can be incisive too, and goes in just as deep.
    excīdere | Latin | to cut out
      ~excise = excised, excision | English | to cut out
    circumcīdere | Latin | to cut around
      ~circumcise = circumcision, circumcised | English | to cut around | Latin for “to cut around”. That’s about as precise as a word can be.
    caesūra | Latin | a cutting
      ~caesura = caesuras | English | a cutting | Latin for “a cutting”: the little breath inside a line of verse. In “To be, or not to be” it comes after the comma.
    ~Caesarean = cesarean, C-section | English | cutting | Perhaps simply “by cutting”. The Romans said that the first Caesar was born that way. Julius himself wasn’t: his mother lived to read about his wars.
    -cīda | Latin | killer
      ~pesticide = pesticides, insecticide, herbicide | English | pest killer | Latin -cida, a killer. There’s a word like this for the end of kings, of brothers, of weeds and of whole peoples.
      ~homicide = suicide, regicide, genocide, fratricide, infanticide, patricide, matricide | English | killing
!! cemetery | Greek koimeterion, a place to sleep: a bedroom.
!! accident = incident, coincide, coincidence, occasion | Latin cadere, to fall. Nobody strikes on purpose.
!! cider | Hebrew shekhar, strong drink, by way of the Bible.
!! scent = sentiment | Latin sentire, to feel.
! excise | a tax | Dutch excijs, a tax: another word.
! concrete = stone, mortar, brick, glue, sand, lime, gravel, wall, sidewalk, build, plaster | In the same wheelbarrow, but from other roots.
! cut = cutting, knife, blade, saw, axe, shears, strike | That’s the meaning of the root, from other words.

# lung
? The root weighs next to nothing. It’s {in a magician’s fingers = legerdemain}, {in bread dough = leaven}, {on the banks of the Mississippi = levee}, and {in the ride to the top floor = elevator}.
*h₁lengʷʰ- | PIE | not heavy, nimble
  *lungô | Proto-Germanic | the one that’s not heavy
    lungen | Old English | breathing organ
      lung = lungs | English | the light one | “The light one”. Put a sheep’s insides into a pot, and this is the part that floats. Butchers still sell it as lights.
  *linhtaz | Proto-Germanic | not heavy
    lēoht | Old English | not heavy
      light = lights, lightly, lightweight, lightweights, lighten, lightest, lightness, lighthearted, lightheaded, ultralight, featherlight | English | not heavy | The one you say on lifting a suitcase. The one that comes out of a lamp is another word, though they’ve been spelled alike for a thousand years.
    līhtan | Old English | to unload
      lighter = lighters | English | unloader | A flat barge that takes the cargo off a big ship and leaves it light. The one for candles is another word.
      alight | English | to get down | To take your weight off the horse. In London, the subway still asks you to alight here.
  levis | Latin | not heavy
    levāre = levo | Latin | to raise
      lever | French | to raise
        ~lever = levers, leverage | English | raiser | French lever, to raise. “Give me a place to stand”, said Archimedes, “and I’ll move the earth.”
        ~levee = levees | English | raised | French levée, raised: the bank that keeps the Mississippi out of New Orleans, most years.
        ~levy = levies | English | raised | French levée, raised. It’s what a king does with taxes and with armies, and he needs the first for the second.
        ~Levant = Levantine | English | the rising | French for “the rising”: the lands where the sun comes up, if you’re looking from Marseille.
      levain | Old French | what raises
        ~leaven = leavened, unleavened | English | what raises | What makes the dough rise. The Israelites left Egypt in too much of a hurry for it.
      ēlevāre | Latin | to lift up
        ~elevate = elevator, elevation, elevated | English | to lift up | Latin elevare, to lift up. In 1854 Elisha Otis stood on his platform high above a crowd and had the rope cut. It held, and cities grew tall.
      relevāre | Latin | to lift, to ease
        ~relieve = relief, relieved, reliever | English | to lift off | Latin relevare, to lift the load off someone. In a sculptor’s relief, it’s the figures that are lifted, out of the stone.
        ~relevant = relevance, irrelevant | English | lifting | Latin for “lifting”. Scottish lawyers used it first: a relevant point is one that helps get your case off the ground.
      carne levare | Italian | to remove meat
        ~carnival = carnivals | English | taking away meat | Probably Italian for “taking away the meat”: the last party before Lent. “Farewell, meat!” is a prettier explanation, and a later one.
      ~alleviate | English | to ease
    ~levitate = levitation, levitating | English | to float | Made from Latin levis on the model of gravitate. Gravity had just been explained, so somebody needed the opposite.
    ~levity | English | lightness | Latin levis again: when the talk weighs nothing, and someone has just told you that this is no time for it.
    léger de main | French | nimble of hand
      ~legerdemain | English | nimble of hand | French for “light of hand”. The coin was in the other one.
! light | what comes from a lamp | Also Old English leoht, but from a root for shining: another word.
!! lunge = longing | French allonger, to make longer: you stretch out your arm, with a sword at the end.
!! level | Latin libella, a small pair of scales. It weighs, and that’s all they have in common.
!! lift = loft, aloft | Old Norse, from a word for the air.
!! eleven | “One left over”, after counting to ten.
! breath = breathe, air, chest, heart, liver, kidney, cough, smoke, oxygen | They live nearby, but they’re from other roots.
! pulmonary = pneumonia | Those are the Latin and the Greek one, named for floating: another root.
! feather = balloon, weight, heavy | Close in meaning, but not in this family.

# concern
? The root works with a sieve. It’s {in a police report = crime}, {in a doctor’s turning point = crisis}, {in the glands under your throat = endocrine}, {behind an actor’s mask = hypocrite}, and {in a locked diary = secret}.
*krey- | PIE | to sift
  cernere = cerno | Latin | to separate, to decide
    concernere | Medieval Latin | to regard, to sift together
      ~concern = concerns, concerned, concerning, unconcerned | English | to sift together | Latin concernere, to mix in a sieve. In the Middle Ages it came to mean “to regard”. And what regards you can keep you awake.
    discernere | Latin | to tell apart
      ~discern = discernment, discerning | English | to tell apart
      ~discreet = discretion, indiscreet | English | able to tell apart | Latin discretus, set apart. A discreet person can tell what to say from what not to.
      ~discrete | English | set apart | Latin discretus, set apart. It was the same word as discreet, until the spelling did its duty and separated them.
    sēcrētus | Latin | set apart
      ~secret = secrets, secretive, secrecy | English | set apart | Latin secretus, set apart from the rest, as if with a sieve.
      sēcrētārius | Medieval Latin | confidant
        ~secretary = secretaries, secretarial | English | keeper of secrets | Medieval Latin secretarius, the one a king could trust with his secrets. The typing came much later.
    certus | Latin | decided
      ~certain = certainly, certainty, uncertain, certify, certificate, ascertain | English | decided | Latin certus, sifted and settled.
    ~decree = decrees | English | decision
    ~excrement = excrete, excretion | English | what’s sifted out | Latin for “what’s been sifted out”. The body keeps the rest.
    crīmen | Latin | charge, verdict
      ~crime = crimes, criminal, incriminate | English | verdict | Latin crimen, what the judge had to sift: the charge. Later it was what the man had done.
    discrīmen | Latin | dividing line
      ~discriminate = discrimination, indiscriminate | English | to draw a line
    crībrum | Latin | sieve
      cribellāre | Late Latin | to sift
        غربل = gharbala | Arabic | to sift
          ~garble = garbled | English | to sift | Arabic gharbala, to sift, probably from a Latin word for a little sieve. Merchants garbled their pepper to get the dirt out. Some left out other things too, and that’s the sense that stayed.
  κρίνειν = krinein, krino | Ancient Greek | to separate, to judge
    κρίσις = krisis | Ancient Greek | decision
      ~crisis = crises | English | decision | Greek for a decision. To Hippocrates it was the day when a fever turned, one way or the other.
    κριτής = krites | Ancient Greek | judge
      ~critic = critics, critical, criticize, criticism, critique | English | judge | Greek kritikos, able to judge. No one has ever put up a statue to one, a composer said. He’d had bad reviews.
      ~criterion = criteria | English | means of judging
    ὑποκριτής = hypokrites | Ancient Greek | actor
      ~hypocrite = hypocrites, hypocrisy, hypocritical | English | actor | Greek hypokrites, an actor. He gave his answers from behind a mask, and in the theater that was honest work.
    ~endocrine = endocrinology, endocrinologist | English | separating inside | Greek for “separating inside”: said of glands that pour straight into the blood.
  *hrīdrą | Proto-Germanic | sieve
    hriddel | Old English | sieve
      riddle = riddled | English | sieve | A big coarse sieve, for gravel or potatoes. That’s why something riddled with bullets is full of holes.
! riddle | a puzzle | Old English raedels, from the verb to read: another word.
!! sacred = sacrament, sacrifice | Latin sacer, holy.
!! conceal = cell, cellar | Latin celare, to hide.
!! corn = kernel, grain | From a root for grain. It goes through the sieve, but it isn’t one.
!! concede = conceit, concept | Only the first letters are shared.
! concert = concerto | Nobody’s sure. It may be in this family, if the musicians were competing. If they were agreeing, it isn’t.
! worry = care, anxiety, anxious, matter, business, company, fear | That’s what it means now, but they’re from other roots.
! sieve = sift, strain, filter, separate, colander | That’s the meaning of the root, from other words.

# platinum
? The root is broad and level. It’s {in a Spanish square = plaza}, {in a dessert that wobbles = flan ~ jelly}, {in a love without a touch = Platonic}, and {in an animal that nobody in London believed in = platypus}.
*pleth₂- | PIE | broad
  πλατύς = platys, platus | Ancient Greek | broad
    *plattus | Vulgar Latin | level
      plata | Spanish | silver, sheet of metal
        platina | Spanish | little silver
          ~platinum | English | little silver | Spanish platina, “little silver”. Men panning for gold in Colombia picked out the heavy gray grains and threw them back into the river.
      plat | French | level
        ~plate = plates, plated, platelet | English | level | Old French plate, a sheet of metal. A knight wore plates before anyone ate from one.
        ~platter = platters | English | broad dish
        ~plateau = plateaus | English | level land | French for a tray, or for land that looks like one. Pop singers and people on a diet reach it too.
        ~platitude = platitudes | English | flatness | French for “flatness”. It is what it is, as they say.
        ~platform = platforms | English | level shape | French plate-forme, a flat shape. A political party has one too, and it’s made of planks.
    πλατεῖα = plateia | Ancient Greek | broad street
      platea | Latin | broad street
        ~place = places, replace, displace, placement, misplace, fireplace | English | broad street | Greek plateia, a broad street. It narrowed to a square, and then to any spot at all.
        plaza | Spanish | town square
          ~plaza = plazas | English | town square | Greek plateia, by way of Spain. In Athens and in Madrid, the evening still happens there.
        piazza | Italian | town square
          ~piazza = piazzas | English | town square | Greek plateia again, this time with pigeons. In South Carolina, though, a piazza is a porch.
    Πλάτων = Platon | Ancient Greek | the broad one
      ~platonic = Plato, Platonism, platonically | English | of Plato | “The broad one” is said to be a nickname from his wrestling days, for his shoulders. In his Symposium, love begins with one body and ends without any.
    ~platypus = platypuses | English | broad foot | Greek for “flatfoot”. When the first one reached London in 1798, the man at the museum looked for the stitches.
    platessa | Late Latin | a flatfish
      ~plaice | English | the broad fish | A flatfish with orange spots. At an English fish counter, it’s a pun that writes itself.
  *flataz | Proto-Germanic | level
    flatr | Old Norse | level
      ~flat = flats, flatten, flatly | English | level | Old Norse flatr. The London kind, which you rent, is an old word for a floor, from the same root.
      ~flatter = flattery, flattering | English | to stroke | Perhaps to stroke with the flat of your hand, as you do with a cat. It works on people too.
  *flaþō | Proto-Germanic | thin cake
    fladō | Late Latin | thin cake
      flaon | Old French | custard tart
        ~flan = flans | English | thin cake | The Franks had a word for a thin, flat cake. It went from them into Latin, French and Spanish, and picked up the caramel on the way.
!! platoon | French peloton, a little ball: a bunch of soldiers, and also of cyclists.
!! planet = planetary | Greek for a wanderer.
!! plaster = plastic | Greek plassein, to mold.
!! plenty | Latin plenus, full.
! plain = plane, plan, plant, plank, field, floor, explain | Latin planus is level too, but the dictionaries give it a root of its own.
! gold = silver, metal, ring, blonde, jewelry, record, copper, iron | On the same shelf, but from other roots.
! broad = wide, level, breadth | That’s the meaning of the root, from other words.

# haul
? The root shouts. It’s {in a cow’s conversation = low}, {on a pastry shop’s best tray = éclair}, {on the first day of a Roman month = calends}, and {in a room with thirty desks = class}.
*kelh₁- | PIE | to shout
  *halōną | Proto-Germanic | to call, to fetch
    haler | Old French | to pull
      ~haul = hauls, hauling, hauler, hauled, overhaul | English | to fetch by calling | Old French haler, to pull on a rope. The Franks had meant calling someone over. Sailors still shout in time when they pull.
      ~hale = haled | English | to drag | To drag someone off, now only to court. A hale old man is another word.
  *hlōaną | Proto-Germanic | to shout
    hlōwan | Old English | to moo
      low = lowing, lowed | English | to moo | What cattle do at dusk in old poems. The opposite of high is another word.
  calāre | Latin | to proclaim
    kalendae | Latin | first of the month
      ~calendar = calendars, calends | English | first of the month | Latin kalendae, the first of the month. A priest watched for the new moon and called it out. It was also the day when debts were due.
    ~intercalate = intercalary | English | to proclaim in between | To slip an extra day in between, as on February 29. In Rome the priests called it out, and sometimes they made the year longer to keep a friend in office.
    nōmenclātor | Latin | name caller
      ~nomenclature | English | name calling | Roman politicians took a slave along to whisper the name of everyone they met. He was the nomenclator, the name caller.
    concilium | Latin | assembly
      ~council = councils, councilor | English | called together | Latin concilium, a calling together.
      ~reconcile = reconciliation, conciliate, conciliatory | English | to bring together again | Latin reconciliare, to bring together again. Accountants do it with numbers, which don’t hold grudges.
    classis | Latin | those called up
      ~class = classes, classic, classical, classify, classroom, classy | English | those called up | Latin classis, those called up together. Rome sorted its citizens by wealth, to know who could afford a horse and armor.
  clāmāre | Latin | to cry out
    ~claim = claims, claimed, disclaim | English | to cry out
    ~clamor = clamorous | English | shouting | Latin for shouting. It has kept its volume.
    ~proclaim = proclamation | English | to cry forth
    ~exclaim = exclamation | English | to cry out
    ~acclaim = acclamation | English | to shout at
  clārus | Latin | loud, bright
    ~clear = clearly, clarity, clarify, clearance, clearing | English | loud, bright | Latin clarus. Sounds were clear before skies and glass were, if it really began with shouting, as most scholars think.
    ~claret | English | clear wine | Old French for a clear, pale wine. The English loved it so much that they kept the name when it turned dark red.
    ~clarinet = clarinets, clarion | English | little trumpet | Latin clarus, by way of a trumpet with a bright sound. The first ones, people said, sounded like a trumpet from far away.
    chiaro | Italian | bright
      ~chiaroscuro | English | bright and dark | Italian for “bright-dark”. In a painting by Caravaggio, the lamp decides who matters.
    esclairier | Old French | to light up
      éclair | French | flash of lightning
        ~eclair = eclairs, éclair | English | flash of lightning | French for a flash of lightning. Perhaps for the shine on top, or for how long one lasts on a plate.
  ἐκκλησία = ekklesia | Ancient Greek | assembly
    ~ecclesiastic = ecclesiastical, Ecclesiastes | English | of the assembly | Greek ekklesia, the citizens called out of their houses to vote. The Christians took the word for their own gathering.
! hale | healthy | Old English hal, sound and whole: another word.
! low | not high | Old Norse lagr, lying close to the ground: another word.
!! hall | A covered place, from a root for hiding. Its nearest relative is hell.
!! call = recall | It’s exactly what the root means, and still it’s Old Norse kalla, from another root.
!! hollow = hole, holler | Old English holh, a hollow place.
!! halt = hold | Nothing gets pulled there.
! drag = pull, tow, truck, load, carry, lift, cargo, rope, move, heave | That’s the work, but from other roots.
! shout = cry, scream, yell, summon | That’s the meaning of the root, from other words.

# want
? The root is empty. It’s {in the second half of the moon’s month = wane}, {in two weeks at the beach = vacation}, {in a cleaner’s closet = vacuum}, and {in front of a mirror = vain}.
*h₁weh₂- | PIE | empty
  *wanô | Proto-Germanic | lack
    vanta | Old Norse | to lack
      ~want = wants, wanted, wanting, unwanted | English | to lack | Old Norse vanta, to lack. “For want of a nail the shoe was lost”, says the rhyme. Only around 1700 did it come to mean that you’d like one.
    wanian | Old English | to grow less
      wane = waning, waned, wanes | English | to grow less | Old English wanian, to grow less, as the moon does for half of every month.
    wan- | Old English | lacking
      wanton = wantonly | English | not brought up | Old English wan-, lacking, and togen, brought up. A wanton child was one that nobody had raised.
  vacāre = vaco | Latin | to be empty
    ~vacation = vacations, vacationer | English | being empty | Latin vacatio, freedom from duties. In the 1300s it was the empty time between two terms of a law court.
    ~vacant = vacate, vacancy | English | empty
    ~vacuum = vacuums, vacuous | English | empty space | Latin for “empty”. Nature hates one, said the philosophers. In 1657, sixteen horses couldn’t pull apart two half globes with nothing inside.
    ~evacuate = evacuation, evacuated | English | to empty out | Latin evacuare, to empty out. The doctors used it first, about bowels.
    *vocitum | Vulgar Latin | emptied
      vuidier | Old French | to empty
        ~void = devoid, voided | English | empty
        ~avoid = avoided, avoidance, unavoidable | English | to empty out | Old French esvuidier, to empty out. It used to mean clearing a room. Now you just don’t go in.
  vānus | Latin | idle, hollow
    ~vain = vanity, vainly | English | hollow | Latin vanus, hollow. All that time at the mirror, and nothing behind it: “vanity of vanities”, says the Bible.
    ēvānēscere | Latin | to fade away
      ~vanish = vanished, vanishing | English | to fade away | Latin evanescere, to turn into nothing. The English lost the first letter on the way.
      ~evanescent | English | fading away | Latin evanescere, to fade away. It’s for soap bubbles, and for the smell of bread.
    ~vaunt = vaunted | English | to talk big | Old French vanter, to brag: hollow talk, about oneself.
  vāstus | Latin | desolate
    ~vast = vastness, vastly | English | desolate | Latin vastus, desolate. An ocean was vast because there was nothing there.
    ~devastate = devastation, devastated, devastating | English | to lay bare | Latin devastare, to leave a country bare.
  *wōstaz | Proto-Germanic | desolate
    wast | Old French | wilderness
      ~waste = wastes, wasted, wasteland, wasteful | English | wilderness | The Franks’ word for land where nothing grows. The garbage came later, and in a way it’s how you get there.
!! wander = wand, wind, wend | From a root for turning and winding.
!! wait = watch, wake | The Franks’ word for keeping watch, from a root for being awake.
!! vanilla | Spanish vainilla, a little pod.
!! van = caravan | It’s caravan with the front cut off, and that’s Persian.
! wan = pale, warn, war | Old English wann, dark. Where that came from, nobody knows.
! wish = desire, need, lack, hunger, crave, longing, greed | That’s what it means, but they’re from other roots.
! empty = hollow, blank, nothing, bare | That’s the meaning of the root, from other words.

# defy
? The root trusts. It’s {in a dog’s name = Fido}, {in a love of vinyl records = hi-fi}, {in a ring before the wedding = fiancé}, {in a government in Washington = federal}, and {in a statement under oath = affidavit}.
*bʰeydʰ- | PIE | to trust
  fīdere = fido | Latin | to trust
    *disfīdāre | Vulgar Latin | to end one’s trust
      desfier | Old French | to renounce
        ~defy = defiant, defiance, defied, defies | English | to end one’s trust | Old French desfier. A knight told his lord out loud that he no longer trusted him. After that he could attack him with a clear conscience.
    ~Fido | English | I trust | Latin for “I trust”. Abraham Lincoln’s dog had the name, and after that, everybody’s did.
    cōnfīdere | Latin | to trust fully
      ~confide = confident, confidence, confidential, confidant | English | to trust fully | Latin confidere, to trust completely: another person with your secret, or yourself with the microphone.
    ~diffident = diffidence | English | not trusting | Latin diffidere, to distrust. The one you don’t trust, in this case, is yourself.
    fiancer | Old French | to promise
      ~fiancé = fiancée, affiance | English | promised | French fiancer, to promise. With one e it’s him, and with two it’s her.
  fidēs | Latin | trust
    feid | Old French | trust
      ~faith = faithful, faiths, unfaithful, faithless | English | trust | Old French feid, from Latin fides. French has worn it down to foi. English kept the old last sound, and hardly anyone else did.
    fidēlis | Latin | loyal
      ~fidelity = infidelity | English | loyalty
        ~hi-fi | English | high fidelity | “High fidelity”: records that were true to the orchestra, if you sat exactly between the speakers.
          ~Wi-Fi | English | a rhyme | A branding firm made it up in 1999, because it rhymed with hi-fi. It isn’t short for anything. But the second half still goes back to Latin fides.
      ~infidel = infidels | English | without trust | Latin infidelis, disloyal. In the Crusades, both sides had a word for the other, and it was this one.
      feauté | Old French | loyalty
        ~fealty | English | loyalty | Old French feauté: Latin fidelitas after a few hundred years on horseback.
    perfidus | Latin | breaking trust
      ~perfidy = perfidious | English | broken trust | Latin perfidus, one who breaks his word. “Perfidious Albion” is England, as seen from France.
    ~fiduciary | English | held in trust
    affīdāvit | Medieval Latin | he has sworn
      ~affidavit = affidavits | English | he has sworn | Medieval Latin for “he has sworn”: a whole sentence that lawyers use as a noun.
  foedus | Latin | treaty
    ~federal = federation, federalist, federate | English | by treaty | Latin foedus, a treaty between parties that trust each other. Think of that when you follow the news from Washington.
    ~confederate = confederacy, confederation | English | joined by treaty | Latin confoederatus, joined by a treaty. In a magic show he’s the one sitting in the third row.
  *bīdaną | Proto-Germanic | to wait
    bīdan | Old English | to wait
      bide = biding | English | to wait | Old English bidan, to wait. By now the only thing anyone does it with is time.
    ābīdan | Old English | to wait for
      abide = abiding, abode | English | to wait for | Old English abidan, to wait it out, full of trust. The Dude does it, in a bathrobe.
!! define = finite, final, finish, confine | Latin finis, an end.
!! deify = deity, divine | Latin deus, a god.
!! fiddle | Probably from a Latin word for a joyful noise.
!! confetti | Italian for candy, from Latin conficere, to prepare.
!! identify = identity | Latin idem, the same.
! trust = true, truth, believe, belief, loyal, loyalty | That’s the meaning of the root, from other words.
! dare = challenge, rebel, resist, disobey, oppose, refuse | That’s what it means now, but they’re from other roots.

# lager
? The root is flat on its back. It’s {in a courtroom = law}, {in a dragon’s cave = lair ~ den}, {in a box with five new kittens = litter}, {in an accountant’s big book = ledger}, and {at the bottom of a wine barrel = lees}.
*legʰ- | PIE | to be flat on one’s back
  *legrą | Proto-Germanic | place to rest
    legar | Old High German | bed, camp
      Lager | German | storeroom
        ~lager = lagers | English | stored beer | German Lagerbier, beer for storing. Bavarian brewers put it down in a cold cave in spring, and in autumn it was better than when they’d left it.
        ~laager | English | camp | A camp inside a ring of ox wagons, in South Africa. Beer and wagons, and it’s the same German word.
    leger | Old English | bed
      lair = lairs | English | bed | Old English leger, anyone’s bed. Then only beasts and villains had one.
    belegeren | Dutch | to camp around
      ~beleaguer = beleaguered | English | to camp around | Dutch belegeren, to set up your camp all around a town, and wait.
  *ligjaną | Proto-Germanic | to rest flat
    licgan | Old English | to rest flat
      lie = lies, lying, lain, underlie | English | to rest flat
      ledger = ledgers | English | one that stays put | The book that always lay in the same place: first a big one in church, and then the one with the accounts.
  *lagjaną | Proto-Germanic | to put down
    lecgan | Old English | to put down
      lay = laid, lays, laying, layer, layers, layout, layoff | English | to put down | Old English lecgan, to put down. Hens do it, bricklayers do it, and grammar teachers wish you’d do it right.
      ledge = ledges | English | crossbar | Probably from the bar laid across a door or a gate. Then it was the edge of a cliff, and the place for the flowerpots.
  *lagą | Proto-Germanic | what’s put down
    lag | Old Norse | what’s put down
      ~law = laws, lawyer, outlaw, lawful, unlawful, lawless | English | what’s put down | Old Norse lag, what has been put down for good. The Vikings brought it, though that isn’t what they’re remembered for.
        ~bylaw = bylaws | English | town rules | The by is Norse for a town, as in Whitby and Grimsby. These are the rules for one town only.
      félagi | Old Norse | partner
        ~fellow = fellows, fellowship | English | partner in money | Old Norse felagi, someone who puts down money with you: a business partner. The first half meant cattle, and then cash.
  *lēgaz | Proto-Germanic | close to the ground
    lágr | Old Norse | close to the ground
      ~low = lower, lowest, below, lowly | English | close to the ground
  lectus | Latin | bed
    lit | Old French | bed
      ~litter = litters | English | bed | Latin lectus, a bed. A bed of straw, then the kittens born in it, and then the straw all over the floor.
      ~coverlet = coverlets | English | bed cover | French for “cover-bed”. The end only looks like the one in piglet.
  *legyā | Gaulish | sediment
    ~lees | English | what settles | What settles at the bottom of the barrel. It’s one of the few words that the Gauls have left us, and of course it’s about wine.
! lie | to say what isn’t so | Old English leogan, from another root. Poets have been grateful for the mix-up.
! lay | not a priest | Greek laos, the people: another word.
! low | what cows say | Old English hlowan, to moo: another word.
!! league = legion | Latin ligare, to tie, and legere, to choose.
!! lagoon = lake | Latin lacus, a pool.
!! delay = relay | Old French laier, to leave behind.
!! lawn | An old word for open land, from Celtic.
! legal = legislation, legitimate, illegal | It would fit so well, but Latin lex is usually given another root, about gathering.
! beer = ale, brew, hops, barley, pilsner, stout, cellar, bar, storage, foam | In the same glass, but not in the same family.
! bed = sleep, rest, couch, recline | That’s close to the meaning of the root, but from other words.

# flax
? The root folds and braids. It’s {in a partner in crime = accomplice}, {on a schoolgirl’s skirt = pleat}, {in a carpenter’s stack of thin boards = plywood}, and {on your phone = app}.
*pleḱ- | PIE | to braid, to fold
  *flahsą | Proto-Germanic | what’s braided
    fleax | Old English | what’s braided
      flax = flaxen | English | what’s braided | The plant that linen is made from. Its fibers are the color of blond hair, so hair can be flaxen. In a braid it’s back where it started.
  plectere | Latin | to braid
    ~plexus = plexuses | English | a braid | Latin for “a braid”: a net of nerves. The solar one is where a punch takes your breath away.
    complexus | Latin | braided together
      ~complex = complexity, complexes | English | braided together | Latin complexus, braided together. A psychologist can find one in anybody.
      ~complexion = complexions | English | mixture | How the four humors were braided together in you. Doctors read the mixture in your face, and in the end only the face was left.
    ~perplex = perplexed, perplexing, perplexity | English | tangled up | Latin perplexus, tangled all the way through.
  plicāre = plico | Latin | to fold
    pleit | Old French | a fold
      ~pleat = pleats, pleated | English | a fold
      ~plait = plaits, plaited | English | a fold | The same word as pleat. In a skirt it’s folded, and in hair it’s braided.
      ~plight | English | a fold | Anglo-Norman plit, a fold, and so the state you’re in. It turned into a bad state because an Old English word for danger was spelled just like it.
    plier | Old French | to bend
      ~ply = pliers, plywood, plies, pliable, pliant | English | to bend, a fold | Old French plier, to bend and to fold. It’s in pliers, in plywood, and in every roll of two-ply toilet paper.
    applicāre | Latin | to fold onto, to attach
      ~apply = application, app, apps, applicant, appliance, applied | English | to fold onto | Latin applicare, to fold onto. An application was cut down to an app when it had to fit onto a phone.
    explicāre | Latin | to unfold
      ~explicit = explicitly, explicate, inexplicable | English | unfolded | Latin for “unfolded”: nothing is left for you to imagine.
      ~exploit = exploits, exploitation | English | unfolding | Old French esploit, something unfolded: a success. The hero’s exploits are the noun, and what happens to the workers is the verb.
    implicāre | Latin | to fold in
      ~imply = implicit, implicate, implication, implied | English | to fold in | Latin implicare, to fold in. What you imply is tucked inside, and somebody has to unwrap it.
      ~employ = employee, employer, employment, unemployed | English | to fold in | Old French emploier, from Latin implicare, to fold in. An employee is, literally, someone who got involved.
    displicāre | Latin | to unfold
      ~display = displays, displayed | English | to unfold | Old French despleier, to unfold: first of all a flag.
        ~splay = splayed | English | to spread | It’s display with its head cut off. Toes do it, and so do new spies’ playing cards.
      ~deploy = deployed, deployment | English | to unfold | French déployer, to unfold: an army opens out like a map.
    complicāre | Latin | to fold together
      ~complicate = complicated, complication | English | to fold together
      ~accomplice = accomplices, complicit, complicity | English | folded together | “A complice” was someone folded in with you. Then the a got stuck to it, which is what happens to accomplices.
    replicāre | Latin | to fold back
      ~reply = replies, replied | English | to fold back | Latin replicare, to fold back. For most of history, you answered a letter on paper that had to be folded.
      ~replica = replicas, replicate | English | a repeat
    ~supplicate = suppliant, supplication | English | to beg
    ~supple = suppleness | English | bending | Latin supplex, begging on your knees, and probably from this root. The begging is over, but the knees still bend.
    ~duplicate = duplex, duplicity | English | folded in two | Latin duplicare, to fold in two. Duplicity is having a second face on the inside.
    ~multiply = multiple, multiplication, multiplex | English | manyfold
!! flex = flexible, reflex, reflect | It bends too, but Latin flectere has a root of its own.
!! comply = supply, complete, supplement, compliant | Latin plere, to fill.
!! play = player, playful | Old English plegan, to move about.
!! please = plea, pleasant | Latin placere, to please.
! fold = folder, manifold, twofold | That’s the meaning of the root, but the word is from another.
! linen = line, lingerie, lint, linseed | Latin linum is the same plant, and another root.
! braid = knot, weave, weaving, hair, rope, cloth, fiber, cotton, tangle | Close in meaning, but from other roots.

# fleet
? The root moves with the water. It’s {in a rich god under the ground = Pluto}, {on a doctor’s chest X-ray = pneumonia ~ tuberculosis}, {in a maker of arrows = fletcher}, and {in what the tide brings in after a shipwreck = flotsam}.
*plew- | PIE | to move on water
  *fleutaną | Proto-Germanic | to be carried by water
    flēot | Old English | ship
      fleet = fleets | English | ship | Old English fleot, a ship. London’s Fleet Street has it from a river, the Fleet, which is still there under the pavement.
    flēotan | Old English | to be carried by water
      fleeting = fleetingly | English | drifting by | Old English fleotan, to drift. A fleeting moment is one that you watch from the bank.
  *flutōną | Proto-Germanic | to be carried by water
    flotian | Old English | to rest on water
      float = floats, floating, floated, afloat | English | to rest on water
    floterian | Old English | to toss on the waves
      flutter = fluttering, flutters | English | to toss on the waves | Old English floterian, to be tossed about by the waves. Wings took it over in the Middle Ages, and hearts soon after.
    floter | Old French | to rest on water
      ~flotsam | English | what drifts | What drifts away from a wreck by itself. What the crew threw overboard is jetsam. The two had different owners, so lawyers cared.
    flota | Spanish | ships
      ~flotilla = flotillas | English | little ships | Spanish for a small group of ships. Ducks have them too.
  *flōaną | Proto-Germanic | to run, as water does
    flōwan | Old English | to run, as water does
      flow = flows, flowing, overflow, inflow | English | to run, as water does
    flōd | Old English | high water
      flood = floods, flooded, flooding | English | high water
  *fleuganą | Proto-Germanic | to move through the air
    flēogan | Old English | to move through the air
      fly = flies, flying, flew, flight, flights, butterfly | English | to move through the air | Old English fleogan. From the water into the air it’s one small step: a gull does both in one motion.
    flycge | Old English | ready for the air
      fledge = fledgling, fledged, fledglings | English | ready for the air | Old English flycge, with enough feathers to leave the nest. If you’re fully fledged, you can go.
    fleche | Old French | arrow
      ~fletcher = fletch, fletching | English | arrow maker | Old French fleche, an arrow, probably from the Franks’ word for something that goes through the air. Everyone named Fletcher had an ancestor who made them.
  pluvia | Latin | rain
    ~pluvial | English | of rain
    ~plover = plovers | English | rain bird | Perhaps from Latin pluvia, rain. What the bird has to do with it, nobody knows. Maybe it came with the autumn weather.
  pulmō | Latin | breathing organ
    ~pulmonary | English | of the lungs | Latin pulmo, a lung: the one organ that stays on top when it’s thrown into the water, as every butcher knows.
  πνεύμων = pneumon | Ancient Greek | breathing organ
    ~pneumonia | English | lung disease | Greek for a lung was pleumon, the one that stays on top of the water. Then it became pneumon, because it made people think of pneuma, breath.
  πλοῦτος = ploutos | Ancient Greek | riches, abundance
    ~Pluto = plutonium | English | the rich one | Greek Plouton, “the rich one”. It was bad luck to say Hades. And everything valuable is under the ground: seeds, silver, and in the end everybody.
    ~plutocrat = plutocracy, plutocratic | English | one who rules by riches | Greek ploutos, riches, which seems to have begun as something overflowing. A plutocrat has so much that he can rule with it.
! flee = fled | It’s what a bird does when you clap your hands. But the Gothic word began with thl-, so it’s from another root.
!! fluid = fluent, influence, influenza, flux, fluctuate, flush | Latin fluere means the same and sounds the same, and still it’s from another root. The dictionaries insist.
!! plumber = plumb, plunge, plummet | Latin plumbum, lead.
!! flute | Perhaps it only imitates the sound.
!! flat = flatter | From a root for broad and level.
! navy = ship, boat, armada, sail, sea, admiral, sailor, captain, harbor, naval | On the same water, but from other roots.
! water = river, wet, swim, rain, stream, tide, wave, drift | That’s the element, but they’re from other roots.
! fast = quick, swift, rapid, speed | A fleet runner is in this family. These aren’t.

# interest
? The root means to exist. It’s {in Gandhi’s kind of protest = satyagraha}, {in what you confess = sin}, {in a family of lions = pride}, and {in an old sign for good luck that will never be one again = swastika}.
*h₁es- | PIE | to exist
  esse = sum | Latin | to exist
    interesse | Latin | to be in between
      ~interest = interests, interested, interesting, disinterested | English | to be in between | Latin interest, “it makes a difference”. The bank’s kind was first the damages for paying late.
    praesēns | Latin | being there
      ~present = presence, represent, presently, representative, omnipresent | English | being there | Latin praesens, being there. The kind with a ribbon on it was put there, in front of someone.
    ~absent = absence, absentee | English | being away
    essentia | Latin | being
      ~essence = essential, essentially, quintessential | English | being | Cicero needed a word for Greek philosophy, so “being” got a noun. Now you can buy it in small bottles, with vanilla.
    ēns | Latin | being
      ~entity = entities | English | a being
    prōde | Late Latin | useful
      prud | Old French | brave
        ~proud = pride, proudly | English | brave | Old French prud, brave and good, from a Latin word for useful. The English met it in Norman knights, and decided it meant “stuck-up”.
        ~prowess | English | bravery | Old French proece, bravery. In French, un preux is still a knight without fear.
        ~prude = prudish, prudery | English | a fine woman | French prudefemme, a fine, honorable woman. It was a compliment for a long time.
      prou | Old French | profit
        ~improve = improvement, improved, improving | English | to turn a profit | Anglo-Norman emprouer, to turn a profit, usually out of land. You can still do it to a house.
  ὄντος = ontos | Ancient Greek | of being
    ~ontology = ontological | English | study of being | Greek for “the study of being”. It asks what there is. “Everything”, said the philosopher Quine, and then argued about it for forty years.
  *isti | Proto-Germanic | exists
    is | Old English | exists
      is = am, are | English | exists
  gēse | Old English | so be it
    yes = yeah | English | so be it | Old English gese, probably yea and si, “so be it”. It was the strong one, for when somebody had just said no.
  *sanþaz | Proto-Germanic | true
    sōþ | Old English | true
      sooth = soothsayer, forsooth | English | truth | Old English soth, true: what really exists. A soothsayer is supposed to say it.
      sōþian | Old English | to prove true
        soothe = soothing, soothed | English | to say it’s true | Old English sothian, to prove that something’s true. Then it was to agree with everything somebody said. Nothing calms people faster.
  *sundijō | Proto-Germanic | guilt
    synn | Old English | guilt
      sin = sins, sinful, sinner, sinners | English | guilt | Probably “the one it truly was”: the guilty one. The root is about being, so some would say that it comes with the job.
  sát = sat | Sanskrit | existing, true
    satī | Sanskrit | faithful wife
      ~suttee = sati | English | faithful wife | Sanskrit sati, a true and faithful wife. The British used it for the widow who burned with her husband, and in 1829 they banned it.
    satyá = satya | Sanskrit | truth
      ~satyagraha | English | holding on to truth | Sanskrit for “holding on to the truth”. Gandhi held a contest in his newspaper to find a name for his way of protesting, and then touched up the winner.
    sattva | Sanskrit | a being
      ~bodhisattva = bodhisattvas | English | being on the way | Sanskrit for “a being on the way to awakening”: one who could leave this world behind, and stays to help the others.
    svasti | Sanskrit | well-being
      ~swastika = swastikas | English | well-being | Sanskrit su, good, and asti, “it exists”: well-being. It had hung over doors in India for more than 2,000 years before 1920, and it still does.
! enter = interior, internal, intern, interval | That’s the in-between half of the word. Try the other half.
!! prudent = prudence, provide | Latin prudens, seeing ahead. It isn’t what makes a prig, and it’s from a root for seeing.
!! prove = approve, improvise, probable, probe | Latin probus, good and honest, from another root.
!! yesterday | Old English geostran. A German would hear Gestern in it.
!! arrest = rest, restaurant | Latin restare, to stay behind.
! exist = existence, exists | That’s the meaning of the root, but it’s built on Latin for standing.
! bank = money, loan, rate, curious, curiosity, hobby, debt, attention, bored, boring | That’s what it means, one way or the other, but they’re from other roots.

# gist
? The root throws. It’s {under a plane’s wing = jet}, {on a falcon’s leg = jess}, {on a beach after a storm = jetsam}, and {in a wild guess = conjecture}.
*(H)yeh₁- = ye | PIE | to throw
  iacere = iacio | Latin | to throw
    iacēre = iaceo | Latin | to be thrown down, to lie
      gist | Old French | it lies
        ~gist | English | it lies | Law French for “it lies”: this was the point on which a case lay. French gravestones still begin with ci-gît, “here lies”.
        ~joist = joists | English | one that lies | Old French giste. It’s the beam that lies there so that a floor can lie on it.
      adiacēns | Latin | lying close by
        ~adjacent = adjacency | English | lying close by
        aise | Old French | elbow room
          ~ease = easy, easily, disease, uneasy, easier | English | elbow room | Perhaps Latin adiacens, what lies close by: room for your elbows, and so comfort. With dis- in front, it’s the opposite.
    iactāre = iacto | Latin | to hurl
      jeter | French | to throw
        ~jet = jets | English | a throw | French jeter, to throw. For a few hundred years it was a fountain that threw water. Then it was an engine that threw fire.
        ~jetty = jetties | English | thrown out | French jetée, “thrown”: a wall of stones thrown out into the sea.
        ~jetsam = jettison | English | what’s thrown out | What a crew throws overboard to save the ship. If it drifts off by itself, it’s flotsam.
        ~jut = juts, jutting | English | to be thrown forward | It’s jet with another vowel: whatever sticks out has been thrown forward.
        ges | Old French | throws
          ~jess = jesses | English | throw strap | The leather strap on a falcon’s leg. The falconer holds on to it until the throw.
    ~project = projects, projection, projector, projectile | English | thrown forward | Latin proiectum, something thrown forward. The slides are, and the deadline is too.
    ~object = objects, objection, objective, objectionable | English | thrown in the way | Latin obiectum, what’s thrown in your way. You notice it, or you trip over it, or you stand up in court.
    ~subject = subjects, subjective, subjection | English | thrown under | Latin subiectus, thrown under: under a king, or under a microscope.
    ~reject = rejection, rejected, rejects | English | to throw back
    ~inject = injection, injections | English | to throw in
    ~eject = ejection, ejected | English | to throw out
    ~interject = interjection | English | to throw in between
    ~dejected = dejection | English | thrown down | Latin deiectus, thrown down. You can see it from across the street.
    ~abject | English | thrown away
    ~adjective = adjectives | English | thrown at | Latin for “thrown at”: at a noun, that is. Some writers throw too many.
    ~conjecture = conjectures, conjectural | English | thrown together | Latin coniectura, what you’ve thrown together from a few facts. In mathematics one can stay up in the air for 350 years.
    ~trajectory = trajectories | English | thrown across
  ἱέναι = hienai, iemi | Ancient Greek | to send, to throw
    καθετήρ = katheter | Ancient Greek | let down
      ~catheter = catheters | English | let down | Greek katheter, something let down inside. They’ve been doing it since Hippocrates, and he had no anesthetic.
    ἔνεμα = enema | Ancient Greek | sent in
      ~enema = enemas | English | sent in | Greek for “sent in”. The Egyptians were first: one court doctor had the title “shepherd of the king’s bottom”.
! jet | black stone | Greek gagates, the stone from the town of Gagai: another word.
!! jest = gesture, digest, suggest, congested | Latin gerere, to carry.
!! joust = just, justice, adjust | Latin iuxta, side by side, and ius, a right.
!! guest = host | From a root for strangers.
!! junction = join, joint, junta | Latin iungere, to join.
!! theme = thesis | Greek tithenai, to put.
! point = summary, essence, meaning, nub, core, idea, main, substance | That’s what it means, but they’re from other roots.
! throw = toss, fling, hurl, cast, pitch, ball | That’s the meaning of the root, from other words.

# corset
? The root has arms and legs. It’s {in a boardroom = corporation}, {in a morgue = corpse}, {on the wrist of a girl at the prom = corsage}, {over your belt = midriff}, and {in a small Irishman with a pot of gold = leprechaun ~ elf}.
*kʷrep- | PIE | flesh, shape
  corpus | Latin | flesh and bones
    cors | Old French | flesh and bones
      ~corset = corsets, corselet | English | little body | French for “little body”. In the Middle Ages it was a tight laced jacket, and men had them too.
      ~corsage = corsages | English | top of a dress | French for the top half of a dress. That’s where the flowers were pinned, and they took over the name.
      ~corpse = corpses, corse | English | body | Any body, until about 1700, even one that was still walking. The p was put in by people who knew Latin.
      ~corps | English | body of people | A body of people: soldiers, dancers or diplomats. It’s the French spelling, and half the letters are only there for show.
    corporāre | Latin | to give a body to
      ~corporation = corporations, corporate, incorporate, incorporated | English | made into a body | Latin corporare, to give something a body. In law it’s a person. It can own, sue and be sued, and it never has to die.
    ~corporal | English | of the body | As in corporal punishment. The soldier is another word: Italian caporale, from capo, a head.
    ~corporeal = incorporeal | English | having a body | What ghosts aren’t.
    ~corpulent = corpulence | English | full-bodied | Latin corpulentus, with plenty of body.
    ~corpuscle = corpuscles | English | little body | Latin for “little body”. You have about 25 trillion red ones, and each lives for four months.
    ~corpus = corpora | English | body of texts | Everything somebody wrote, as one body. In habeas corpus it’s a prisoner: “you shall have the body”, alive and in front of a judge.
    luchorpán | Old Irish | tiny man
      ~leprechaun = leprechauns | English | little body | Old Irish luchorpan, explained for centuries as lu, small, and corp, from Latin corpus. A newer idea is that monks made him out of Rome’s wolf priests, the Luperci.
  *hrefaz | Proto-Germanic | belly
    hrif | Old English | belly
      midriff = midriffs | English | mid-belly | Old English hrif, the belly, with a wall in the middle: the diaphragm. In the 1940s fashion found it and left it uncovered.
! corporal | a soldier | Italian caporale, from capo, a head: another word.
!! course = courier, current, corridor, corsair, concourse | Latin currere, to run.
!! corner = cornet, unicorn, corn | Latin cornu, a horn.
!! court = courtesy, courtyard, cohort | Latin cohors, a yard.
!! coral | Greek korallion, and before that nobody’s sure.
!! cork | Spanish or Arabic, from the tree. It floats, and has no family here.
! bra = lace, waist, dress, girdle, underwear, garter, breath, tight, fashion, hips | In the same drawer, but from other roots.
! body = flesh, torso, skeleton, figure, dead, chest | That’s the meaning of the root, from other words.

# molar
? The root grinds. It’s {in a stack of thin Russian pancakes = blini}, {on a gilded clock = ormolu}, {in a whirlpool off the coast of Norway = maelstrom}, and {in a hundred shops under one roof = mall}.
*melh₂- | PIE | to crush, to pulverize
  mola | Latin | turning stone
    molāris | Latin | for crushing
      ~molar = molars | English | crusher | Latin molaris, a stone for crushing grain. You have twelve, if you’ve kept your wisdom teeth.
    molīna | Late Latin | building with turning stones
      mylen | Old English | building with turning stones
        ~mill = mills, miller, milling, windmill, sawmill, treadmill | English | crushing grain | Late Latin molina. The Romans brought the machine north, and the word came along.
    immolāre | Latin | to sprinkle with flour
      ~immolate = immolation | English | to sprinkle with flour | Latin immolare, to sprinkle with salted flour. That was done to an animal before the sacrifice. What came next has taken over the word.
    ēmolumentum | Latin | pay for crushing grain
      ~emolument = emoluments | English | pay for crushing grain | Probably the share you left at the mill. The American Constitution won’t let a president accept one from a king.
    or moulu | French | crushed gold
      ~ormolu | English | crushed gold | French for “crushed gold”. It was mixed with mercury and burned onto bronze, for clocks and candlesticks. The clocks lived longer than the gilders.
  malleus | Latin | hammer
    maillet | Old French | wooden hammer
      ~mallet = mallets | English | wooden hammer | Latin malleus, a hammer, probably from the same crushing root. Judges, croquet players and cartoon mice use one.
    pallamaglio | Italian | ball and hammer
      ~mall = malls | English | ball and hammer | From pall-mall, a game with a ball and a wooden hammer. London played it on a lane called The Mall. When the game went out of fashion, people went there to stroll, and then to shop.
    ~maul = mauled, mauling | English | to hammer | Latin malleus, a hammer. First you did it with a tool. Now bears do it, and critics.
    ~malleable | English | can be hammered | Latin for “can be hammered”: said of gold, of copper, and of the very young.
  *melwą | Proto-Germanic | flour
    melu | Old English | flour
      meal = oatmeal, cornmeal, wholemeal, mealy | English | flour | As in oatmeal: grain that’s been crushed. The one at eight, noon and six is another word.
      mellow = mellows | English | soft | Perhaps soft like flour, and then like a ripe pear. People get there later, if at all.
  *muldō | Proto-Germanic | soil
    molde | Old English | soil
      mold = mould, molder, moldering | English | soil | Loose, crumbled earth, as in leaf mold. To molder is to be on the way there.
  malen | Dutch | to crush
    maalstroom | Dutch | crushing stream
      ~maelstrom = maelstroms | English | crushing stream | Dutch for “crushing stream”: a whirlpool off Norway. On old maps it could swallow whales. In real life there are boat trips.
  *mlinъ | Proto-Slavic | pancake
    блин = blin | Russian | pancake
      ~blini = blin, blinis | English | pancake | The Russian word used to be mlin, “what’s been crushed”, after the flour. They’re eaten by the stack in the last week before Lent.
      ~blintz = blintzes | English | little pancake | Yiddish blintse, a little one of the same, filled with cheese. It moved to New York around 1900 and never looked back.
  ἄμυλον = amylon | Ancient Greek | starch, “not crushed”
    ~amylase = amyl, amylose | English | starch splitter | Greek amylon, “not crushed”: starch, which was washed out of the grain without a stone. You have this enzyme in your spit. That’s why bread turns sweet if you chew it long enough.
! mold | a form for casting | Latin modulus, a small measure: another word.
! meal | breakfast, lunch or dinner | Old English mael, a fixed time: another word.
!! molecule = demolish, molest | From a Latin word for a heavy mass.
!! moral = morale, morals | Latin mores, customs.
!! melody | Greek melos, a song.
!! milk = emulsion | From a root for milking.
! tooth = teeth, dentist, jaw, chew, bite, gum, crown, dental, incisor, canine | In the same mouth, but from other roots.
! grind = crush, grinder, crumb, pepper, coffee | That’s the meaning of the root, from other words.

# sewer
? The root is wet. It’s {in a painter’s thick colors = gouache}, {in a jug on an old washstand = ewer ~ pitcher}, {in land with a shore all around it = island}, and {in the north of Europe = Scandinavia}.
*h₂ekʷeh₂ | PIE | water
  aqua | Latin | water
    *exaquāria | Vulgar Latin | drain
      seuwiere | Old French | drain of a pond
        ~sewer = sewers, sewage, sewerage | English | water out | Vulgar Latin exaquaria, “water out”. It had a clean start in life, as the overflow of a fishpond.
    aquārium | Latin | place for water
      ~aquarium = aquariums, aquaria | English | place for water | In Latin it was a place where cattle drank. In 1853 the London Zoo opened a house full of fish tanks, and a shorter word was needed than “aqua-vivarium”.
      ewer | Old French | jug
        ~ewer = ewers | English | jug for water | It’s the same Latin word as aquarium, with most of the letters poured out: a wide jug, for washing your hands before dinner.
    ~aquatic = aquatics | English | of water
    aquātiō | Latin | watering
      guazzo | Italian | puddle
        ~gouache | English | puddle | Italian guazzo, a puddle. The paint is thick, and it covers what’s under it, but it’s mixed with water all the same.
    acquerello | Italian | little water
      ~aquarelle = aquarelles | English | little water | Italian acquerello, “little water”: a painting in thin, clear colors. With this one, you can’t cover up a mistake.
    aquaeductus | Latin | water channel
      ~aqueduct = aqueducts | English | water leading | Latin for “water leading”. Rome had eleven of them. The longest came from 90 kilometers away, downhill all the way.
    aqua vītae | Latin | water of life
      ~aquavit | English | water of life | “Water of life”, said the doctors, in Latin, about strong alcohol. The Scandinavians kept the name, and add caraway.
    ~Aquarius | English | water carrier | Latin for the water carrier. The Babylonians already saw him up there, with a jar that never runs dry.
    ~aqua = aquamarine, aqueous | English | water
    ~aquifer = aquifers | English | water bearer
  *awjō | Proto-Germanic | land in the water
    īeg | Old English | land in the water
      island = islands, islander | English | land in the water | Old English iegland, “water land”. Nobody says the s, because it was never there. Scholars put it in, since they took the word for Latin.
      eyot = ait | English | little land in the water | Said like the number eight: a little one in the Thames. Oxford and Cambridge row past one every spring.
    *Skadinawjō | Proto-Germanic | dangerous land in the water
      Scandināvia | Latin | land in the north
        ~Scandinavia = Scandinavian, Scandinavians | English | dangerous land in the water | Probably “the dangerous land in the water”, after the sandbanks at its southern tip. The Romans had only heard of it, and thought the sea went all the way around.
!! isle = islet, insular, insulate, peninsula, isolate | Latin insula. It means exactly the same, and it’s no relation at all.
!! eagle = aquiline | Latin aquila, the eagle. The aqu- goes nowhere near a river.
!! equal = equator, equation | Latin aequus, level.
!! sew = seam, sewing | Old English seowian, to stitch.
! drain = pipe, gutter, water, waste, toilet, ditch, rat, river, canal, sea, tunnel, wet, swim | In the same neighborhood, but from other roots.

# end
? The root is a forehead. It’s {in a poker player’s first move = ante}, {in a clown’s tricks = antic}, {in your great-great-grandmother = ancestor}, {on the other side of the globe = Antipodes}, and {in an Indian philosophy = Vedanta}.
*h₂ent- | PIE | front, forehead
  *andijaz | Proto-Germanic | the far side
    ende | Old English | the far side
      end = ends, ending, endless, ended, weekend, endings | English | the far side | At first it was the edge that faces you from the other side: the far bank, the last hill. Books came later.
  ante | Latin | before, in front
    ~ante = antes, penny-ante | English | before | Latin for “before”: what you pay before you’ve seen your cards.
    antecessor | Latin | one who goes before
      ~ancestor = ancestors, ancestry, ancestral | English | one who went before | Latin antecessor, one who goes before. Two parents, four grandparents: 20 generations back, there are a million places at the table.
    ~anterior | English | farther in front
    antīquus | Latin | old
      ~antique = antiques, antiquity, antiquated | English | old
      antico | Italian | old
        ~antic = antics | English | old | Italian antico, old. Under Rome, diggers found Nero’s palace, its walls full of dancing monsters. “Antic” was their style, and then anyone who behaved like that.
    ancien | Old French | former, old
      ~ancient = ancients | English | from before | Late Latin anteanus, “from before”. The t at the back is a mistake that everybody made.
    *anteoculāris | Vulgar Latin | before the eyes
      ~antler = antlers | English | before the eyes | Probably “the one before the eyes”: at first it was only the lowest branch on a stag’s head.
    avant | French | before
      ~advance = advanced, advances, advancement | English | to move to the front | Old French avancer. The d was put in by scholars who thought they saw Latin ad in it. They were wrong, and it stayed.
      ~advantage = advantages, vantage, disadvantage, advantageous | English | being in front | French avantage, being in front. In tennis, it’s one point.
      ~vanguard = avant-garde | English | guard in front | French avant-garde, the soldiers who go first. Around 1900 the painters took it over, along with the manifestos.
  ἀντί = anti | Ancient Greek | against, facing
    ἀντίποδες = antipodes | Ancient Greek | feet against feet
      ~antipodes = antipodean | English | feet against feet | Greek for “feet against feet”: the people on the other side of the globe, standing sole to sole with us.
    ἀντίφωνος = antiphonos | Ancient Greek | sounding in reply
      ~anthem = anthems, antiphon | English | voices in reply | Greek antiphona, voices replying to voices: two halves of a choir, taking turns. Now a whole stadium does it at once, more or less in tune.
    ~antidote = antidotes | English | given against | Greek for “given against”. One king took a bit of every poison daily, just in case. When he wanted to poison himself, it didn’t work.
    ~antagonist = antagonize, antagonism, antagonistic | English | one who fights against
    ~antithesis | English | set against
  and- | Old English | against, facing
    andswaru | Old English | reply
      answer = answers, answered, answering | English | to swear against | Old English andswaru, swearing back: what you said under oath when somebody accused you.
    andlang | Old English | lengthwise
      along = alongside | English | facing lengthwise | Old English andlang, stretching the long way, as a path does beside a river.
  und | Old Norse | as far as
    ~until = unto | English | as far as | Old Norse und, “as far as”, and till, which means the same. So it says it twice, just to be sure.
  ánta = anta | Sanskrit | conclusion, edge
    vedānta | Sanskrit | conclusion of the Vedas
      ~Vedanta | English | conclusion of the Vedas | Sanskrit for “the end of the Vedas”: the last part of the old holy books, and then the philosophy that says you and the universe are one.
/ anti- | ἀντί | antipod*, anthem*, antiphon*, antidot*, antagon*, antithe*
/ ante- | ante | ante, antes, anterior*, antechamb*, antebellum, antecede*, antedate*, anteroom*
!! ant | Old English aemette, probably “the one that cuts off”.
!! amend = mend, emend | Latin menda, a mistake.
!! bend = send, lend, spend, blend | They rhyme, and that’s all.
!! entire = integer, intact | Latin integer, untouched.
!! auntie = aunt | Latin amita, your father’s sister.
! finish = final, stop, over, last, begin, start, close, conclude, death, tail, finale, die | That’s what it means now, or the opposite, but from other roots.
! front = forehead, face, before, brow, against | That’s the meaning of the root, from other words.

# thug
? The root covers things up. It’s {in a senator’s wardrobe = toga}, {on a bathroom wall = tile}, {on top of an old cottage = thatch}, {under a sailor’s feet = deck}, and {in a dinosaur with plates on its back = stegosaurus}.
*(s)teg- | PIE | to cover
  tegere | Latin | to cover
    ~toga = togas | English | what covers you | From Latin tegere, to cover. It was up to six meters of wool, without a single pin. A Roman who had to run for it had a problem.
      ~togs = tog | English | clothes | Thieves’ slang. Around 1600 a “togeman” was a cloak, probably Latin with a slang ending. A tog is also how the British measure a warm blanket.
    tēgula | Latin | piece of a roof
      ~tile = tiles, tiled, tiling | English | piece of a roof | Latin tegula. They were on roofs long before bathrooms. King Pyrrhus was stopped by one, thrown by an old woman from a house in Argos.
      ~tuile = tuiles | English | piece of a roof | A thin almond cookie, bent over a rolling pin while it’s hot. Then it looks like something from a French roof, and that’s its name.
    dētegere | Latin | to uncover
      ~detect = detects, detected, detection, detector, detecting | English | to uncover | Latin detegere, to uncover. At first you did it to a secret by telling it. Finding one out came later.
        detective = detectives | English | uncoverer | In 1842 London’s police tried eight men without uniforms. Dickens had them over for brandy and cigars, and wrote down everything they said.
    prōtegere | Latin | to cover in front
      ~protect = protects, protected, protection, protector, protective | English | to cover in front
      ~protégé = protege, protégée, protégés, proteges | English | one who’s covered | French for somebody under another person’s cover. It works well, until the day he paints better than his teacher.
    integere | Latin | to cover over
      ~integument = integuments, tegument | English | covering | A biologist’s word for whatever a body is wrapped in: skin, scales, shell or rind. Yours weighs about four kilos.
  στέγω = stego | Ancient Greek | to cover
    ~stegosaurus = stegosaur, stegosaurs, stegosauruses | English | roof lizard | Greek for “roof lizard”. In 1877 people thought that the plates lay flat along its back, like shingles.
    ~steganography | English | covered writing | Greek for “covered writing”. In Herodotus the message is tattooed on a man’s shaved head. Then everybody waits for his hair to grow.
  *þakjaną | Proto-Germanic | to cover
    þeccan | Old English | to cover
      thatch = thatched, thatching, thatcher | English | roof covering | Straw or reeds. It keeps out rain, and lets in sparks. London banned it after a fire in 1212, and had to ban it again.
    dekken | Middle Dutch | to cover
      ~deck = decks, decked, bedeck, bedecked | English | covering | Dutch for a roof. On a ship it was the roof over the cargo, before anyone thought of it as the floor under the crew.
  स्थगति = sthagati | Sanskrit | hides, covers
    ठग = thag | Hindi | swindler
      ~thug = thugs, thuggery, thuggish | English | swindler | Hindi thag, a swindler: probably one who covers up. The British used it for gangs who made friends with travelers, and strangled them. Queen Victoria couldn’t wait for a novel about one, and had the proofs sent.
!! tectonic = architect, architecture, technique, technology | Greek tekton, a carpenter.
!! tug = tow, team | A root for pulling.
!! tiger | Greek tigris, probably from Persian. It has its own covering.
!! toggle | A sailor’s pin, probably from the root of tug.
! roof = cover, hide, conceal, shell, skin, lid, blanket, hat, ceiling, veil | That’s what the root does, in other words.
! robber = gangster, criminal, crook, bully, gang, thief, steal, hoodlum, villain, violence, strangle | They would get along. But the root only covers things.

# floor
? The root is flat. It’s {in a concert hall = piano}, {on the open grassland of South Africa = veld}, {inside your hand = palm}, {on the map of Europe = Poland}, and {in a big Scottish family = clan ~ tribe}.
*pleh₂- | PIE | flat, to spread out
  *flōraz | Proto-Germanic | flat ground
    flōr | Old English | flat ground
      floor = floors, floored, flooring | English | flat ground | In London the first one is up a flight of stairs. In New York you’re already standing on it.
  *felþuz | Proto-Germanic | open land
    feld | Old English | open land
      field = fields, infield, outfield, afield | English | open land
    veld | Dutch | open land
      ~veld = veldt | English | open land | Dutch for open land. In South Africa it really is: grass as far as you can see, and at night, eyes.
    Feldspat | German | rock from open land
      ~feldspar = feldspars | English | rock from open land | German Feldspat, a rock farmers turned up with the plow. It makes up more than half of the Earth’s crust, so they didn’t have to look hard.
  plānus | Latin | flat
    ~plane = planes, planar | English | flat
    ~plain = plains | English | flat, clear
    ~plan = plans, planned, planning, planner | English | drawing on a flat sheet | A house, before it’s a house: drawn from above, on something flat. Most of the changes come when the walls are up.
    explānāre | Latin | to flatten out
      ~explain = explains, explained, explaining, explanation, explanatory | English | to flatten out | Latin explanare, to flatten out. You take something crumpled, and stroke it until it’s smooth.
    spianata | Italian | leveled ground
      ~esplanade = esplanades | English | leveled ground | First it was the strip in front of a fortress, kept bare so that nobody could creep up. When there were no more sieges, people strolled there.
    piano | Italian | flat, quiet
      ~piano = pianos, pianist, pianists, pianissimo | English | flat, quiet | Short for pianoforte, “quiet-loud”. The harpsichord could only do one. They kept the quiet half of the name, which surprises the neighbors.
    llano | Spanish | flat land
      ~llano = llanos | English | flat land | The grassland of Venezuela and Colombia. It’s so flat that for half of the year it’s a lake, and cowboys go by boat.
  planta | Latin | sole of the foot, shoot
    ~plant = plants, planted, planting, plantation, transplant, implant, planter | English | shoot | Latin planta, probably what you pressed into the ground with the flat of your foot.
    cland | Old Irish | offspring
      clann | Scottish Gaelic | offspring
        ~clan = clans, clansman, clansmen | English | offshoots | Latin planta, a shoot. Early Irish had no p, so it said cland: the children, all shoots of one family. The tartans came later, mostly from the shops.
    supplantāre | Latin | to trip up
      ~supplant = supplants, supplanted | English | to trip up | Latin supplantare, to put your foot under somebody else’s: a wrestler’s trick. It works from behind a desk, too.
  palma | Latin | flat of the hand
    ~palm = palms, palmetto, palmist | English | flat of the hand | First it was the hand, and then the tree, because the leaves look like a hand held open.
  *poľe | Proto-Slavic | open land
    Polanie | Polish | people of the open land
      ~Poland = Polish, Pole, Poles | English | land of the field people | Named after a tribe, the Polans, probably “people of the fields”. Flat land is lovely, unless your neighbors own armies.
!! polka = polkas | Czech, probably from pulka, a half: it’s danced in half steps.
!! flour = flower, floral, flourish | Latin flos, a blossom.
!! flood = flow, float, fleet | A root for running water.
!! applaud = explode, plausible, applause | Latin plaudere, to clap.
!! planet = planets, planetary | Greek for a wanderer. The rest of its family tree is dark.
! flat = plate, plateau, platter, level, smooth, even | That’s the meaning of the root, from others that are close to it.
! carpet = rug, wood, ceiling, wall, ground, room, house, basement, door, board, stairs, parquet | In the same room, but from other roots.

# trophy
? The root makes a turn. It’s {on a beach with coconuts = tropics}, {in a dog with a stick = retrieve}, {in a chest full of gold = trove ~ treasure, hoard}, {in a singer under a balcony = troubadour}, and {in the way the universe will end = entropy}.
*trep- | PIE | to turn
  τρέπω = trepo | Ancient Greek | to turn
    τροπή = trope | Ancient Greek | turn, flight
      τρόπαιον = tropaion | Ancient Greek | mark of a turning point
        ~trophy = trophies | English | where the enemy turned | Greek tropaion. On the spot where the enemy turned and ran, the winners hung his armor on a tree. Later it got handles, and a place on the shelf.
      τροπικός = tropikos | Ancient Greek | of the turn
        ~tropic = tropics, tropical, subtropical | English | of the turn | The line where the sun turns back in June or December. It’s a word from astronomy. The coconuts were an accident.
      ~entropy = entropic | English | turning inward | A German physicist made it from Greek in 1865: how much heat has turned to nothing useful. It explains the universe, and children’s rooms.
      ~heliotrope = heliotropes | English | turns to the sun | Greek for “turns to the sun”. It’s a purple flower that smells of vanilla and cherry pie, and then the color.
    τρόπος = tropos | Ancient Greek | turn, manner
      ~trope = tropes | English | turn of phrase | Greek for a turn: words turned away from their usual meaning. Now it’s also what a film does again and again, such as splitting up in a haunted house.
      *tropāre | Vulgar Latin | to make up tunes
        trover | Old French | to make up, to discover
          ~trove = troves | English | discovered | In law French, tresor trové was treasure somebody had found. The English took the second half for a thing of its own.
          ~retrieve = retrieves, retrieved, retriever, retrievers, retrieval | English | to discover again | Old French retrover. Hunters said it to a dog that had lost the scent: go back, and do it again.
          ~contrive = contrives, contrived, contrivance | English | to make up
        trobar | Occitan | to make up songs
          ~troubadour = troubadours | English | maker of songs | From the south of France, around 1100. Often he was a nobleman, and the lady was married, usually to his boss.
    Ἄτροπος = Atropos | Ancient Greek | not to be turned
      ~atropine | English | can’t be turned aside | Atropos, “she can’t be turned”, was the Fate with the scissors. It’s the poison of deadly nightshade. Eye doctors use a drop, to make your pupils wide.
!! atrophy = dystrophy, hypertrophy | Greek trophe, food: what isn’t fed gets thin.
!! troop = troupe, trooper | Old French, perhaps for a flock.
!! trouble = turbine, disturb, turbulent, turbid | Latin turba, a crowd in disorder.
!! trot = trotter | An old Germanic word for treading.
! trepidation = intrepid | Latin trepidus, alarmed. It may be from a root that sounds the same, for trembling.
! turn = twist, spin, bend, rotate, flee | That’s the meaning of the root, from other words.
! medal = cup, prize, win, winner, victory, champion, award, silver, gold, shelf, sport, contest, tournament | They go with it, but they’re from other roots.

# loud
? The root is all ears. It’s {in a strong man with twelve jobs = Hercules}, {in the two dots on a German u = umlaut}, {in 18 kings of France = Louis}, {in an Italian goodbye = ciao}, and {in a look that makes you cross the street = leer}.
*ḱlew- | PIE | to hear
  *hlūdaz | Proto-Germanic | well heard
    hlūd | Old English | well heard
      loud = louder, loudest, loudly, aloud, loudness | English | well heard | Not a matter of volume at first, but of whether anyone heard. Upstairs neighbors stand by the old meaning.
    Laut | German | sound
      ~umlaut = umlauts | English | sound shift | “Sound around”: one vowel leans toward the next, as in foot and feet. Jacob Grimm spread the word, between fairy tales. Heavy metal bands use the dots for decoration.
      ~ablaut | English | sound change | “Sound off”: sing, sang, sung. Jacob Grimm gave it to grammar. Children take it further, with bring, brang, brung.
  hlysnan | Old English | to hear
    listen = listens, listened, listening, listener, listeners | English | to hear | Old English hlysnan. The t crept in from another word. It has never made a sound, and here that’s only polite.
  *hleuzą | Proto-Germanic | ear, cheek
    hlēor | Old English | cheek
      leer = leers, leered, leering | English | over the cheek | Old English hleor, the cheek, the part next to the ear. Probably it’s a look at somebody over your own cheek.
  *Hlūdawīgaz | Proto-Germanic | famous in battle
    Louis | French | famous in battle
      ~Louis = Ludwig, Louise, Lewis, Aloysius | English | famous in battle | Eighteen kings of France had it. One was the Sun, one lost his head, and one was the Fat, but his friends probably didn’t say so.
        ~Louisiana | English | the king’s land | Named for number XIV, who never saw it. In 1803 Napoleon sold it for about three cents an acre. It was nearly a quarter of today’s United States.
  Chlothar | Frankish | famous army
    ~Lothario = Lotharios | English | famous army | A seducer in an English play of 1703. His name is as old as the Franks and means “famous army”, which is how he saw himself.
  κλέος = kleos | Ancient Greek | what’s heard of you, fame
    ~Hercules = Herculean, Heracles | English | Hera’s fame | Greek for “the fame of Hera”: his stepmother, who put two snakes in his cradle. Perhaps his parents hoped that it would calm her.
    ~Cleopatra | English | her father’s fame | Greek for “her father’s fame”. The one you’re thinking of was the seventh. Nobody asks about the other six.
    ~Clio | English | she who makes famous | The Muse of history, “she who makes famous”. She has eight sisters, and a small French car.
  *slovo | Proto-Slavic | word
    *slověninъ | Proto-Slavic | one who has our words
      sclavus | Medieval Latin | captive from the east
        ~Slav = Slavs, Slavic, Slavonic | English | people of the word | Probably “people of the word”: the ones you can talk to. The Germans next door were called nemtsi, “the mute ones”.
        ~slave = slaves, slavery, enslave, enslaved, slavish | English | captive from the east | So many Slavs were captured and sold in the Middle Ages that their name was used for anyone who had been.
        ciao | Italian | your servant
          ~ciao | English | your servant | Venetian s-ciao, “I’m your slave”. It was very polite. Now you can say it to a cat.
!! cloud = clod, clot | Old English clud, a rock.
!! clown | Perhaps from a word for a lump: a clumsy man from the country.
!! lute = lutenist | Arabic al-ud, “the wood”.
!! clear = clarity, claim, clarify, clarinet | Latin clamare, to call out. That’s for the mouth, not for the ear.
!! lout | Probably from an old word for bowing down.
! noise = sound, volume, shout, scream, noisy, quiet, silent, music, ear, deafening, hear, yell | That’s what the root picks up, in other words.
! famous = fame, glory, renown, celebrity | That’s one of its meanings, but from other roots.

# parade
? The root gets things ready. It’s {in an emergency exit from a plane = parachute}, {in a palace full of purple = emperor}, {in what a fencer does = parry}, {in every family = parent}, and {in a snake = viper}.
*perh₃- | PIE | to bring forth, to provide
  parāre | Latin | to make ready
    parer | French | to make ready, to dress up
      ~parade = parades, paraded, parading | English | show of readiness | A row of men and horses to show the king they were ready. The elephants and the giant balloons came later.
      ~pare = pares, pared, paring | English | to make ready | To get something ready, by taking a little off: first a hoof, then an apple, and in the end a budget.
    ~prepare = prepares, prepared, preparing, preparation | English | to make ready beforehand
    ~repair = repairs, repaired, repairing, reparation, reparations | English | to make ready again
    ~separate = separates, separated, separation, several, sever, severed | English | to put apart
    ~apparatus = apparatuses | English | things made ready | Latin for equipment. In a gym it’s the thing you’re afraid of, and in a laboratory it’s what you broke.
    apareillier | Old French | to fit out
      ~apparel | English | what you’re fitted out with | It was for ships as well as for knights. Now it’s a word for clothes on the door of a shop that would rather not say “clothes”.
    imperāre | Latin | to command
      ~emperor = emperors, empress | English | commander | Latin imperator, a title that soldiers shouted at a general who had won. Augustus liked it so much that he took it as his first name.
      ~empire = empires, imperial, imperious | English | command
      ~imperative = imperatives | English | of command | The verb form for commands. “Stop!”, “Eat!”, “Forgive me!” It’s the only one that a dog understands.
    emparer | Old French | to fortify
      ~rampart = ramparts | English | fortification | French rempart, a bank of earth against cannons. In the American anthem, it’s what they watch the flag over, all night.
    parare | Italian | to ward off
      ~parry = parries, parried, parrying | English | to ward off | Italian parare, to be ready for a blow. With a sword you have a fifth of a second. With a remark, you usually think of it on the stairs.
      ~parasol = parasols | English | wards off the sun | Italian for “wards off the sun”. In Rome and in China it was a sign of rank: somebody else had to hold it.
      ~parachute = parachutes, parachutist | English | wards off a fall | French, from the 1780s: “wards off a fall”. A balloonist tried one out on a dog, and the dog did well.
      ~parapet = parapets | English | guards the chest | Italian parapetto, a wall that comes up to your chest. If it only comes up to your knees, it’s for the pigeons.
  parere | Latin | to bring forth, to give birth
    ~parent = parents, parental, parenting, parenthood | English | one who brings forth | Latin parens. Mothers did the work, and fathers got the same word.
    ~postpartum | English | after birth
    reperīre | Latin | to bring forth again, to discover
      ~repertoire = repertoires, repertory | English | inventory | Latin repertorium, a list where you can find things. Everybody’s uncle has one, with three jokes in it.
    ~pauper = paupers, poor, poverty, impoverish, impoverished | English | bringing forth little | Probably “one who brings forth little”: first a field that didn’t yield, and then the family that lived on it.
    vīpera | Latin | live-bearing snake
      ~viper = vipers | English | gives birth to live young | Probably Latin vivipera, “gives birth to live young”. Other snakes lay eggs. The Romans believed that the little ones chewed their way out.
!! paradox = parallel, parable, parasite, paragraph, paranoid | Greek para, beside.
!! paradise | Old Persian, a garden with a wall around it.
!! pair = peer, compare, par, umpire | Latin par, equal.
!! parrot | Perhaps from the French name Pierre, for no reason a bird would accept.
!! spare = sparing | Old English sparian, to leave unharmed.
! march = marching, band, drum, float, street, soldiers, flag, costume, crowd, trumpet, uniform, show, procession, carnival | They’re in the same street, but from other roots.
! ready = produce, provide, bear, birth, supply | That’s the meaning of the root, from other words.

# neon
? The root is fresh. It’s {in the home town of pizza = Naples}, {at the dentist’s = Novocain}, {in a convent = novice}, {in a very old skull from a German valley = Neanderthal}, and {in a star that blew up = nova}.
*néwos | PIE | recent
  νέος = neos | Ancient Greek | recent
    ~neon | English | recent | Found in London in 1898, in liquid air. William Ramsay’s 13-year-old son wanted a Latin name. His father liked the idea, and did it in Greek.
    Νεάπολις = Neapolis | Ancient Greek | recent city
      ~Naples = Neapolitan, Neapolitans | English | recent city | Greek settlers called it Neapolis, because there was an older town next door. That was about 2,500 years ago.
    Neander | German | Neumann in Greek
      ~Neanderthal = Neanderthals, Neandertal | English | valley of the recent man | A valley named for a pastor, Neander, whose family had put their name, Neumann, into Greek. In 1856 workers there dug up a man who was anything but.
    ~neophyte = neophytes | English | freshly planted | Greek for “freshly planted”: somebody just baptized. He still has soil on him.
  novus | Latin | recent
    ~nova = novas, supernova, supernovas | English | recent star | Short for nova stella. In 1572 Tycho Brahe saw a star where there had been none. It wasn’t young at all. It was an old one, exploding.
    ~novice = novices, novitiate | English | recent arrival | Latin novicius. In Rome it was a slave who had only just been bought. Later, it was a nun in her first year.
    ~Novocain = novocaine | English | recent cocaine | From 1905. Dentists had been using cocaine, which had its fans among the dentists. The replacement took its name from it, but not the parties.
    novellus | Latin | young, fresh
      ~novel = novels, novelist, novelists, novella, novellas | English | fresh little thing | Italian novella: a bit of gossip, then a short tale, and in the end 900 pages by a Russian.
      ~novelty = novelties | English | freshness
    ~innovate = innovates, innovation, innovative, innovator, renovate, renovation | English | to make fresh | In 1548 you could be imprisoned for it in England: it meant changing the prayers. Now it’s on every company’s wall.
    nouveau | French | recent
      ~nouveau = nouveau riche, art nouveau | English | recent
  *niwjaz | Proto-Germanic | recent
    nīwe | Old English | recent
      new = newer, newest, newly, news, newspaper, renew, renewal, anew, newborn | English | recent | The one with an s is a loan from French: nouvelles, “fresh things”. Compass points have nothing to do with it.
  nū | Old English | at this moment
    now = nowadays | English | at this moment | Probably a small cousin. By the time you’ve read this, it’s another one.
  *novъ | Proto-Slavic | recent
    Новгород = Novgorod | Russian | recent town
      ~Novgorod | English | recent town | It was a recent town in the ninth century, and nobody has changed the sign. It’s one of the oldest in Russia.
!! noon = nones | Latin nona hora, the ninth hour. It used to be three in the afternoon.
!! nine = ninety, novena, November | Some people think that they counted on their fingers in fours, and then started afresh. Nobody can prove it.
!! newt | An ewt. The n jumped over from “an”.
!! know = noble, notice, notion | A root for being acquainted.
!! Napoleon | An old name, probably Germanic. The Italians heard a lion in it.
! light = sign, lamp, glow, bright, tube, bar, gas, electric, color, shine, argon, helium, xenon, krypton | In the same window, but from other roots.
! fresh = young, modern, recent, latest, begin, original | That’s the meaning of the root, from other words.

# hectic
? The root holds on tight. It’s {in a building with a bell = school}, {in the best fighter of Troy = Hector}, {in an artist’s notebook = sketch}, {in the guard of a harem = eunuch}, and {in millions of years = epoch}.
*seǵʰ- | PIE | to hold
  ἔχω = ekho | Ancient Greek | to hold, to have
    ἑκτικός = hektikos | Ancient Greek | held by habit
      ~hectic | English | held by habit | A hectic fever was one that held on: that of tuberculosis, with red cheeks and shining eyes. Around 1900 the doctors lost the word to people with calendars.
    ~Hector = hectoring, hectored, hectors | English | holds fast | “He holds fast”, and he did, for ten years. In the 1650s some London street bullies borrowed his name, and since then it’s also a verb.
    σχολή = skhole | Ancient Greek | holding back, leisure
      ~school = schools, schooling, scholar, scholars, scholarly, scholastic, scholarship | English | leisure | Greek for leisure. When you didn’t have to work, you could finally discuss triangles. Tell that to someone who’s 12.
    σχῆμα = skhema | Ancient Greek | how a thing holds itself
      ~scheme = schemes, scheming, schemer, schematic, schema | English | how a thing holds itself | Greek for shape. It became a diagram, then a plan, and then a plan that you don’t tell the others about.
    σχέδιος = skhedios | Ancient Greek | done offhand
      schizzo | Italian | quick drawing
        ~sketch = sketches, sketched, sketchy, sketching | English | done offhand | Italian schizzo, from Greek for something done on the spot. Leonardo left thousands, and about twenty paintings.
    ἐποχή = epokhe | Ancient Greek | holding still
      ~epoch = epochs, epochal | English | holding still | Greek for a stop: a fixed point in the sky, from which you count. Geologists let it grow to a few million years.
    εὐνοῦχος = eunoukhos | Ancient Greek | keeper of the bed
      ~eunuch = eunuchs | English | keeper of the bed | Greek for “keeper of the bed”. The sultan wanted a man at the door who wouldn’t come in. One of them, Zheng He, commanded China’s largest fleet.
    κάθεξις = kathexis | Ancient Greek | holding on to
      ~cathexis = cathexes, cathect | English | holding on to | Freud’s German word was plain: Besetzung, “occupation”. His translator reached for Greek. It’s the energy you put into a person, a cause, or a team that always loses.
    ἴσχω = iskho | Ancient Greek | to hold back
      ~ischemia = ischemic, ischaemia | English | blood held back | Greek for “blood held back”. It’s what goes wrong in a heart attack. When your foot falls asleep, it’s mostly a pinched nerve.
    ~cachexia = cachectic | English | bad condition
  *segaz | Proto-Germanic | victory, what you hold at the end
    ~Siegfried = Sigurd, Sigmund, Sigrid | English | victory and peace | German for “victory” and “peace”. He bathed in dragon’s blood, and nothing could hurt him, apart from one spot where a leaf had been.
!! hectare = hecatomb, hectogram | Greek hekaton, a hundred.
!! schedule = schedules | Latin schedula, a little strip of paper.
!! echo = echoes | Greek for a ringing sound: almost the same letters, and another word.
!! schism = schizophrenia, scissors | Greek skhizein, to split.
!! synecdoche | Greek dekhesthai, to receive. It means a part for the whole, as in “all hands on deck”.
! busy = rush, hurry, stress, fast, frantic, chaos, chaotic, crazy, frenzied, fever, traffic, crowded, deadline | That’s what it means now, but from other roots.
! hold = grip, grab, keep, have, own, grasp | That’s the meaning of the root, from other words.

# jail
? The root is hollow. It’s {where a parrot lives = cage}, {on a pond with ducks = decoy}, {in a mild gray sky = cumulus}, {on the bread that some people can’t eat = celiac}, and {in the alphabet on a Moscow street sign = Cyrillic}.
*ḱewh₁- | PIE | to swell, to be hollow
  cavus | Latin | hollow
    cavea | Latin | hollow place, pen
      ~cage = cages, caged | English | pen | Latin cavea. In Rome it was for lions, and also for the public: the seats in a theater had the same name.
      kooi | Dutch | pen for ducks
        ~decoy = decoys | English | the pen | Dutch de kooi, “the pen”: a pond with nets, and a tame duck to bring in the wild ones. The English word swallowed the “the”, and then the duck.
      caveola | Late Latin | little pen
        gaiole | Old French | little pen
          ~jail = jails, jailed, jailer, gaol, jailbird | English | little pen | It came from France twice, in two dialects, and the British couldn’t decide. So they wrote gaol, and said the other one.
          ~cajole = cajoles, cajoled, cajoling | English | to sing in a pen | French cajoler: probably to chatter like a jay that wants to get out. If you do it well, somebody opens the door.
      gabbione | Italian | big pen
        ~gabion = gabions | English | big pen | A big basket full of earth, to hide behind when there are cannons. Now it’s made of wire, full of stones, and holds up the side of a highway.
    ~cave = caves, cavern, caverns, cavernous | English | hollow
    ~cavity = cavities | English | hollow | Between two teeth, it’s a small one. To your tongue it’s the Grand Canyon.
    ~excavate = excavates, excavated, excavation, excavator | English | to hollow out
    ~concave = concavity | English | hollow
    cava | Spanish | cellar
      ~cava | English | cellar | Spanish for a cellar. It’s made like the French one with the corks, and it was called that too, until the French went to court.
  κοῖλος = koilos | Ancient Greek | hollow
    κοιλία = koilia | Ancient Greek | belly
      ~celiac = coeliac | English | of the belly | Greek koilia, the belly. A Dutch doctor saw in the hungry winter of 1944 that these children got better. There was no bread.
  cumulus | Latin | heap
    ~cumulus | English | heap | Latin for a heap. One of those white woolly ones can weigh 500 tons. An amateur, a London pharmacist, gave the clouds their names in 1802.
    ~accumulate = accumulates, accumulated, accumulation, cumulative | English | to heap up
  κύριος = kyrios | Ancient Greek | strong man, lord
    κυριακόν = kyriakon | Ancient Greek | the lord’s house
      ċiriċe | Old English | the lord’s house
        ~church = churches, kirk, churchyard | English | the lord’s house | Greek kyriakon, “the lord’s”. A lord was one who was swollen with strength. Goths probably carried it north, long before most of their neighbors had one.
    Κύριλλος = Kyrillos | Ancient Greek | the lord’s man
      ~Cyrillic = Cyril | English | the lord’s man | Saint Cyril made an alphabet for the Slavs. It wasn’t this one. His pupils made this one, more like Greek, and gave him the credit.
    ~Kyrie | English | O lord
!! alcove | Arabic al-qubba, the vault. That’s exactly the idea, and it’s no relation.
!! caveat = caution, cautious | Latin cavere, to be careful.
!! caviar | Persian or Turkish, probably from a word for egg.
!! cavalry = cavalier, chivalry, cavalcade | Latin caballus, a horse.
!! hole = hollow, hell, hull | A root for covering. It means almost the same, and it’s no relation.
! prison = cell, bars, prisoner, lock, key, guard, crime, criminal, sentence, inmate, police, arrest, dungeon, cop | In the same building, but from other roots.
! vault = arch, swell, empty, hollowed, pit, tunnel, cellar | That’s the meaning of the root, from other words.

# oriole
? The root gets up early. It’s {in a Sunday with painted eggs = Easter}, {in a city nobody ever found = El Dorado}, {in the green lights over Norway = aurora}, {in Vienna = Austria}, and {in the land of the kangaroo = Australia}.
*h₂ews- | PIE | to shine, to dawn
  aurum | Latin | the metal that shines
    aureolus | Latin | small and shining
      oriol | Old French | yellow bird
        ~oriole = orioles | English | the shining one | Latin aureolus, for its yellow feathers. The American bird isn’t even related. Homesick settlers saw the color, and that was enough.
      ~aureole = aureoles, aureola | English | shining crown | Latin aureola corona. Painters put one around a saint. The moon has one, too, on a night with thin clouds.
    ~auric = aureate, auriferous | English | of the metal that shines
    auriflamma | Medieval Latin | shining flame
      ~oriflamme | English | shining flame | A red silk flag that the kings of France took to war. As long as it was up, they took no prisoners. At Agincourt it was up, and it was lost.
    dorado | Spanish | covered with it
      ~Eldorado = El Dorado, dorado | English | the man covered with it | It wasn’t a city at first, but a man: a chief who powdered himself with gold dust and then jumped into a lake. People drained the lake, too.
  aurōra | Latin | first light
    ~aurora = auroras, aurora borealis | English | first light | The Roman goddess of the morning. She asked Zeus to let her lover live forever, and forgot to ask for “young”.
  auster | Latin | south wind
    ~Australia = Australian, Australians, austral | English | southern land | It was on the maps for centuries, as Terra Australis, the southern land, before any mapmaker had seen it. They’d thought the globe needed a counterweight.
    ~Australopithecus | English | southern ape | “Southern ape”, from a small skull found in South Africa in 1924. The famous one from Ethiopia was named after a Beatles song at the camp.
  *austrą | Proto-Germanic | where it gets light
    ēast | Old English | where it gets light
      east = eastern, eastward, easterly, easterner | English | where it gets light | The side where it gets light. For thousands of years maps had it at the top, so you had to orient them.
    Ōstarrīhhi | Old High German | realm where it gets light
      ~Austria = Austrian, Austrians | English | realm toward the sunrise | German Österreich, the realm at the sunrise end of Bavaria. Souvenir shops in Vienna sell a T-shirt that says there are no kangaroos.
    ~Ostrogoth = Ostrogoths, Ostrogothic | English | Goth toward the sunrise | The other half were the Visigoths. This half ruled Italy for 60 years, from Ravenna, and left it some of its best mosaics.
  *Austrǭ | Proto-Germanic | goddess of the morning
    Ēastre | Old English | goddess of the morning
      Easter = Easters | English | goddess of the morning | After a goddess of the spring, says Bede, a monk from around 725. Nobody else ever mentions her. The rabbit isn’t in Bede.
  ἠώς = eos | Ancient Greek | first light
    ~Eocene | English | first light of the recent | It began 56 million years ago. There were palms in Alaska, and horses the size of a fox.
!! orient = origin, original, oriental, orientation | Latin oriri, to rise. It means nearly the same, and it’s no relation.
!! orange | Persian narang. The n fell off on the way.
!! aural = auricle | Latin auris, an ear.
!! aura | Greek for a breeze.
!! austere = austerity | Greek austeros, dry and bitter.
! bird = robin, feather, nest, wing, sing, song, yellow, baseball, Baltimore, canary, finch, fly, egg | On the same branch, but from other roots.
! dawn = sunrise, morning, sun, shine, gold, glow, light, day, south | That’s the meaning of the root, from other words.

# wield
? The root is in charge. It’s {in a paper heart in February = valentine}, {in the last stop of the Trans-Siberian train = Vladivostok}, {in a farewell speech at school = valedictorian}, {in a wireless headphone = Harold}, and {in a duck = Donald}.
*h₂welh₁- | PIE | to be strong, to rule
  *waldaną | Proto-Germanic | to rule
    wealdan | Old English | to rule
      wield = wields, wielded, wielding | English | to rule | Old English wealdan, to rule. Kings did it to countries. These days you do it to an ax, a pen, or a spatula.
        unwieldy | English | hard to rule | What nobody can rule: a mattress on a spiral staircase.
    *harjawaldaz | Proto-Germanic | army ruler
      *heriwald | Frankish | army ruler
        ~herald = heralds, heralded, heraldry, heraldic | English | army ruler | Frankish for “army ruler”. By the time of the tournaments he only announced the knights. But he knew everybody’s coat of arms by heart.
      Haraldr | Old Norse | army ruler
        ~Harold = Harald | English | army ruler | King Harald of Denmark had a bad tooth, and was called Bluetooth. A thousand years later, engineers gave his nickname to your headphones.
    Waltheri | Old High German | ruler of the army
      ~Walter = Walther | English | ruler of the army | “Ruler of the army”. It’s Harold back to front: the same two pieces, in the other order.
  valēre | Latin | to be strong
    ~valid = validity, validate, invalid | English | strong
    ~valor = valiant, valorous | English | strength
    ~valence = valency, valences, covalent | English | strength | How many hands an atom has to hold others with. Carbon has four, and that’s why there are pears, plastic and people.
    ~value = values, valued, valuable, evaluate, valuation, devalue, undervalue | English | worth
    ~avail = available, availability, unavailing | English | to be of worth
    valedīcere | Latin | to say ‘be strong’
      ~valedictorian = valedictorians, valediction, valedictory | English | one who says goodbye | Romans said vale, “be strong”, when they left. At an American school the best student gets to say it for ten minutes, and mentions the future.
    Valentīnus | Latin | strong man
      ~valentine = valentines | English | strong man | A Roman priest, or perhaps two. Nobody connected him with love until Chaucer, who wrote that on his day the birds choose their mates.
    Valentia | Latin | strength
      ~Valencia | English | strength | Romans founded it in Spain, for old soldiers, and called it “Strength”. The oranges and the paella arrived much later.
    ~prevail = prevails, prevailed, prevailing, prevalent, prevalence | English | to be stronger
    ~convalesce = convalescent, convalescence | English | to grow strong | Latin for growing strong. It used to take months, by the sea, with a blanket over your knees and somebody else’s novel.
    ~ambivalent = ambivalence | English | strong on both sides | Made up around 1910 by a Swiss psychiatrist: two feelings, equally strong. You can watch it in anyone who’s reading a menu.
  *volděti | Proto-Slavic | to rule
    Владивосток = Vladivostok | Russian | rule the east
      ~Vladivostok | English | rule the east | Russian for “rule the east”. It’s seven time zones from Moscow, and a week by train.
    ~Vladimir | English | great ruler
  *Dumnowalos | Proto-Celtic | world ruler
    Domhnall | Scottish Gaelic | world ruler
      ~Donald | English | world ruler | Gaelic for “ruler of the world”. Several Scottish kings had it, and so does a duck.
!! valet = varlet | Gaulish for a young man who serves.
!! wild = wilderness, bewilder | Old English wilde, untamed: nobody’s in charge there.
!! valley = vale, avalanche | Latin vallis, a dip in the land.
!! weld = welding, welder | An old word for boiling, which the iron nearly does.
!! wallet | Nobody knows. It was a pilgrim’s bag before it was a man’s.
! sword = ax, axe, weapon, knife, hammer, tool, handle, hold, use, brandish, spear, wave | In the same hand, but from other roots.
! rule = power, strong, strength, king, govern, control, reign, ruler, leader, command | That’s the meaning of the root, from other words.

# rodeo
? The root goes in circles. It’s {on a cowboy’s heels = rowel}, {in a casino in Monte Carlo = roulette}, {in what an actor learns by heart = role}, {in Jane Austen’s carriages = barouche}, and {under a big dome in Rome = rotunda}.
*Hreth₂- | PIE | to run, to roll
  rota | Latin | wheel
    rodear | Spanish | to go around
      ~rodeo = rodeos | English | going around | Spanish for riding around the cattle, once a year, to bring them in and count them. All the neighbors came to help, so somebody had to show off.
    rotula | Latin | little wheel
      rolle | Old French | little wheel of parchment
        ~roll = rolls, rolled, rolling, roller, enroll, enrollment, unroll | English | little wheel | Latin rotulus, a little wheel: a long parchment, wound up, with a list of names. That’s what a teacher calls in the morning.
        rôle | French | little wheel of paper
          ~role = roles | English | little wheel of paper | French actors had it on a stick: only their own lines, and the last words of everyone else’s. So you had to listen.
        contreroller | Old French | to check against a copy
          ~control = controls, controlled, controlling, controller, uncontrollable | English | to check against a copy | It began as bookkeeping: contre-rolle, a second list to hold against the first one. The remote came later.
          ~comptroller = comptrollers | English | keeper of the copy | Somebody around 1500 thought that it came from French compte, an account. It doesn’t. The mistake is still on the door, and the mpt isn’t said.
    rotella | Late Latin | little wheel
      roele | Old French | little wheel
        ~rowel = rowels | English | little wheel | The spiked wheel on a spur. In a western, it’s what you hear before you see the man.
        roulette | French | little wheel
          ~roulette | English | little wheel | French for “little wheel”. Add up all the numbers on it, and you get 666. Nobody in Monte Carlo has ever minded.
    rotundus | Latin | like a wheel
      ~rotund = rotundity, orotund | English | like a wheel
      ~rotunda = rotundas | English | like a wheel | The Pantheon in Rome is one. It’s as high as it’s wide, so that a ball of 43 meters would just fit in.
      reont | Old French | like a wheel
        ~round = rounds, rounded, rounding, roundabout | English | like a wheel
        rondeau | French | tune that comes back
          ~rondo = rondeau, rondel, roundel, roundelay, rondos | English | tune that comes back | The tune goes away for a while and comes back, and does it again. Mozart’s Turkish March is one, as every piano teacher knows.
    ~rotate = rotates, rotated, rotating, rotation, rotary, rotor | English | to turn like a wheel
    *birotium | Late Latin | two-wheeler
      Barutsche | German | two-wheeler
        ~barouche = barouches | English | two-wheeler | “Two-wheeler” in Latin. By the time the English had it, it had four. In Jane Austen, people who own one manage to mention it.
!! surround = abundant, undulate | Latin superundare, to overflow. The spelling was changed by people who saw a circle in it.
!! road = ride, raid | Old English ridan, to sit on a horse.
!! rotisserie = roast | Old French rostir, to cook over a fire. The wheel is an accident.
!! rot = rotten | Old Norse rotinn, gone bad.
! scroll = shred, escrow | From a root for cutting: it was a strip of parchment. Only its ending was changed, to match its neighbors here.
! cowboy = bull, horse, saddle, lasso, ranch, cattle, spur, spurs, bronco, boots, hat, calf, cow, rope | In the same dust, but from other roots.
! wheel = circle, turn, spin, ring, cart, cycle, circus, bicycle, chariot | That’s what the root does, in other words.

# thyme
? The root goes up in smoke. It’s {in a little bottle from Paris = perfume}, {on Mona Lisa’s mouth = sfumato}, {in a pot of crawfish in Louisiana = étouffée}, {in a room that made Descartes think = stove}, and {on the banks of the Liffey = Dublin}.
*dʰewh₂- | PIE | smoke, mist
  θύω = thyo | Ancient Greek | to burn for the gods
    θύμον = thymon | Ancient Greek | herb for burning
      ~thyme | English | herb for burning | Greek thymon, probably because it was burned on altars. The h isn’t said. It’s there to show that somebody knew Greek.
        ~thymus | English | gland like a sprig of it | A gland behind your breastbone, perhaps named after a sprig of the herb. It trains your immune system, and shrinks when you grow up.
    θυμός = thymos | Ancient Greek | spirit, temper
      ~enthymeme = enthymemes | English | kept in mind | An argument with a piece left out: “He’s a politician, so don’t believe him.” You fill in the rest, and so you think it’s your own.
      ~alexithymia = dysthymia, euthymia | English | no words for feelings
    tūs | Latin | incense
      ~thurible = thuribles, thurifer | English | burner for incense | A church’s incense burner on chains. In Santiago it takes eight men to swing it. Twice it has flown out of the window.
  fūmus | Latin | smoke
    ~fume = fumes, fumed, fuming | English | smoke
    ~fumigate = fumigation, fumigated | English | to smoke out
    parfum | French | smoke through and through
      ~perfume = perfumes, perfumed, perfumery | English | smoke through and through | At first it wasn’t in a bottle. You burned it, and stood in it: fur and gloves needed it most.
    sfumato | Italian | gone up in smoke
      ~sfumato | English | gone up in smoke | Leonardo’s way of painting without lines. Look at the corners of Mona Lisa’s mouth, and you’ll see nothing but shadow. That’s why nobody’s sure.
  τῦφος = typhos | Ancient Greek | smoke, haze
    ~typhus = typhoid | English | haze in the head | Greek typhos, smoke: a fever with a fog in the head. It killed more of Napoleon’s soldiers than the Russians did.
    *extūfāre | Vulgar Latin | to fill with steam
      estuve | Old French | steam bath
        ~stew = stews, stewed, stewing | English | steam bath | First it was a public bath, and in London a kind that sold more than water. Then it was the turn of the beef to sit in it.
        étouffer | French | to smother
          ~étouffée = etouffee | English | smothered | French for “smothered”: crawfish or shrimp in Louisiana, under a lid and a thick sauce. The French word probably had steam in it.
      stuba | Old High German | heated room
        ~shtiebel = shtiebels, shtiblach | English | little heated room | Yiddish for a little room: a very small synagogue, where everyone knows who sits where, and who’s late.
        ~stove = stoves | English | heated room | Perhaps from the same steam. First it was a whole heated room. Descartes spent a winter day in one, and came out with “I think, therefore I am”.
  *dūstą | Proto-Germanic | what’s blown about
    dust = dusty, dusted, dusting, duster | English | what’s blown about | It only looks as if it’s lying there.
  dub | Old Irish | dark as smoke
    ~Dublin = Dubliner, Dubliners | English | dark pool | Irish Dubh Linn, “black pool”, where the Vikings kept their ships. The Irish name today is another one, about a ford. The dark was perhaps smoke at first.
!! time = tide, timing | Old English tima. It sounds the same, and in the kitchen it matters just as much.
!! rhyme = rhythm | Greek rhythmos, a flow.
!! theme = thesis, thesaurus | Greek for something that’s set down.
!! thigh | Old English theoh, from a root for swelling.
!! thumb | A root for swelling, too: the fat one.
! typhoon | Mostly Chinese or Arabic, for a big wind. The Greek storm monster Typhon lent it his spelling, and he may have been full of smoke.
! herb = basil, oregano, rosemary, parsley, sage, spice, mint, garden, kitchen, sauce, chicken, lemon, soup, dill, seasoning | On the same shelf, but from other roots.
! smoke = fog, mist, steam, vapor, burn, fire, incense, smell, scent | That’s the meaning of the root, from other words.

# soprano
? The root is at the bottom and at the top. It’s {in a ring with a milky stone = opal}, {on a mountain = summit ~ peak}, {in a knight on his knees = vassal}, {at the edge of a roof = eaves}, and {in a man who parks your car = valet}.
*upó | PIE | under, and up from there
  super | Latin | above
    *superānus | Vulgar Latin | the one above
      soprano | Italian | the one above
        ~soprano = sopranos | English | the one above | Italian for the highest. In the Pope’s choir no women were allowed, so boys sang it, and later men, who had paid a terrible price.
      soverain | Old French | the one above
        ~sovereign = sovereigns, sovereignty | English | the one above | Old French soverain. The g was put in by people who thought of reign. On the gold coin of 1489, Henry VII sits on his throne.
    ~superb = superbly | English | above the others | Latin superbus, proud. The last king of Rome was called that, and it wasn’t a compliment. He was thrown out.
    ~supreme = supremacy | English | highest
    summus | Latin | highest
      ~summit = summits | English | highest point | Old French somet, a little top. In 1950 Churchill used it for a meeting of leaders. They’ve met at sea level, too.
      ~sum = sums, summary, summarize, summation | English | highest line | Romans added upward, and wrote the result on top. So it’s the highest line, and the bottom line is a newer idea.
      ~consummate = consummated, consummation | English | to bring to the top
  ~supine | English | lying face up | Latin supinus, on your back, face up. Most people who use it think it’s any way of lying down. The other way is called prone.
  ὑπό = hypo | Ancient Greek | under
    ~hyphen = hyphens, hyphenate, hyphenated | English | under one | Greek hyph’ hen, “under one”: a little bow under the line, to hold two words together. Now it’s a stroke, and people argue about it by e-mail.
    ~hypochondriac = hypochondria | English | under the ribs | Greek for “under the cartilage” of the ribs. That’s where the ancients kept sadness. The doctor has looked, and it’s nothing.
  *upp | Proto-Germanic | upward
    up = upper, upward | English | upward
    open | Old English | put upward
      open = opens, opened, opening, opener | English | put upward | Like the lid of a chest: what’s up isn’t shut.
  efes | Old English | edge of a roof
    eaves = eavesdrop, eavesdropper, eavesdropping, eavesdroppers | English | edge of a roof | The place where the rain drips off. If you stood just there, by the wall, you’d hear every word from inside. It was a crime, and it had a name.
  ofer | Old English | above
    over = above | English | above
  über | German | above
    ~uber | English | above | German for “above”. Nietzsche hoped for a new kind of man. We got a ride to the airport.
  उपल = upala | Sanskrit | stone
    ~opal = opals, opalescent | English | stone | Probably Sanskrit upala: the upper millstone, and then any stone. The Romans paid fortunes for it. Then a novel by Walter Scott gave it a bad name.
  *wassos | Gaulish | one who stands under
    vassus | Medieval Latin | servant
      ~vassal = vassals, vassalage | English | one who stands under | He knelt, put his hands between his lord’s hands, and got some land. In Gaulish, he’d been the boy who stood by.
      vaslet | Old French | young servant
        ~valet = valets, varlet | English | young servant | A little vassal: he shaved you, dressed you, and knew too much. Now he gets the keys.
!! opera = operate, operation, opus, cooperate | Latin opus, work. This one never does any of it lying down.
!! soap = soapy | An old Germanic word. The Romans borrowed it, and dyed their hair with the stuff.
!! sober = sobriety | Latin sobrius, without drink.
!! soup = supper, sip, sop | A Germanic word for bread in liquid.
! singer = sing, song, voice, choir, alto, tenor, baritone, diva, aria, high, pitch, music, note, stage | On the same stage, but from other roots.
! low = below, beneath, bottom, top, peak, roof, high, down | That’s about the meaning of the root, from other words.

# loan
? The root gets left behind. It’s {in a saint’s finger in a golden box = relic}, {in three dots = ellipsis}, {in a sun that goes out at noon = eclipse}, {in an empty ship = derelict}, and {in a novel without the letter e = lipogram}.
*leykʷ- | PIE | to leave, to remain
  *laihną | Proto-Germanic | what’s left with you
    lán | Old Norse | what’s left with you
      ~loan = loans, loaned | English | what’s left with you | The Vikings brought the word. It’s something that’s left with you for a while. The bank remembers exactly how long.
    lǣnan | Old English | to leave with somebody
      lend = lends, lender, lenders, lending, lent | English | to leave with somebody | It got its d from the past tense, by mistake. Books are the thing you do it with when you don’t need them back.
  linquere | Latin | to leave
    relinquere | Latin | to leave behind
      ~relinquish = relinquishes, relinquished | English | to leave behind
      ~relic = relics, relict | English | what’s left behind | What a saint has left us: a tooth, a sandal. Calvin said that all the pieces of the True Cross together would fill a ship.
      ~reliquary = reliquaries | English | box for what’s left | A gold box for a small piece of a saint. If it’s shaped like an arm, there’s an arm in it, or somebody was told so.
      ~derelict = derelicts, dereliction | English | left entirely | Latin for “left entirely”: a ship without a crew. If you found one, you could keep a good part of it.
    dēlinquere | Latin | to fail to do
      ~delinquent = delinquents, delinquency | English | failing to do | One who leaves undone what he ought to do. For a bill it means only late. For a 15-year-old, it means the police.
  λείπω = leipo | Ancient Greek | to leave
    ἔκλειψις = ekleipsis | Ancient Greek | failure to show up
      ~eclipse = eclipses, eclipsed, eclipsing | English | failure to show up | Greek for not showing up. In 585 BC the sun did it in the middle of a battle. Both armies stopped, and made peace.
      ~ecliptic | English | where it fails to show up | The path that the sun takes past the stars. The moon has to cross it before there’s anything to see through special glasses.
    ἔλλειψις = elleipsis | Ancient Greek | falling short
      ~ellipsis = ellipses | English | falling short | Greek for falling short: something’s missing. In novels of 1890 three dots stood for the best part of the evening…
      ~ellipse = elliptic, elliptical | English | falling short | A slice through a cone, at an angle that falls short of its side. For 1,800 years it was a toy. Then Kepler saw that the planets run on one.
    ~lipogram = lipograms | English | leaving out a letter | A text that leaves out a letter. Ernest Wright wrote 50,000 words without an e. He tied down the key on his typewriter.
    ~paralipsis | English | leaving aside | Greek for leaving aside: “I won’t even mention my opponent’s debts.” It’s an old trick, and it’s in good health.
! lent | the weeks before Easter | An old word for spring, when the days get longer.
! eleven = twelve | “One left” and “two left”, after ten. Many dictionaries hang them here, but newer ones prefer another root, for sticking.
!! alone = lone, lonely, loner | “All one”.
!! leave = life, live | A root for sticking: what stays where it is. The meaning is the same, but not the family.
!! liquid = liquor, liquidate, liqueur | Latin liquere, to be fluid.
!! elixir | Arabic al-iksir, a powder for making gold.
! debt = bank, money, borrow, interest, mortgage, owe, credit, pay, payment, rate, house, student | At the same counter, but from other roots.
! remain = stay, rest, abandon, desert, quit, remainder, forsake | That’s the meaning of the root, from other words.

# gorgeous
? The root has a big appetite. It’s {on the roof of a cathedral = gargoyle}, {in a lion = carnivore}, {in what surgeons say to each other = jargon}, {in a valley with steep walls = gorge ~ canyon, ravine}, and {in a giant who drank the milk of 17,913 cows = gargantuan}.
*gʷerh₃- | PIE | to swallow
  gurges | Latin | whirlpool
    gorge | Old French | throat
      gorgias | Old French | with a fine collar
        ~gorgeous = gorgeously | English | with a fine collar | Old French gorgias: probably well dressed around the throat, with lace and jewels. So it all started with a neckline.
      ~gorge = gorges, gorged, gorging, engorge, disgorge | English | throat | French for the throat. A mountain can have one, with a river going down.
      ~gorget = gorgets | English | throat armor | A steel collar. Officers wore a tiny silver one long after it could stop anything. On a hummingbird, it’s the patch that glitters.
      gargouille | Old French | throat
        ~gargoyle = gargoyles | English | throat | Old French gargouille, a throat, and probably the sound of one. Rain runs out through its mouth. If no water comes out, it’s only a grotesque.
        ~gargle = gargles, gargled, gargling | English | to use the throat | Part of it is the root, and part of it is simply the noise you make.
    garganta | Spanish | throat
      Gargantua | French | giant with a big throat
        ~gargantuan | English | like a giant with a big throat | Gargantua is a giant in Rabelais. As a baby he needed all those cows. As a student, he took the bells of Notre-Dame for his horse.
    ~regurgitate = regurgitates, regurgitated, regurgitation | English | to flood back | What a gull does for its chicks, and what a student does for an examiner.
  gargon | Old French | chatter of birds
    ~jargon | English | chatter of birds | Old French for the twittering of birds, probably with the same throat in it. It’s still what experts sound like from below.
  vorāre | Latin | to swallow
    ~devour = devours, devoured, devouring | English | to swallow down
    ~voracious = voracity, voraciously | English | ready to swallow
    ~carnivore = carnivores, carnivorous, herbivore, herbivores, omnivore, omnivores | English | flesh swallower | Latin for one who swallows flesh. There are plants that do it. The Venus flytrap counts to two before it shuts.
    ~locavore = locavores | English | swallower of local things | Made up in San Francisco in 2005: somebody who eats only what grows nearby. Bananas are a problem, and so is coffee.
  βορά = bora | Ancient Greek | food for beasts
    ἑλλέβορος = helleboros | Ancient Greek | food for fawns
      ~hellebore = hellebores | English | food for fawns | Perhaps “eaten by fawns”: the Christmas rose. The Greeks gave it to the mad. It’s poisonous, so in a way it always worked.
!! gorgon | Greek gorgos, terrible. One look was enough.
!! gorgonzola | A town near Milan.
!! gorilla = gorillas | From a Greek report of a trip to Africa: a tribe of hairy women, said the interpreter.
!! gourmet = gourmand | Old French for a wine merchant’s boy.
! gurgle | Probably from the sound alone.
!! gullible = gull | An old word for a young bird, which opens its mouth for anything.
! beautiful = pretty, lovely, stunning, handsome, attractive, splendid, model, beauty, dress, hot | That’s what it means now, from other words.
! swallow = eat, neck, throat, gulp, drink, food, mouth, hungry, greedy, appetite, collar | That’s the meaning of the root, from other words.

# ensemble
? The root is all for one. It’s {in a Russian teapot = samovar}, {in the city that threw snowballs at Santa Claus = Philadelphia}, {in the oldest hymns of India = Sanskrit}, {in a sugar pill = homeopathy}, and {in a machine from every office of the 1980s = facsimile}.
*sem- | PIE | one, together
  simul | Latin | at one time
    ensemble | French | at one time
      ~ensemble = ensembles | English | at one time | French, from Latin in simul, “all at one time”. For a musician it’s hard work. For a dress and shoes, it’s expensive.
    ~simultaneous = simultaneously | English | at one time
    assembler | Old French | to bring to one place
      ~assemble = assembles, assembled, assembling, assembly, assemblies, reassemble | English | to bring to one place | It’s done with parliaments and with bookshelves. In both cases, there’s a piece left over.
  similis | Latin | like another one
    ~similar = similarity, similarities, similarly, simile, similes, dissimilar | English | like another one
    ~resemble = resembles, resembled, resemblance, semblance, dissemble | English | to look like another one
    ~simulate = simulated, simulation, simulator | English | to make like another one
    ~assimilate = assimilation, assimilated | English | to make like the others
    ~facsimile = facsimiles, fax | English | “make one like it!” | Latin fac simile: “make one like it!” In the 1980s it was cut down to fax. Then it was cut down to nothing.
  simplus | Latin | folded once
    ~simple = simply, simpler, simplest, simplicity, simplify, simpleton | English | folded once | Latin for “folded once”. Anything more, and it’s getting complicated.
  singulus | Latin | one by one
    ~single = singles, singular | English | one by one
  ὁμός = homos | Ancient Greek | one and the same
    ἀνώμαλος = anomalos | Ancient Greek | not even
      ~anomaly = anomalies, anomalous | English | not even | Greek for uneven ground. A scientist trips over one, curses it, and if he’s lucky it’s named after him.
    ~homeopathy = homeopathic, homeopath | English | like suffering | A German doctor’s idea from 1796: cure like with like, but thinner. At the usual strength, you’d have to drink a lake to find one drop.
    ~homogeneous = homogenize, homogenized, homonym, homophone | English | of one kind
    ἀδελφός = adelphos | Ancient Greek | from one womb
      ~Philadelphia | English | brotherly love | Greek adelphos, a brother, is “from one womb”. William Penn wanted a city of brotherly love. Its football fans are still working on it.
  सम् = sam | Sanskrit | together
    ~Sanskrit | English | put together | “Put together”, and very well: around 400 BC Panini described its grammar in some 4,000 short rules. Linguists still take off their hats.
    ~samsara | English | flowing together | “Flowing together”: the round of birth, death and birth. The aim is to get out of it. It’s also a perfume, from Paris.
    ~samadhi | English | putting together
  *samъ | Proto-Slavic | one’s own self
    самовар = samovar | Russian | self-boiler
      ~samovar = samovars | English | self-boiler | Russian for “self-boiler”. Taking your own to Tula, where they’re made, is what Russians do instead of carrying coals to Newcastle.
    самиздат = samizdat | Russian | self-publisher
      ~samizdat | English | self-publisher | A joke about Soviet publishers, who were all called something-izdat. You typed a banned book at home with five carbons. The last copy was for good eyes.
  *samô | Proto-Germanic | one and the same
    sōma | Old Norse | to suit
      ~seem = seems, seemed, seeming, seemingly, seemly, unseemly | English | to suit | A Viking word: to suit, to go together. Something that suited well enough was believed.
    ~same = sameness | English | one and the same | The Vikings’ word again. The English had one of their own, ilk, and it’s only alive in “of that ilk”.
  sum | Old English | a certain one
    some = someone, something, somebody, sometimes, somehow, somewhere | English | a certain one
!! semi = semifinal, semicircle, semicolon | Latin semi-, a half: a root of its own.
!! sample = example, exempt | Latin eximere, to take out.
!! symbol = parable, ballistic | Greek for what’s thrown together. The sym- looks right, but nobody knows where it’s from.
!! summer = midsummer | Old English sumor.
!! sesame | Probably from Akkadian, “oil plant”.
! band = orchestra, group, music, play, musician, quartet, outfit, dress, suit, clothes, choir, cast, team, theater, matching | They play along, but they’re from other roots.
! one = together, unite, unity, union, joined, whole, unit, both | That’s the meaning of the root, from other words.

# marquee
? The root stays at the edge. It’s {in Hamlet’s homeland = Denmark}, {on the side of a page = margin}, {in an explosion of strange sea creatures = Cambrian}, {in a tabletop of tiny wooden pieces = marquetry}, and {in a line the Pope drew through the ocean = demarcation}.
*merǵ- | PIE | edge, border
  *markō | Proto-Germanic | border
    mearc | Old English | border, sign
      mark = marks, marked, marking, marker, markings, landmark, trademark, hallmark, bookmark | English | border sign | Old English mearc, a border, and then the stone or the notched tree that showed where it was.
        benchmark = benchmarks | English | surveyor’s sign | A surveyor cut a notch into a wall, and set an iron bracket in it to hold his leveling rod. He called the bracket a bench.
      Mierce | Old English | border people
        ~Mercia = Mercian | English | border people | The old kingdom in the middle of England. One of its kings, Offa, dug a ditch along the whole of Wales, to leave no doubt.
    marka | Frankish | border
      marchis | Old French | lord of the border
        ~marquis = marquess, marquesses, marchioness | English | lord of the border | He guarded the edge of the kingdom, so he ranked above a count. The most famous one, de Sade, guarded nothing.
        marquise | French | lady of the border lord
          ~marquee = marquees | English | lady of the border lord | French marquise. At first it was a tent set over an officer’s tent, fine enough for a lady. The English took the s for a plural, and dropped it.
      marchier | Old French | to tread
        ~march = marches, marched, marching, marcher | English | to tread | Probably from setting footprints as signs in the ground. Armies do it in step, but not on bridges, since one fell down in 1831.
      marquer | French | to put a sign on
        ~remark = remarks, remarked, remarkable, remarkably | English | to put a sign on again
        marqueterie | French | work with colored signs
          ~marquetry | English | work with colored signs | A picture made of thin wood in twenty colors: tulips, parrots, a violin on a door. No paint, and one sneeze is a disaster.
    Danmǫrk | Old Norse | borderland of the Danes
      ~Denmark | English | borderland of the Danes | Probably the woods at the border with the Saxons. For a while, that border was 60 kilometers south of where it is now.
    Markgraf | German | count of the border
      ~margrave = margraves | English | count of the border | A German count at the border. Bach sent six concertos to the one of Brandenburg. There’s no sign that he ever had them played, or paid.
    demarcar | Spanish | to draw a border
      ~demarcation = demarcate, demarcated | English | drawing a border | In 1493 the Pope drew a line down the Atlantic: west for Spain, east for Portugal. Nobody mentioned it to the people who lived there.
  margō | Latin | edge
    ~margin = margins, marginal, marginally, marginalize, marginalia | English | edge | Fermat wrote in one that he had a wonderful proof, but too little space. The next proof took 358 years, and 129 pages.
  *kombrogī | Proto-Celtic | people of the same land
    Cymru | Welsh | Wales
      ~Cambrian = Cambria, Cumbria, Cumbrian | English | Welsh | Cymru, Wales: “people inside the same borders”. The rocks there are full of the first animals with legs and eyes, 500 million years old.
! march | the third month | Latin Martius, the month of Mars.
!! market = merchant, merchandise, commerce, mercy, merchants | Latin merx, goods.
!! Mars = martial, Martian | The Roman god of war. He crosses borders, but he isn’t from one.
!! margarine = Margaret, margarita | Greek margaron, a pearl, for its shine.
!! marsh = marine, mermaid, marina | A root for the sea.
!! marble | Greek marmaros, a shining stone.
! theater = movie, cinema, film, sign, lights, title, actor, tent, wedding, circus, star, entrance, canopy, letters, show, premiere, awning, headline | Under the same roof, but from other roots.
! border = edge, boundary, frontier, limit, line, side, end, rim, brink, fence | That’s the meaning of the root, from other words.

# tribe
? The root can count, but not very far. It’s {in a packed suitcase = travel}, {in a march with signs = protest}, {behind the climbing roses = trellis}, {in Ravi Shankar’s hands = sitar}, and {in front of a Russian sleigh = troika}.
*tréyes | PIE | three
  þrī | Old English | three
    three = third, thirds, thirteen, thirty, thrice, threefold | English | three
  þriðjungr | Old Norse | third part
    ~riding = ridings | English | third part | Yorkshire was cut in thirds: North, East and West. The Norse word began with th-, but “North thriding” was hard to say. There never was a South one.
  trēs | Latin | three
    tribus | Latin | a third of Rome
      ~tribe = tribes, tribal, tribesman, tribalism | English | a third of Rome | Rome is said to have begun with three of them. Latin tribus was probably “a third”. Later there were 35, and nobody changed the word.
      tribūnus | Latin | head of a tribe
        ~tribune = tribunes | English | head of a tribe | He spoke for the common people of Rome, and could stop any law with one word: veto. Whoever laid a hand on him could be killed for it. Newspapers like the name.
        ~tribunal = tribunals | English | seat of a tribune
      tribuere | Latin | to share out
        ~tribute = tributes, tributary, tributaries | English | shared out
        ~contribute = contributes, contributed, contribution, contributor | English | to share out together
        ~distribute = distributes, distributed, distribution, distributor | English | to share out
        ~attribute = attributes, attributed, attribution | English | to assign
    testis | Latin | third man, witness
      ~testify = testifies, testified, testifying, testimony, testimonial | English | to be a witness | A witness was testis in Latin, probably “the third one standing by”. Two people quarrel, and he saw how it began.
      prōtestārī | Latin | to declare in public
        ~protest = protests, protested, protester, protesters, protesting, Protestant, Protestants | English | to declare in public | To be a witness for something, out loud. In 1529 some German princes did it against the emperor, and a large part of Christian Europe got its name from that.
      testāmentum | Latin | will
        ~testament = testaments | English | will | A will, signed by witnesses. The Bible has two of them because of a translation: Greek had one word for a will and for a promise.
      testiculus | Latin | little witness
        ~testicle = testicles, testis, testes, testicular | English | little witness | Latin for a “little witness”. Of what, no Roman tells us. There’s a tale about men who swore an oath with a hand on them, and no proof of it at all.
      ~detest = detests, detested, detestable | English | to curse, calling a witness
      ~contest = contests, contestant, contestants, contested | English | to call witnesses
    tripālium | Late Latin | three stakes
      travail | Old French | torment, toil
        ~travel = travels, traveled, traveling, traveler, travelers, travelled, traveller | English | torment, toil | Probably from tripalium: three stakes, with someone tied to them. In French it became the word for work, and in English for a trip. Medieval inns may explain it.
        ~travail = travails | English | toil
    tremaculum | Late Latin | net in three layers
      tramail | Old French | fishing net
        ~trammel = trammels, trammeled, untrammeled, untrammelled | English | net in three layers | A fishing net in three layers: what gets through one is caught by the next. Hardly anybody meets it now, except with un- in front.
    trilīx | Latin | woven with three threads
      treliz | Old French | coarse cloth
        ~trellis = trellises, trellised | English | woven with three threads | Probably from a cloth with three threads in it, and then anything that’s crossed the same way. Roses climb it without counting.
    ~triple = triples, tripled, triplet, triplets, treble | English | threefold
    ~trio = trios | English | group of three
    ~trinity | English | group of three
  трое = troe | Russian | three together
    тройка = troika | Russian | set of three
      ~troika = troikas | English | set of three | Three horses side by side: the middle one trots while the outer two gallop. With three people in charge of a country, it’s often much the same.
  سه = se | Persian | three
    سه‌تار = setar | Persian | three strings
      ~sitar = sitars, sitarist | English | three strings | Persian for “three strings”. By now it has about twenty. Nobody changed the name, because they’d have had to stop and count.
    तिपाई = tipai | Hindi | with three feet
      ~teapoy = teapoys | English | with three feet | Hindi for “three feet”: a little table. The English put their cups on it, and were sure that it was named for the tea.
! riding | on a horse | Old English ridan. The two have met only in Yorkshire.
!! test = tests, testing, tester | Latin testum, an earthen pot, in which gold was tried out.
!! try = tried, trial, trials | French trier, to sift.
!! tribulation = tribulations | Latin tribulum, a sledge with sharp stones, for threshing.
!! triumph = trump, triumphant | Greek thriambos, a hymn to the god of wine.
!! truce = true, truth, trust | Old English treow, good faith.
!! trick = trickery, tricky | Old French trique, a cheat.
! clan = family, people, village, ethnic, nation, native, chief, ancestor, race, folk, group | That’s what it means now, but from other roots.
! number = one, two, four, five, count, few, several | It’s a number, but from another root.

# strap
? The root does pirouettes. It’s {in a nightclub = strobe}, {in a sore throat = strep}, {in the last act of a Greek tragedy = catastrophe}, {in the word “don’t” = apostrophe}, and {in a pair of eyes that can’t agree = strabismus}.
*strebʰ- | PIE | to turn, to wind
  στρέφω = strepho | Ancient Greek | to turn
    στρόφος = strophos | Ancient Greek | twisted cord
      stroppus | Latin | cord, band
        strop | Old English | band
          strop = strops, stropped, stropping | English | band | A barber sharpens his razor on it, back and forth, on leather. It’s the older form of the word. Romans had it on ships, for the loop that holds an oar.
          strap = straps, strapped, strapping, strapless | English | band | The Scottish way of saying a word that had an o in it. It began as a Greek twisted cord, and reached England on an oar.
    στροφή = strophe | Ancient Greek | a turn
      ~strophe = strophes, strophic | English | a turn | The choir in a Greek play sang this while it danced one way. Then it turned around, and sang the next one going back.
      καταστροφή = katastrophe | Ancient Greek | overturning
        ~catastrophe = catastrophes, catastrophic | English | overturning | The turn downward that ends a play. In a comedy it ended in a wedding, and that was called a catastrophe too.
      ἀποστροφή = apostrophe | Ancient Greek | turning away
        ~apostrophe = apostrophes | English | turning away | It turns away a letter that nobody needs. In a speech, it’s when you turn away from the audience to talk to someone who isn’t there, like Death.
      ἐπιστροφή = epistrophe | Ancient Greek | turning back
        ~epistrophe | English | turning back | Ending every phrase with the same words: “of the people, by the people, for the people”. Thelonious Monk made a tune of it.
      βουστροφηδόν = boustrophedon | Ancient Greek | as the ox turns
        ~boustrophedon | English | as the ox turns | As an ox turns when it plows: one line from left to right, the next from right to left. Early Greek laws were carved like that. Many people mow the lawn in it.
    στρεπτός = streptos | Ancient Greek | twisted
      ~streptococcus = streptococci, streptococcal | English | twisted berries | “Twisted berries”: tiny round things in a chain, like a necklace. A surgeon in Vienna gave them the name in 1874.
        ~strep | English | twisted | One syllable left of six. It’s a word for a mother on the phone with a doctor.
      ~streptomycin | English | twisted fungus | “Twisted fungus”: it came out of the soil in 1943, and was the first drug against tuberculosis. The student who found it had to sue his professor for the credit.
  στρόβος = strobos | Ancient Greek | whirling
    ~stroboscope = stroboscopic | English | seeing things whirl
      ~strobe = strobes | English | whirling | If it flashes at the right speed, a turning wheel stands still. Engineers looked at machines that way. In the 1960s it was turned on dancers.
  στραβός = strabos | Ancient Greek | squinting
    ~strabismus | English | squinting | When the two eyes point different ways. Strabo, who described the whole Roman world, had this for a name: the squinter.
!! strip = stripe, stripes, stripper | Another old family, for a line or a stroke.
!! trophy = trope, tropic, heliotrope | Greek trope. It also means a turn, and it’s from another root. So close!
!! street = stratum, straw | Latin strata, a paved way.
!! stress = strict, strain, string | Latin stringere, to pull tight.
!! trap = traps, trapped, trapeze | Old English treppe. It’s something that you step in.
! belt = buckle, leather, bag, watch, band, rope, shoulder, bra, harness, sandal, cord | They hold things too, but from other roots.
! turn = twist, spin, rotate, wind, bend, curl, whirl, revolve, tornado | That’s the meaning of the root, from other words.

# auburn
? The root is as pale as a sheet. It’s {in a box of old photographs = album}, {under a hill in Iceland = elf}, {in someone who steps on your feet = oaf}, {in a song for lovers at sunrise = aubade}, and {in the king who let the cakes burn = Alfred}.
*h₂elbʰós | PIE | white
  albus | Latin | white
    alburnus | Medieval Latin | whitish
      alborne | Old French | blond
        ~auburn | English | blond | Old French for blond. In the 1500s the English often spelled it abrun, which looked like brown, and the hair turned darker.
    ~album = albums | English | white tablet | Latin for a white tablet, where Rome put up its news. German students had blank ones, for friends to write in. Then came stamps, photographs and songs.
    albino | Portuguese | whitish
      ~albino = albinos, albinism | English | whitish
    albūmen | Latin | egg white
      ~albumen = albumin | English | egg white | The white of an egg. Photographs were once printed on paper coated with it, and one factory in Dresden is said to have broken 60,000 eggs a day.
    albēdō | Latin | whiteness
      ~albedo = albedos | English | whiteness | How much light a thing throws back. Fresh snow returns most of it. The Moon returns about as much as an old road.
    alba | Occitan | dawn
      aubade | French | dawn song
        ~aubade = aubades | English | dawn song | A song for two people, one of whom should have been out of the window an hour ago.
    dealbāre | Latin | to whitewash
      dauber | Old French | to plaster
        ~daub = daubs, daubed, dauber, daubing | English | to whitewash | Probably from a Latin word for whitewashing. In old English houses it was brown: mud, straw and dung, pressed onto a wall of sticks.
    ~alb = albs | English | white robe
  *albiz | Proto-Germanic | elf
    ælf | Old English | elf
      elf = elves, elfin, elven, elvish | English | the white one | Probably “the white one”. They stole babies, and shot invisible arrows at cows. The pointed ears came much later, and the toy workshop later still.
      Ælfrēd | Old English | advised by elves
        Alfred = Alfredo | English | advised by elves | “Advised by elves”. He hid from the Vikings in a swamp, and came out again and beat them. The bit about the cakes was first written down a hundred years later.
    álfr | Old Norse | elf
      ~oaf = oafs, oafish | English | elf | A child that the elves had left in place of yours. That was how people explained a slow one, and a clumsy one.
    Alberich | Old High German | elf king
      Auberon | Old French | elf king
        ~Oberon | English | elf king | “King of the elves”. In German he’s Alberich, a dwarf who guards a treasure. In France he became handsome, and Shakespeare gave him a wife who talks back.
      ~Aubrey | English | elf king
  *Albiū | Proto-Celtic | white land, the world
    ~Albion | English | white land | The oldest name we have for Britain: perhaps for its cliffs, perhaps just “the world”. The French like to put perfidious in front of it.
  *albī | Proto-Germanic | river
    ~Elbe | English | the white one
!! albatross | Spanish alcatraz, from Arabic. The b was put in later, because the bird is so pale. It’s only paint.
!! aubergine = eggplant | Arabic al-badinjan.
!! alabaster | Greek alabastros, perhaps an Egyptian word.
!! alpaca | Aymara allpaqa, from the Andes.
!! burn = burnt, burns | A root for boiling. On a head, the sun can do both.
!! Alps = alp, alpine | Perhaps for the snow, perhaps from an older word for a mountain. // That one is still in dispute.
! brown = hair, red, redhead, ginger, copper, chestnut, brunette, color, dye, hazel | That’s what it means now, but from other roots.
! white = snow, milk, pale, blonde, cream, ivory, bleach, bright, silver, chalk | That’s the meaning of the root, from other words.

# matter
? The root packs your lunch. It’s {in a nest of wooden dolls = matryoshka}, {under the streets of Paris = metro}, {in a green rain of computer code = matrix}, {in a song for five voices = madrigal}, and {in the goddess who lets nothing grow in winter = Demeter}.
*méh₂tēr | PIE | mother
  mōdor | Old English | mother
    mother = mothers, motherhood, motherly, grandmother, godmother, motherland | English | mother
  māter | Latin | mother
    māteria | Latin | tree trunk, timber
      matere | Old French | stuff
        ~matter = matters, mattered | English | timber, stuff | In Latin it was timber: the trunk, the mother of all the shoots. Cicero needed a word for what the world is made of, and decided on wood.
      ~material = materials, materialize, materially, immaterial, materialism, materialistic | English | of timber
      madeira | Portuguese | wood
        ~Madeira | English | woods | Portuguese for wood. The island was all forest when sailors landed there around 1420. They set fire to it, and it’s said to have burned for seven years.
    mātrīx | Latin | womb
      ~matrix = matrices | English | womb | Latin for a womb, and then for a mold where something takes shape. In 1850 a mathematician used it for a box full of numbers. In the movie, we’re in the box.
      mātrīcula | Late Latin | little list
        ~matriculate = matriculates, matriculated, matriculation | English | to put on a list | From a little Latin list. The university puts you on it, and from then on the money goes in one direction.
    mātrōna | Latin | married woman
      ~matron = matrons, matronly | English | married woman
      Матрёна = matryona | Russian | a farm woman’s name
        ~matryoshka = matryoshkas | English | little Matryona | “Little Matryona”, a name for a stout farm woman. The first one was carved in the 1890s, probably after a toy from Japan.
    ~matrimony = matrimonial | English | being a mother | In Latin, it was what made you a mother. What your father left you was the patrimony, and that was the money.
    mātrīcālis | Late Latin | of the womb, simple
      madrigale | Italian | simple song
        ~madrigal = madrigals | English | simple song | Probably a simple song, in the language you had learned at home and not in Latin. Gesualdo wrote the strangest ones. He had also murdered his wife.
    ~maternal = maternity, maternally | English | of a mother
  μήτηρ = meter | Ancient Greek | mother
    μητρόπολις = metropolis | Ancient Greek | mother city
      ~metropolis = metropolitan, metropolises | English | mother city | For the Greeks, the city that had sent out the ships. The colonies had their own laws and their own quarrels, but they took their fire from her hearth.
      métropolitain | French | of the big city
        ~metro = metros | English | of the big city | The railway of 1900 was the Métropolitain, named after one in London. It was the first part of the word that got off.
    Δημήτηρ = Demeter | Ancient Greek | goddess of grain
      ~Demeter | English | goddess of grain | The second half is “mother”, and the first is perhaps “earth”. Her daughter spends part of each year in the underworld, and she takes it badly.
      Δημήτριος = Demetrios | Ancient Greek | of the grain goddess
        ~Dmitri = Dimitri, Demetrius, Dmitry | English | of the grain goddess | A follower of the grain goddess. Kings had the name, and then a saint, and then the Russian who sat all the elements down at one table.
!! mattress = mattresses | Arabic matrah, the place where something is thrown down.
!! matador | Spanish matar, to kill.
!! mature = premature, maturity, immature | Latin maturus, ripe.
!! matinee = matinée, matins | French matin, the morning. In a theater, that’s three in the afternoon.
!! mutter = muttered, mumble | It imitates the sound. In German it would have been right.
!! mate = mates, checkmate | A mate shares your meat, and in chess, it’s Persian for “helpless”.
! atom = physics, stuff, substance, thing, issue, problem, topic, mass, energy, subject, particle | That’s what it means now, but from other roots.
! father = parent, daughter, son, sister, child, baby, family, lunch | Close family, but from other roots.

# furnace
? The root wears a wool sweater. It’s {in a picnic basket, with the coffee = thermos}, {in a surgeon’s grip = forceps}, {on a lobster = Thermidor}, {in an Indian spice jar = garam}, and {on the list of sins, under F = fornicate}.
*gʷʰer- | PIE | warm, hot
  furnus | Latin | oven
    fornāx | Latin | oven, kiln
      fornais | Old French | oven
        ~furnace = furnaces | English | oven | Rome had a goddess for it, Fornax. In February everybody toasted grain in her honor, and whoever had missed the date got a second one, called the Feast of Fools.
      ~Fornax | English | the oven in the sky | A French astronomer in Cape Town put it in the southern sky around 1752: a chemist’s oven. There’s hardly a bright star in it, and thousands of galaxies.
    fornix | Latin | vault, brothel
      ~fornicate = fornication, fornicator, fornicating | English | vault, brothel | An oven has a round roof, and a vault was probably named for it. In Rome, the rooms under the vaults were rented by the hour.
  formus | Latin | warm
    ~forceps | English | holder of hot things | What a smith picks up hot iron with. One family of midwives in London had a secret pair for a hundred years, and carried it into the room in a locked box.
  θερμός = thermos | Ancient Greek | warm
    ~thermos = thermoses | English | warm | A chemist in London made it for liquid gas. He didn’t patent it. Two Germans noticed that it also works for coffee, held a contest for the name, and got rich.
    ~thermal = thermals, geothermal, exothermic, endothermic | English | of warmth
    ~thermometer = thermometers | English | measure of warmth | On the first one with a hundred degrees, water boiled at 0 and froze at 100. Mr. Celsius wanted it that way. It was turned over soon after he died.
    ~thermostat = thermostats | English | keeps the warmth steady
    ~hypothermia = hypothermic | English | too little warmth | When your body gets down to about 90 degrees Fahrenheit, you stop shivering. Some people then feel hot, and take off their clothes.
    θέρμη = therme | Ancient Greek | heat
      thermidor | French | gift of heat
        ~Thermidor | English | gift of heat | July and August in the calendar of the French Revolution. Robespierre lost his head in it. A play about that opened in Paris in 1891, and it’s said that a restaurant nearby named a dish after it.
    Θερμοπύλαι = Thermopylai | Ancient Greek | hot gates
      ~Thermopylae | English | hot gates | “Hot gates”, for the springs there. In 480 BC, 300 Spartans died in the pass. So did about 700 men from Thespiae, who should have hired a better poet.
  *warmaz | Proto-Germanic | warm
    wearm | Old English | warm
      warm = warmth, warmer, warmly, warming, lukewarm | English | warm | The plainest word on this tree, and the only one that scholars still argue about. It may come from a root for burning.
  گرم = garm | Persian | hot
    गरम = garam | Hindi | hot
      ~garam = garam masala | English | hot | Hindi for hot, though not as in chili. Cinnamon, cloves and cardamom are said to heat the body from the inside.
!! furniture = furnish, furnished, furnishings | Old French fournir, to provide.
!! fur = furry, furs | Old French forre, a sheath. It’s also for keeping the cold out.
!! fire = fires, fireplace | A root for fire itself. That would have been too easy.
!! form = formal, formula, reform | Latin forma, a shape.
!! force = forces, fort, effort | Latin fortis, strong.
!! term = terms, terminal | Latin terminus, a boundary stone.
!! hermit = Hermes | Greek eremos, lonely.
! oven = stove, boiler, basement, chimney, coal, blast, steel, heater, iron, kiln, fireplace, smelter | In the same business, but from other roots.
! hot = heat, burn, sun, summer, cozy, blanket, tepid, fever, boil | That’s the meaning of the root, from other words.

# category
? The root likes company. It’s {on the night before an exam = cram}, {in somebody who won’t leave the house = agoraphobia}, {in Orwell’s farmyard = allegory}, {in a mistake that everyone can see = egregious}, and {in a ghost show by candlelight = phantasmagoria}.
*h₂ger- | PIE | to gather
  ἀγορά = agora | Ancient Greek | gathering, marketplace
    ~agora = agoras, agorae | English | marketplace | The big square in Athens. You only wanted fish, and Socrates came up to you and asked what justice is.
    ~agoraphobia = agoraphobic, agoraphobe | English | fear of the marketplace | A doctor in Berlin described it in 1871. He had three patients who couldn’t cross a square alone. It helped to walk behind a cart.
    ἀγορεύω = agoreuo | Ancient Greek | to speak in public
      κατηγορία = kategoria | Ancient Greek | accusation
        ~category = categories, categorical, categorically, categorize, categorized | English | accusation | Greek for an accusation, in front of everybody. Aristotle used it for the kinds of things you can say about anything, and he counted ten.
      ἀλληγορία = allegoria | Ancient Greek | saying something else
        ~allegory = allegories, allegorical | English | saying something else | It says one thing in public and means another. The pigs are Bolsheviks. Many readers don’t mind, and just feel sorry for the horse.
      παρηγορικός = paregorikos | Ancient Greek | soothing
        ~paregoric | English | soothing | Greek for talking to someone kindly. In the drugstore it was a brown bottle for teething babies: camphor, honey, licorice, and opium.
    phantasmagorie | French | gathering of ghosts
      ~phantasmagoria = phantasmagorical, phantasmagoric | English | gathering of ghosts | In Paris in the 1790s, a lantern on wheels threw ghosts onto smoke, in an old convent. Greek phantoms, and probably this root for the crowd.
  πανήγυρις = panegyris | Ancient Greek | gathering of everyone
    ~panegyric = panegyrics | English | speech for everyone | A speech at a festival where all the Greeks came. It’s nothing but praise. Roman emperors sat through hours of it, and nobody ever saw one of them yawn.
  grex = gregem | Latin | flock
    ~gregarious = gregariousness | English | of the flock | Latin for living in a flock, first said of sheep and starlings. At a party there are two kinds of people, and this kind never has a coat on.
    ēgregius | Latin | out of the flock
      ~egregious = egregiously | English | out of the flock | Standing out from the flock. It was praise, until people in the 1500s used it as a joke so often that nobody could mean it anymore.
    ~congregate = congregates, congregation, congregational | English | to flock together
    ~segregate = segregates, segregated, segregation, desegregate | English | to take from the flock
    ~aggregate = aggregates, aggregated, aggregation | English | to add to the flock
  *krammōną | Proto-Germanic | to squeeze in
    crammian | Old English | to stuff
      cram = crams, crammed, cramming | English | to stuff | Old English for stuffing something in until it’s full. It’s done to suitcases, to geese, and to students in May.
!! Gregory = Greg, Gregorian | Greek for “wide awake”. In class, it doesn’t always work.
!! agony = agonize, antagonist, protagonist | Greek agon, a contest.
!! catalog = catalogue, cathedral, catastrophe | Greek kata, “down”. // Only the beginning is the same.
!! cater = caterer, catering | Old French acateor, a buyer.
!! agriculture = acre, agrarian | Latin ager, a field.
!! cat = cats, kitten | Probably from Africa, like the animal.
! type = kind, class, sort, label, genre, group, division, box, species, order, classification | That’s what it means now, but from other roots.
! gather = meet, crowd, herd, flock, collect, together, assemble, meeting, party, market, sheep | That’s the meaning of the root, from other words.

# life
? The root sticks to your fingers. It’s {on the clock at noon = twelve}, {in what you do when the party’s over = leave}, {in the part of you that gets the bill for the wine = liver}, {in a clinic in Beverly Hills = liposuction}, and {in five kings of Norway = Olaf}.
*leyp- | PIE | to stick, fat
  *lībaną | Proto-Germanic | to stay, to be left
    līf | Old English | life
      life = lifetime, lifeless, lifestyle, wildlife, afterlife, lifelong, lifeguard | English | what stays | Probably “what stays”, from sticking around. In German the same word, Leib, became the body, which is the part that doesn’t.
    lifian | Old English | to live
      live = living, lived, lively, alive, livelihood, outlive | English | to stay
    lǣfan | Old English | to let stay
      leave = leaving, leftover, leftovers | English | to let stay | It was about what you let stay behind, not about where you went. So the keys on the kitchen table use the word correctly.
    leifr | Old Norse | heir
      ~Leif | English | heir | Norse for an heir, the one who’s left. This one was a son of Erik the Red. Around the year 1000 he was blown off course, and landed in America.
    Óláfr | Old Norse | heir of the ancestors
      ~Olaf = Olav | English | heir of the ancestors | “What the ancestors left behind.” One of those five kings became a saint, and has a church in London. The snowman came later.
    *ainalif | Proto-Germanic | one left
      endleofan | Old English | one left
        eleven = eleventh, elevenses | English | one left | “One left over”, when you’ve counted all your fingers. There’s one more number like that. After it, somebody found a system.
    *twalif | Proto-Germanic | two left
      twelf | Old English | two left
        twelve = twelfth | English | two left | “Two left over”, when you’ve run out of fingers. It can be shared by two, three, four or six people, so eggs are still sold that way.
  *librō | Proto-Germanic | liver
    lifer | Old English | liver
      liver = livers, liverwurst, liverwort | English | the fat one | Probably “the fat one”. Babylonian priests read the future in a sheep’s, and had clay models to practice on. Poets kept love in it before they used the heart.
  λίπος = lipos | Ancient Greek | fat
    ~lipid = lipids | English | fat | Fats, oils and waxes, which don’t mix with water. Every cell in your body is wrapped in a film of them, two molecules thick.
    ~liposuction | English | sucking out fat | Greek for fat, and Latin for sucking. A father and son in Rome thought of it in the 1970s. Rubens would have been out of work.
    ~lipoprotein = lipoproteins | English | fat and protein
  ἄλειφαρ = aleiphar | Ancient Greek | oil for the skin
    ~aliphatic | English | of oil | What chemists call a molecule whose carbon atoms sit in a chain and not in a ring. Greek for the oil that wrestlers rubbed on before a match.
! leave | permission, or time off | From a root for being dear: you got it from somebody who was pleased with you.
!! lip = lips, lipstick | Old English lippa. It’s two different ways of being soft.
!! leaf = leafy, leaflet | Old English leaf, perhaps from a root for peeling.
!! libido = love, beloved | A root for what’s dear and pleasing.
!! eclipse = ellipse, ellipsis | Greek leipein, to be missing.
!! library = libretto | Latin liber, the bark of a tree, and then a book.
!! loaf = loaves | Old English hlaf, bread.
! biology = born, death, soul, breath, birth, health, existence, heart, being, animal, vital | That’s what it means now, but from other roots.
! glue = stick, sticky, fat, grease, oil, tape, cling, remain, stay, butter | That’s the meaning of the root, from other words.

# treat
? The root pulls a sled. It’s {in the Mona Lisa = portrait}, {on a red-checked tablecloth = trattoria}, {in a farmer’s barn = tractor}, {behind a fishing boat = trawl}, and {in somebody whose cat didn’t come home = distraught}.
*tragʰ- | PIE | to pull
  trahere | Latin | to pull
    tractāre | Latin | to pull around, to handle
      traitier | Old French | to handle
        ~treat = treats, treated, treating, treatment, treatments, mistreat, maltreat | English | to handle | Latin for pulling a thing around, and so for dealing with it. You can do it to a wound, a subject or a friend, and only the friend gets ice cream.
        ~treaty = treaties | English | what’s been handled | What has been dealt with. We have both sides’ copies of one from about 1259 BC, between Ramses II and the Hittites. Each king writes that the other one asked for it.
        ~entreat = entreaty, entreaties | English | to deal with
        ~treatise = treatises | English | handling of a subject
      trattoria | Italian | eating house
        ~trattoria = trattorias, trattorie | English | where you’re looked after | Italian trattare, to look after someone. Six tables, and somebody’s grandmother in the kitchen. If there are photos of the food, it isn’t one.
    prōtrahere | Latin | to draw out
      portraire | Old French | to draw
        ~portrait = portraits, portray, portrays, portrayed, portrayal, portraiture | English | drawn out | What has been pulled out of a face and onto a canvas. Winston Churchill hated his so much that his wife had it burned.
    trait | French | line
      ~trait = traits | English | line | French for a line, drawn with one pull of the pencil: in a face first, and then in a character.
    ~tract = tracts, traction | English | stretch pulled out
    ~tractor = tractors | English | puller | Latin for a puller. Around 1800 it was a pair of metal rods, sold by an American for pulling pain out of people. A doctor tried it with wooden ones. They also worked.
    ~distract = distracts, distracted, distracting, distraction | English | to pull apart
      ~distraught | English | pulled apart | Pulled in different directions. English gave it a new ending, to go with straught, an old form of stretched.
    ~attract = attracts, attracted, attractive, attraction | English | to pull toward
    ~abstract = abstracts, abstraction | English | pulled away
    ~contract = contracts, contractor, contracted, contraction | English | to pull together
    ~extract = extracts, extracted, extraction | English | to pull out
    ~subtract = subtracts, subtraction, subtracted | English | to pull from under
    *tragīnāre | Vulgar Latin | to drag
      traïner | Old French | to drag
        ~train = trains, trained, training, trainer, trainee | English | what drags behind | What drags along behind a queen, and then a line of wagons. Gardeners also did it to a rose, pulling it into shape, and after that it was done to soldiers.
    tracier | Old French | to follow a track
      ~trace = traces, traced, tracing | English | to follow a track
  trāgula | Latin | dragnet
    trailler | Old French | to tow
      ~trail = trails, trailed, trailing, trailer, trailers | English | to tow | In 1913, trailers for the next movie came after the one you’d paid for. That’s how they got the name. People went home, so they were moved to the front.
    traghelen | Middle Dutch | to drag a net
      ~trawl = trawls, trawled, trawler, trawlers, trawling | English | to drag a net | Probably Dutch, from a Latin dragnet. In 1376 people in England already asked the king to ban a net like that, because it took everything off the bottom.
! drag = draw, draft, dray, drawer | It means the same and nearly sounds the same, but the consonants don’t fit. Scholars have tried for 200 years.
! trigger = trek | Dutch trekken, to pull. It would be perfect here, and nobody can prove it.
!! treason = traitor, betray, tradition | Latin tradere, to hand over.
!! treasure = treasury, trove | Greek thesauros, a storeroom.
!! threat = threaten, threats | Old English threat, a crowd that presses in on you.
!! tree = trees, true | Old English treow. You’re looking at one.
!! trade = tread, trades | Low German for a track, where people walk back and forth.
! candy = sweet, Halloween, cookie, chocolate, dessert, trick, cake, snack, dog, doctor, cure, medicine, therapy | That’s what it means now, but from other roots.
! pull = tug, haul, tow, lead, sled, rope, stretch, yank | That’s the meaning of the root, from other words.

# cemetery
? The root lies down after lunch. It’s {in what ghosts do = haunt}, {in the deepest sleep = coma}, {in eight kings of England = Henry}, {on a hill above the town, with cannons = citadel ~ fortress, castle}, and {in a Hindu god with four arms = Shiva}.
*ḱey- | PIE | to lie down, to settle
  κοιμᾶν = koiman | Ancient Greek | to put to sleep
    κοιμητήριον = koimeterion | Ancient Greek | bedroom
      coemētērium | Late Latin | burial place
        ~cemetery = cemeteries | English | bedroom | Greek for a bedroom, or a dormitory. The first Christians buried their dead there, because they expected them to get up again.
    κῶμα = koma | Ancient Greek | deep sleep
      ~coma = comas, comatose | English | deep sleep | Greek for deep sleep. In Homer, the god of sleep pours one over Zeus, so that he’ll miss an important part of the war.
  *haimaz | Proto-Germanic | home, village
    hām | Old English | home, village
      home = homes, homeless, homely, hometown, homeland, homework, homecoming | English | home
    heimta | Old Norse | to bring home
      hanter | Old French | to visit often
        ~haunt = haunts, haunted, haunting | English | to bring home | Probably Norse for bringing the sheep home. In French you did it to a tavern: you kept coming back. Shakespeare was one of the first to leave it to the ghosts.
    ham | Old French | village
      hamelet | Old French | little village
        ~hamlet = hamlets | English | little village | A village without a church. The prince had nothing to do with it: he was Amleth in the old Danish books, and his h was put on in England.
    *Haimrik | Frankish | ruler of the home
      ~Henry = Henrys, Harry | English | ruler of the home | “Ruler of the home”. The eighth English king of that name needed six wives to run his.
    היימיש = heymish | Yiddish | homey
      ~heimish = haimish, heymish | English | homey | Yiddish for cozy: a sofa, a pot of soup, and someone who tells you that you look thin.
  hīd | Old English | land for one household
    hide = hides | English | land for one household | As much land as one household needed. The Domesday Book counts all of England in them. In good soil they were small, and in bad soil big.
  cīvis | Latin | member of the community
    cīvitās | Latin | community, town
      cité | Old French | town
        ~city = cities, citywide | English | town
        ~citizen = citizens, citizenship | English | someone from the town
      cittadella | Italian | little city
        ~citadel = citadels | English | little city | Italian for a little city, with thick walls. It was there to protect the big one. Some of the guns pointed at the big one too.
    ~civil = civilian, civilians, civility, civilization, civilized, uncivil | English | of the community
    ~civic = civics | English | of the community
  cūnae | Latin | cradle
    incūnābula | Latin | swaddling clothes
      ~incunabula = incunabulum | English | swaddling clothes | Latin for a baby’s first wrappings: the books printed before 1501, when printing was in the cradle. About half a million of them are left.
  शिव = shiva | Sanskrit | friendly, kind
    ~Shiva | English | the kind one | Sanskrit for “kind”, probably from “one of the household”. He destroys the world at the end of each age, so it’s wise to be polite.
! hide | a skin, or to keep out of sight | Both are from a root for covering.
! shiva | the seven days of mourning | It’s the Hebrew word for seven.
!! cement = cemented | Latin caementum, chips of stone.
!! comma = commas | Greek komma, a piece cut off. It’s a much shorter rest.
!! comet = comets | Greek kometes, long-haired.
!! symmetry = symmetrical, meter | Greek metron, a measure.
!! seminary = seminar, semen | Latin semen, a seed.
!! hunt = hunter, hunting | Old English huntian. It’s what the living do to the dead’s old houses.
! grave = tomb, burial, funeral, death, dead, coffin, corpse, bury, mourning, zombie, ghost, stone, headstone, graveyard, crypt | In the same place, but from other roots.
! bed = sleep, lie, rest, house, settle, dwell, village, town, nap, pillow, couch, castle, king | That’s the meaning of the root, from other words.

# age
? The root has all the time in the world. It’s {on an island that doesn’t exist = utopia}, {on the calendar, with the weddings = June}, {in a man named after his father = junior}, {in an old Indian book about medicine = Ayurveda}, and {in a town just north of the Bronx = Yonkers}.
*h₂ey- | PIE | life force, long life
  aevum | Latin | lifetime
    aetās | Latin | lifetime
      eage | Old French | lifetime
        ~age = ages, aged, aging, ageless, ageism | English | lifetime | Latin aetas lost nearly everything on its way through France. By 1200 all that was left was one vowel and the French ending.
      aeternus | Latin | lasting forever
        ~eternal = eternally, eternity | English | lasting forever
    ~longevity | English | long life | Jeanne Calment of Arles got to 122. At 90 she had sold her apartment to a lawyer, who paid her every month until she died. He died first.
    ~primeval = primaeval | English | of the first age
    ~coeval | English | of the same age
    ~medieval | English | of the age in between
  αἰών = aion | Ancient Greek | lifetime
    ~eon = eons, aeon, aeons | English | lifetime | Greek for one lifetime. Geologists have made it the biggest box they’ve got: Earth is only in its fourth.
  οὐ = ou | Ancient Greek | not, “not ever”
    ~utopia = utopian, utopias | English | no place | “No place”: a joke that Thomas More made in 1516. The Greek for “no” is probably “not in your life”, with the “not” worn away.
  *aiwaz | Proto-Germanic | long time
    ei | Old Norse | always
      ~aye = ayes | English | always | “Always”, as in “forever and aye”. The sailor’s yes turned up around 1575, and it may be the same word: always, sir.
    ǣfre | Old English | in all one’s life
      ever = never, every, forever, everyone, everything, everybody, everywhere, whenever, however | English | in all one’s life
  iuvenis | Latin | young
    ~juvenile = juveniles | English | young
    ~rejuvenate = rejuvenates, rejuvenated, rejuvenation | English | to make young again
    iūnior | Latin | younger
      ~junior = juniors | English | younger | Latin for younger. You can still be one at 80, if your parents had only one idea.
    Iūnō | Latin | goddess of marriage
      ~Juno | English | goddess of marriage | Jupiter’s wife. She’s perhaps “the young one”. Some scholars want her on her husband’s tree instead. She wouldn’t like that.
      Iūnius | Latin | month of the goddess
        ~June = Junes | English | month of the goddess | Probably named for the goddess of marriage. Brides still like it, though the Romans thought that its first half was bad luck.
  *jungaz | Proto-Germanic | young
    geong | Old English | young
      young = younger, youngest, youngster, youngsters | English | young
      youth = youths, youthful | English | being young
    jonkheer | Dutch | young lord
      ~Yonkers | English | the young lord’s land | The land of the jonkheer, a young Dutch gentleman. In the 1640s he owned it all, and wrote a book to say how good the pumpkins were.
    Junker | German | young lord
      ~Junker = Junkers | English | young lord | It began as a young lord, and grew into an old one: a Prussian with a big estate, a big mustache, and a small opinion of parliaments. Bismarck was one.
  आयुस् = ayus | Sanskrit | life
    ~Ayurveda = Ayurvedic | English | knowledge of life | “Knowledge of life”. One of its old books tells you how to rebuild a nose with skin from the face. Surgeons in Europe learned it from India around 1800.
!! agent = agile, agenda, agency | Latin agere, to do or to drive.
!! jungle = jungles | Sanskrit jangala, dry land. It wasn’t even wet.
!! July | From Julius Caesar, who had a high opinion of himself.
!! edge = edgy, edges | Old English ecg, the sharp side.
!! ache = aches, achy | Old English acan. It comes with the years, but it’s no relation.
!! agate | Greek, perhaps after a river in Sicily.
! old = elder, year, birthday, century, era, time, number, adult, wrinkle, generation, epoch, period, millennium, senior, wine, cheese | That’s what it means now, but from other roots.
! life = alive, live, vital, energy, health, strength, immortal | That’s the meaning of the root, from other words.

# mutiny
? The root can’t stay in its chair. It’s {off the highway, with a neon sign = motel}, {between the cushions of the sofa = remote}, {in an angry crowd = mob ~ horde}, {in four notes by Beethoven = motif}, and {in Detroit, with a tambourine = Motown}.
*myewh₁- | PIE | to push, to move
  movēre | Latin | to move
    *movita | Vulgar Latin | movement
      meute | Old French | uprising, pack of hounds
        mutin | French | rebellious
          ~mutiny = mutinies, mutineer, mutineers, mutinous, mutinied | English | rebellious | From an old French uprising, which was also a pack of hounds. The men of the Bounty put their captain in a small boat. He sailed it 3,600 miles, and pressed charges.
    movoir | Old French | to move
      ~move = moves, moved, moving, movement, mover, remove, removal | English | to move
        ~movie = movies, moviegoer | English | pictures that move | At first, people in Hollywood also used it for whoever made them. Around 1910, landlords there had signs that said “No dogs, no actors”, and “No movies”.
    mōmentum | Latin | movement
      ~moment = moments, momentary, momentarily, momentous | English | movement | Latin for a small push, like a grain that tips the scales, and then for the time that it takes. In the Middle Ages there were exactly 40 of them in an hour.
      ~momentum | English | movement | Mass times speed, says physics. Sports commentators can see it too, but only afterward.
    mōbilis | Latin | easily moved
      ~mobile = mobility, mobilize, immobile, automobile, automobiles | English | easily moved
      ~mob = mobs, mobbed, mobster, mobsters | English | easily moved | Latin mobile vulgus, “the crowd, which is easily moved”. It was cut down to three letters in the 1680s. Jonathan Swift was furious, and nobody listened.
    mōtor | Latin | mover
      ~motor = motors, motorist, motorbike, motorcycle, motorcade, locomotive | English | mover
      ~motel = motels | English | hotel for drivers | A Californian opened one in 1925, and the whole name wouldn’t fit on the roof. So he took the start of one word and the end of the other.
      ~Motown | English | town of cars | Detroit, where the cars came from. Berry Gordy had worked on an assembly line there, and he made records the same way.
      ~moped = mopeds | English | engine and pedals | An engine and pedals. A Swedish journalist put the word together in 1952. In Rome, nobody has pedaled since.
    motif | French | what moves
      ~motif = motifs | English | what moves | What gets a piece going, and keeps coming back. The most famous one has four notes, and three of them are the same.
      ~motive = motives, motivate, motivated, motivation | English | what moves
    remōtus | Latin | moved away
      ~remote = remotes, remotely, remoteness | English | moved away | Moved away, like an island. The first one for a TV came in 1950. It had a cable, people fell over it, and its name was Lazy Bones.
    émouvoir | French | to stir up
      ~emotion = emotions, emotional, emotionally, emoticon | English | stirring up | In the 1500s it was a stir in the street, with shouting. Later it was one inside you, and that’s harder to send home.
    ~promote = promotes, promoted, promotion | English | to move forward
    ~commotion | English | moving together
!! emoji = emojis | Japanese e, a picture, and moji, a letter. It’s about feelings, and that’s pure luck.
!! mutant = mutate, mutation, mutual, commute | Latin mutare, to change.
!! mute = muted | Latin mutus, silent. That would be the opposite.
!! motto = mottos | Latin muttum, a grunt.
!! mountain = mount, amount | Latin mons, a hill. It never goes anywhere.
!! mutton = sheep | A Gaulish word for a ram.
! ship = pirate, captain, sailor, crew, rebel, revolt, uprising, boat, rebellion, navy, treason, revolution, bounty, riot | That’s what it means now, but from other roots.
! push = go, shift, shove, travel, run, stir, walk, action, drive | That’s the meaning of the root, from other words.

# lunge
? The root goes on and on. It’s {in the forty days before Easter = Lent}, {at the racetrack = furlong}, {in the last guest at the door = linger}, {on a globe, from pole to pole = longitude}, and {in the most famous stolen letter = purloin}.
*dl̥h₁gʰós | PIE | long
  *langaz | Proto-Germanic | long
    lang | Old English | long
      long = longer, longest, longing, headlong, sidelong, along, length, lengthen, lengthy | English | long
      belong = belongs, belonged, belonging, belongings | English | to go along with
    furlang | Old English | furrow’s length
      furlong = furlongs | English | furrow’s length | How far a team of oxen could plow before it needed a rest. Eight of them make a mile. Horses still run in them, without the plow.
    lencten | Old English | spring
      Lent = Lenten | English | spring | Old English for spring, when the days stretch out. Then the church needed a name for forty days without meat, and spring had to find a new one.
    lengan | Old English | to delay
      linger = lingers, lingered, lingering | English | to keep delaying | The -er is for doing something again and again, as in flutter and chatter. In a doorway, it’s for saying goodbye.
    *Langobardaz | Proto-Germanic | with a big beard
      Langobardus | Latin | with a big beard
        ~Lombard = Lombards, Lombardy | English | with a big beard | Probably for their beards. They took northern Italy in 568. Later, bankers from there lent money all over Europe, and in Dutch and Russian the name still means a pawnshop.
  longus | Latin | long
    longē | Latin | far away
      purloigner | Old French | to put far away
        ~purloin = purloins, purloined, purloining | English | to put far away | French for putting something far away. The English added: from its owner. In Poe, the police look everywhere except on the letter rack.
    allonge | French | extension
      ~lunge = lunges, lunged, lunging | English | extension | French for an extension: an arm, a leg and a sword, all at once. The English heard “a longe”, and thought that the a was theirs.
      ~allonge = allonges | English | extension | A slip of paper, glued to a check or a mortgage when the back is full of signatures. After the crash of 2008, a lot of American banks were looking for theirs.
    ~longitude = longitudes, longitudinal | English | length | Latin for length: the world the Romans knew was wider than it was high. At sea you need a very good clock to find it, and until the 1760s there was none.
    ~prolong = prolongs, prolonged, prolonging | English | to make last
    ~elongate = elongated, elongation | English | to stretch out
    ~oblong = oblongs | English | rather long
    ~longevity | English | long life
  δολιχός = dolikhos | Ancient Greek | long
    ~dolichocephalic | English | with a narrow head | Said of a narrow head. Around 1900, professors measured thousands of skulls with it. We learned very little about the people, and a lot about the professors.
! lounge = lounging, lounges | Perhaps from the French for stretching out. It sounds right, and nobody can prove it.
!! lung = lungs | Old English lungen, probably “the light one”, because it floats.
!! plunge = plunged, plumber, plumb | Latin plumbum, lead.
!! lingerie = linen, line | French for things made of flax.
!! linguine = lingo, language, linguist | Italian for “little tongues”.
!! languid = languish | A root for being slack. That’s after the fencing.
!! lunch = luncheon, lunches | Perhaps from lump: a thick piece of bread.
! attack = sword, fencing, thrust, jump, leap, foil, stab, exercise, squat, legs, gym, pounce, charge | That’s what it means now, but from other roots.
! stretch = tall, endless, far, distance, extend, extension, large, high, reach, line | That’s the meaning of the root, from other words.

# ferment
? The root boils over. It’s {in a toaster = bread}, {in a sermon about Hell = brimstone ~ sulfur}, {in a big round glass after dinner = brandy ~ cognac}, {in an aspirin that fizzes = effervescent}, and {in what a knight does with his sword = brandish}.
*bʰrewh₁- | PIE | to boil, to bubble
  fervēre | Latin | to boil
    fermentum | Latin | yeast
      ~ferment = ferments, fermented, fermenting, fermentation | English | yeast | Latin for yeast. The pot bubbles without any fire, and for thousands of years nobody knew who was in there. Pasteur looked.
    ~fervent = fervently, fervid | English | boiling
    ~fervor = fervour | English | boiling heat
    effervēscere | Latin | to start boiling
      ~effervescent = effervesce, effervescence | English | starting to boil | Latin for starting to boil. It’s said of tablets, champagne and some people, and none of them can keep it up all evening.
    cōnferva | Latin | plant that knits bones
      confirie | Old French | plant that knits bones
        ~comfrey | English | plant that knits bones | You packed the boiled root around a broken arm, and it set hard, like plaster. So people called it knitbone. The Latin is about things that boil together, and heal.
  brēowan | Old English | to brew
    brew = brews, brewed, brewer, brewers, brewery, breweries, brewing | English | to boil
  *braudą | Proto-Germanic | risen dough
    brēad | Old English | bread
      bread = breads, breadcrumb, breadcrumbs | English | risen dough | Probably for the bubbles in the dough. The older word was loaf. A lord was once a “loaf keeper”, and a lady was the one who kneaded.
  broþ | Old English | what’s been boiled
    broth = broths | English | what’s been boiled | The water that something was boiled in. In 2014 it was sold through a window in New York, in coffee cups, as something new.
  beorma | Old English | yeast foam
    barm | English | yeast foam
      barmy | English | full of foam | Barm is the foam on top of the beer. So it’s someone who has foam where other people have a brain. In London, it can be quite friendly.
  *brinnaną | Proto-Germanic | to burn
    byrnan | Old English | to burn
      burn = burns, burned, burnt, burner, burning, heartburn, sunburn | English | to burn
    brynstān | Old English | burning stone
      brimstone | English | burning stone | “Burning stone”, the old name for sulfur. It comes out of volcanoes, it burns blue, and it stinks. A preacher hardly had to add anything.
    brand | Old English | burning stick
      brand = brands, branded, branding, firebrand | English | burning stick | A burning stick, then the mark that it leaves on a cow, then the one on a crate of soap. Now it’s what a teenager is told to build.
    *brand | Frankish | torch, sword
      brandir | Old French | to wave a sword
        ~brandish = brandishes, brandished, brandishing | English | to wave a sword | The Franks had one word for a torch and for a sword, because both of them flash. In movies, whoever does this loses.
    brandewijn | Dutch | burnt wine
      ~brandy = brandies | English | burnt wine | Dutch for “burnt wine”: you heat it, and only the best part goes on the ship. It’s said that they meant to pour the water back in.
! beer = beers, ale | Nobody knows. Some scholars would put it on this very tree.
!! firm = affirm, farm, confirm | Latin firmus, strong.
!! brown = bear, beaver | A root for the color.
!! branch = branches | Late Latin branca, a paw.
!! bride = bridal | Old English bryd. Nobody knows more than that.
!! ferocious = fierce, feral | Latin ferus, wild.
!! fern = ferns | Old English fearn. It has feathers, sort of.
! wine = yeast, alcohol, kimchi, cheese, pickle, pickles, yogurt, vinegar, sour, kombucha, sauerkraut, grape, bacteria, sugar, dough | In the same pot, but from other roots.
! boil = bubble, steam, heat, foam, froth, cook, simmer, stew, hot, fizz, kettle, soup, rise | That’s the meaning of the root, from other words.

# deputy
? The root washes behind its ears. It’s {in a thick soup = puree}, {on the way up from Hell to Heaven = purgatory}, {in someone who’s good to sit next to at dinner = raconteur}, {in a machine that beats grandmasters = computer ~ robot}, and {in what a surgeon hopes not to do = amputate}.
*pewH- | PIE | to clean
  pūrus | Latin | clean
    ~pure = purely, purity, purify, impure, purist, purer | English | clean
    ~Puritan = Puritans, puritanical, Puritanism | English | one who wants it clean | It was meant as an insult. They wanted to scrub everything Roman out of the English church. In 1647 their Parliament did away with Christmas.
    purer | Old French | to strain
      ~puree = purée, purees, pureed | English | strained | French for strained: you press peas through a sieve until they give up. Most of us had it as our first meal, and spat it out.
    pūrgāre | Latin | to clean
      ~purge = purges, purged, purging | English | to clean
      ~purgatory | English | place for cleaning | A place to be cleaned, by fire. Dante made it a mountain, with a terrace for each sin. The gluttons have to walk past a tree full of fruit.
  putāre | Latin | to prune, to reckon
    amputāre | Latin | to prune all around
      ~amputate = amputates, amputated, amputation, amputee | English | to prune all around | Gardeners did it first, to vines. Latin putare was to prune, then to tidy up accounts, and in the end just to think.
    député | Old French | assigned
      ~deputy = deputies, deputize, depute, deputation | English | someone assigned | Someone who’s been chosen for the job, or at least sent to do it. In a western, he’s the one who shouldn’t have gone in first.
    computāre | Latin | to reckon together
      ~compute = computes, computed, computing, computation, computational | English | to reckon
      ~computer = computers | English | one who reckons | Until the 1940s it was a person with a pencil. Six women programmed the first big electronic one in America, and weren’t invited to the dinner.
      conter | Old French | to count, to tell
        ~count = counts, counted, counting, counter, countless | English | to reckon
          ~discount = discounts, discounted | English | to reckon off
        raconter | French | to tell again
          ~raconteur = raconteurs | English | one who tells it again | French raconter, to tell again. In many languages numbers and tales share a verb, and so they do in a bank teller. The best ones also know when to stop.
      ~account = accounts, accountant, accounting, accountable | English | a reckoning
    reputāre | Latin | to think over
      ~reputation = reputations, repute, reputed, reputable, disrepute | English | what people think | What others think when they’ve thought again. Cassio, who has just lost his in a drunken fight, calls it “the immortal part of myself”.
    ~dispute = disputes, disputed, disputing | English | to think differently
    ~putative = putatively | English | supposed | What everybody thinks it is, and nobody has checked. Lawyers mostly say it about fathers.
    ~impute = imputes, imputed | English | to charge to someone
! count | a nobleman | Latin comes, a companion of the emperor.
!! put = puts, putting | Old English putian, to push. It’s everywhere, and it’s nobody’s cousin here.
!! putty | French potée, what fits in a pot.
!! putrid = putrefy, pus | Latin putere, to stink. The root would have something to say about that.
!! purple | Greek porphyra, a sea snail that gave the dye.
!! depot = deposit | Latin deponere, to put down.
!! purse = purser, disburse | Greek byrsa, a hide.
! sheriff = cop, police, badge, assistant, helper, substitute, vice, second, western, star, agent, representative, officer, marshal | That’s what it means now, but from other roots.
! clean = wash, soap, tidy, prune, cut, trim, think, scrub, bath, spotless | That’s the meaning of the root, from other words.

# orient
? The root gets up before you do. It’s {in the vat where milk turns into cheese = rennet}, {in another man with flowers at the same door = rival}, {four seconds before a rocket was going to leave = abort}, {on the cover of Darwin’s big book = origin}, and {behind binoculars, very quietly = ornithology}.
*h₃er- | PIE | to stir, to rise
  orīrī | Latin | to rise
    oriēns | Latin | rising
      ~orient = orients, oriental, oriented, orientation, disorient, disoriented, orienteering | English | rising | Latin for rising, as the sun does. Old maps had the east at the top, and old churches still point that way.
    orīgō | Latin | beginning
      ~origin = origins, original, originally, originate, originality, originals | English | rising | Latin for a rising, like that of a spring. Darwin put it on his cover in 1859, and inside he hardly says a word about how it all began.
      ~aborigine = aborigines, aboriginal | English | there from the beginning
    aborīrī | Latin | to set, to miscarry
      ~abort = aborts, aborted, aborting, abortion, abortive | English | to set, to miscarry | In Latin the sun could do it: aboriri, to go down. Apollo 13 did it two days after the start, and got home.
  rīvus | Latin | brook
    rīvālis | Latin | sharing a brook
      ~rival = rivals, rivaled, rivalry, rivalries, unrivaled | English | sharing a brook | In Latin, someone who gets water from the same brook. He was your neighbor until about July.
    dērīvāre | Latin | to draw off water
      ~derive = derives, derived, deriving, derivation, derivative | English | to draw off water | Latin for leading water off a stream, into your own field. Every word on this tree has done it.
    ~rivulet = rivulets | English | small brook
  *rinnaną | Proto-Germanic | to run, to flow
    rinnan | Old English | to run
      run = runs, running, ran, runner, runners, runaway | English | to run
    *rynet | Old English | what makes milk run together
      rennet | English | what makes milk set | It’s from the stomach of a calf, and it makes milk run together in lumps. Somebody must have been the first to try that. He isn’t remembered, which seems unfair.
  *rīsaną | Proto-Germanic | to rise
    rīsan | Old English | to rise
      rise = rises, rising, risen, arise, arisen, sunrise, uprising | English | to rise
    reisa | Old Norse | to raise
      ~raise = raises, raised, raising | English | to make rise
    rǣran | Old English | to raise
      rear = rears, reared, rearing | English | to make rise
  eornost | Old English | battle, seriousness
    earnest = earnestly, earnestness | English | battle | Probably from this root: something that made you get up. In Old English it could be a fight. Oscar Wilde found it funnier as a name.
  ὄρνις = ornis | Ancient Greek | bird
    ~ornithology = ornithologist, ornithologists, ornithological | English | study of birds | Greek for a bird is perhaps “one that rises”. The real James Bond did this for a living. Ian Fleming had his field guide on a shelf in Jamaica.
  ὄρος = oros | Ancient Greek | mountain
    ~orogeny = orogenies, orogenic | English | birth of mountains | How mountains are born. India ran into Asia about 50 million years ago, and it’s still pushing. Everest still gains a few millimeters a year.
    Ὀρειάς = oreias | Ancient Greek | mountain nymph
      ~oread = oreads | English | mountain nymph | A nymph who lives in the mountains. Echo was one, until she lost everything but the ends of other people’s sentences.
! rear | the back of something | Latin retro, behind.
!! river = arrive, rivers | Latin ripa, the bank. It’s full of water, and it’s no relation. // The word for a small brook would be.
!! oracle = oral, adore | Latin orare, to speak.
!! orbit = orbital | Latin orbita, the track of a wheel.
!! order = ordinary, ordinal | Latin ordo, a row.
!! ornament = adorn, ornate | Latin ornare, to fit out.
!! horizon = horizontal | Greek horizein, to draw a border. The sun does get up there.
! east = dawn, morning, sun, Asia, compass, direction, China, west, silk, express, map, spice | In the same direction, but from other roots.
! climb = stand, wake, awake, stir, up, lift, grow, ascend, jump, bird, mountain | That’s the meaning of the root, from other words.

# stupid
? The root bangs its fist on the table. It’s {at the back of the orchestra = timpani ~ drums, kettledrum}, {in a voice you know from one hello = timbre}, {in a joke about Scotsmen and money = stereotype}, {in a sentance like this one = typo}, and {in Cinderella’s kitchen = stepmother}.
*(s)tewp- | PIE | to hit, to push
  stupēre | Latin | to be stunned
    ~stupid = stupidity, stupidly, stupidest | English | stunned | Latin for stunned, as if you’d been hit on the head. It wore off after a while. That was the difference from a fool.
    ~stupor = stupors | English | being stunned
    ~stupefy = stupefied, stupefying | English | to stun
    ~stupendous = stupendously | English | stunning | The same blow on the head, but you enjoy it. People say it of cathedrals, and salesmen of mattresses.
  τύπτω = typto | Ancient Greek | to hit
    τύπος = typos | Ancient Greek | mark of a blow
      ~type = types, typed, typing, typist, typical, typically, typewriter | English | mark of a blow | Greek for the dent that a blow leaves, as on a coin. For 500 years metal letters hit the paper. Now it’s only your thumbs.
      ~typography = typographer, typographic, typographical | English | writing with marks
        ~typo = typos | English | mark | Short for a printer’s mistake. A Bible of 1631 lost one little word, and the seventh commandment said: “Thou shalt commit adultery.”
      ~stereotype = stereotypes, stereotyped, stereotypical | English | solid print | A solid metal plate, to print the same page over and over without setting it again. In 1922 a journalist saw that we have those in our heads.
      ~prototype = prototypes | English | first mark
      ~archetype = archetypes, archetypal | English | first stamp | The first stamp, from which all the others were made. Jung thought that we’re all born with the same set: a hero, a trickster, a wise old man.
    τύμπανον = tympanon | Ancient Greek | drum
      tympanum | Latin | drum
        ~tympanum | English | eardrum
        timpani | Italian | drums
          ~timpani = timpanist, tympani | English | drums | Copper kettles with a skin on top. They came west with Turkish cavalry, one on each side of a horse. Haydn used them to wake up the English.
        timbre | French | drum, little bell
          ~timbre = timbres | English | drum | A drum, then a little bell, then the way that a bell sounds. It’s why a cello and a clarinet can play the same note and nobody mixes them up.
          ~timbrel = timbrels | English | small drum | Miriam danced with one after the Red Sea had closed again. At least, in the King James Bible she did. Today she’d have a tambourine.
  stēap | Old English | high, sheer
    steep = steeper, steepest, steeply, steepness | English | high, sheer
    stēpel | Old English | high tower
      steeple = steeples, steeplechase | English | high tower | In 1752, it’s said, two Irishmen raced on horseback from one church to another, straight across the fields. You could see the finish from the start.
  stēopmōdor | Old English | a bereaved child’s new parent
    stepmother = stepfather, stepson, stepdaughter, stepbrother, stepsister, stepchild | English | one for the bereaved | The first half meant bereaved, perhaps “pushed out”: it was about the orphan. In the Grimms’ first Snow White, the queen was no stepmother. She was the real one.
! stump = stub, stubble, stubborn | Perhaps. They come from this root, or from one that lives next door.
! study = student, studio, studious | Latin studere, to be eager. It may be from a brother of this root, which is hard to believe in May.
!! step = steps, stepped, stairs | Old English steppan, to tread. // It isn’t the one in Cinderella.
!! typhoon = typhoons | Chinese for a big wind, with some help from a Greek monster.
!! stomach = stomachs | Greek stoma, a mouth.
!! timber = timbers | Old English for a building, and then what you need for one.
!! stew = stove, stewed | Greek typhos, steam. It’s about a hot bath.
!! stoic = stoicism | Greek stoa, the porch where they taught.
! dumb = dull, fool, idiot, foolish, smart, silly, moron, dunce, slow, brain, ignorant, clever, intelligent, dense, mistake | That’s what it means now, but from other roots.
! hit = beat, strike, push, punch, blow, knock, drum, slap, stun, stunned, shove, bang | That’s the meaning of the root, from other words.

# alloy
? The root ties its shoes twice. It’s {in a long point at Wimbledon = rally}, {between two bones = ligament ~ tendon, cartilage}, {in a jungle, with an ape-man on it = liana}, {in music that never lifts its feet = legato}, and {in what you don’t bring up at dinner = religion}.
*leyǵ- | PIE | to bind
  ligāre | Latin | to bind
    alligāre | Latin | to bind to
      aloiier | Old French | to bind together
        ~alloy = alloys, alloyed, unalloyed | English | to bind together | The first good one was bronze: copper with a little tin. After that, nobody was afraid of a man with a copper sword.
      alier | Old French | to join
        ~ally = allies, allied, alliance, alliances | English | to join
        ralier | Old French | to join again
          ~rally = rallies, rallied, rallying | English | to join again | At first it was for soldiers who had run away, and were brought together again. At Wimbledon in 2010, two men went on with it for eleven hours, over three days.
    religāre | Latin | to tie fast
      ~rely = relies, relied, relying, reliable, reliance, reliant | English | to tie fast
      religiō | Latin | bond, awe
        ~religion = religions, religious, religiously | English | bond | Probably a bond with the gods. Cicero thought it came from reading everything twice. So people have disagreed about it from the start.
    ~ligament = ligaments | English | band | It ties one bone to the next. When a skier hears a pop in the knee, it was one of these.
    lien | French | bond
      ~lien = liens | English | bond | It ties your house to the bank. In France it’s also what you click on, on a web page.
    ~ligature = ligatures | English | tying | For a surgeon it’s a thread, for a clarinetist a clamp, and for a printer it’s two letters that hold hands, like æ.
    lier | French | to bind
      liaison | French | binding
        ~liaison = liaisons, liaise | English | binding | A cook’s word first: it was the egg yolk that binds a sauce. Officers and lovers came to it later.
      liane | French | climbing plant
        ~liana = lianas | English | climbing plant | Probably “the one that binds”. It ties the treetops of a rainforest together. It’s rooted in the ground, which Tarzan never mentions.
      ~liable = liability, liabilities | English | bound
    legare | Italian | to bind
      ~legato | English | bound | Italian for “bound”: every note waits until the next one has come. A piano can’t do that. A good pianist makes sure you don’t notice.
      lega | Italian | pact
        ~league = leagues | English | pact
    ~oblige = obliges, obliged, obliging, obligation, obligations, obligatory | English | to bind
    ferlier | Old French | to bind tight
      ~furl = furls, furled, unfurl, unfurled, unfurling | English | to bind tight | Probably French for “to bind tight”. You do it to a sail, a flag or an umbrella, and the wind has to go and bother somebody else.
! league | about three miles | A Gaulish measure. The Nautilus went 20,000 of them, and that’s how far, not how deep.
!! alligator = alligators | Spanish el lagarto, the lizard.
!! alley = alleys | French aller, to go.
!! legal = law, loyal, privilege, legislate | Latin lex, the law. It ties your hands, but not in this way.
!! colleague = college, delegate | Latin collega, someone chosen along with you.
!! allegiance = liege | An old Germanic word, probably for a free man.
! metal = brass, bronze, steel, silver, tin, gold, copper, nickel, mixture, mix, iron, wheels, blend, zinc, titanium, aluminum, car | That’s what it means now, but from other roots.
! tie = rope, knot, bind, string, bond, chain, band, lace, cord, fasten, join, wrap | That’s the meaning of the root, from other words.

# galaxy
? The root is white and comes from a cow. Its relatives {grow in a salad bowl = lettuce}, {foam on top of a coffee = latte}, and {came to life out of marble for a lovesick sculptor = Galatea}.
*ǵlak- | PIE | milk
  γάλα = gala, galaktos | Ancient Greek | milk
    γαλαξίας = galaxias | Ancient Greek | milky
      ~galaxy = galaxies, galactic | English | the milky one | Greek galaxias kyklos, “the milky circle”: the band of light across the sky, which the Greeks said was milk spilled by Hera. Every other galaxy is named after ours.
    ~Galatea | English | milk-white | Greek Galateia, “milk-white”: a sea nymph, and in later tellings the statue Pygmalion carved and fell in love with. George Bernard Shaw turned her into Eliza Doolittle.
  lac = lactis | Latin | milk
    lactūca = lactuca | Latin | the milky plant
      laitue | Old French | lettuce
        ~lettuce = lettuces | English | milky plant | Latin lactuca, from lac, milk: cut a lettuce stalk and a milky sap seeps out. The ancients thought it would help you sleep.
    latte | Italian | milk
      ~latte = lattes | English | milk | Italian caffè latte, “milk coffee”. Order a latte in Italy and you may well be handed a glass of milk.
    ~lactose | English | milk sugar | French lactose, milk sugar. Most adults in the world can’t digest it; the ones who can mostly descend from people who kept cows or goats.
    ~lactic | English | of milk | Latin lac, milk. Lactic acid was first found in sour milk, in 1780, and it is what makes yogurt and sourdough sour.
    lacteus | Latin | milky
      ~lacteal = lacteals | English | milky | Latin lacteus, milky. The lacteals are tiny vessels in the gut that carry away the fat from your dinner, and they look like threads of milk.
    lactāre = lacto | Latin | to give milk
      ~lactation | English | giving milk | Latin lactatio, from lactare, to give milk. Doctors and dairy farmers say lactation, where everyone else says nursing.
+ lac | English | lactate, lactobacillus, lactoferrin
+ γάλα | English | galactose
! milk = milky, Milky Way, dairy | The meaning of the root, but English milk is from another one.
!! cream = creamy, butter, cheese, yogurt | From the same dairy, from other roots.
!! gallon = gallons | It sounds milky enough, but it comes from Medieval Latin galleta, a bucket, from another root.
! star = stars, planet, comet, nebula, universe | All up there. Now look for the milk.
! salad = salads, kale, spinach, arugula | The right bowl. Now look for what grows in it.
!! gala | Old French gale, merrymaking, by way of Italian. No milk is served.

# season
? The root scatters grain over plowed earth. Its relatives {train young priests = seminary}, {spread a rumor far and wide = disseminate}, {plant the ideas a whole school of thought grows from = seminal}, {put a professor and a dozen students around one table = seminar}, and {hide in the core of every apple = seed ~ pip}.
*seh₁- | PIE | to sow
  serere = sero | Latin | to sow
    satiō = satio | Latin | a sowing
      seison | Old French | sowing time
        ~season = seasons, seasonal, seasoning | English | sowing time | Latin satio, a sowing: the season was the time to plant. To season food came later, from ripening fruit to making anything just right.
    sator | Latin | a sower | Latin sator, a sower. It sits in the SATOR square, a palindrome scratched on a column at Pompeii: SATOR AREPO TENET OPERA ROTAS reads the same four ways.
    sēmen | Latin | a seed
      sēminārium | Latin | a seed plot
        ~seminary = seminaries | English | a seed plot | Latin seminarium, a nursery for seedlings. The Church borrowed it for the schools where priests are grown.
        ~seminar = seminars | English | a seed plot | German Seminar, from Latin seminarium, a seed plot: a small class where young scholars are raised. German universities made it the model in the 1800s.
      dissēmināre = dissemino | Latin | to sow widely
        ~disseminate = dissemination | English | to scatter seed | Latin disseminare, to sow far and wide. News, rumors and germs are all scattered the way a farmer scatters seed.
      sēminālis | Latin | of seed
        ~seminal | English | of seed | Latin seminalis, of seed. A seminal book plants ideas that keep sprouting in other people’s work for decades.
  *sēdiz | Proto-Germanic | seed
    sǣd | Old English | seed
      seed = seeds, seedy | English | something sown | Old English sǣd, “what is sown”. A seedy place has gone to seed, like a garden left alone too long.
  *sēaną | Proto-Germanic | to sow
    sāwan | Old English | to sow
      sow = sowed, sown, sowing | English | to sow | Old English sawan, to sow. You reap what you sow, writes Paul. The sow in the pigpen is another word entirely.
+ sēmen | English | seminarian, insemination
!! semester = semesters | Sex mensis, six months, from another root.
!! semolina | Latin simila, fine flour, from another root.
!! Saturn = Saturday | The Romans linked him with planting, but the name is probably Etruscan, from another root.
! salt = pepper, spice | What seasoning means now. What did season mean first?
! plant = plants, plow, harvest | Other farm work, from other roots.

# senate
? The root has lived a long time. Its relatives {grumble behind the counter = surly}, {ran a medieval lord’s household = seneschal}, and {pocket the profit when money is printed = seigniorage}.
*sen- | PIE | old
  senex | Latin | an old man
    senātus | Latin | council of elders
      ~senate = senates, senator, senatorial | English | council of elders | Latin senatus, from senex, an old man: Rome’s council of elders. The minimum age for the US Senate is thirty, which Cicero would have thought rather young.
    senīlis | Latin | of old age
      ~senile = senility | English | of old age | Latin senilis, belonging to an old man. Once it just meant aged; now it means a mind that is going, which is unfair to most old men.
    senēscere = senesco | Latin | to grow old
      ~senescent = senescence | English | growing old | Latin senescere, to grow old. Gardeners know senescence as the yellowing of leaves in autumn, a plant getting on in years.
    senior | Latin | older
      ~senior = seniors, seniority | English | older | Latin senior, older, the comparative of senex. A senior in an American high school is a ripe old seventeen.
      seigneur | Old French | a lord
        ~seigniorage | English | lordship | Old French seigneurage, the lord’s right to mint money and keep the profit. Central banks still earn seigniorage when they print notes worth more than the paper.
        sire | Old French | a lord
          ~sir = sire | English | lord | Old French sire, from Latin senior, “elder”. Calling a man sir is calling him your elder, whatever his age.
            ~surly = surlier | English | lordly | Once sirly, “like a sir”: lordly and haughty. The arrogance soured into rudeness, and the spelling drifted to surly.
  *sinistaz | Proto-Germanic | oldest
    siniskalk | Frankish | the oldest servant
      ~seneschal = seneschals | English | the oldest servant | Frankish siniskalk, “oldest servant”: the steward who ran a medieval lord’s household. His colleague the marshal was the horse servant.
+ senex | English | senatorship
! old = elder, elderly, aged | The meaning of the root, from other roots.
!! sirloin | Not a knighted cut of beef, whatever the legend says: French surlonge, “above the loin”.
!! sinister | It sounds like a cousin, but Latin sinister means left, from another root.
! council = parliament, congress | Other assemblies, other roots.
!! signal = sign, signature | Signore sounds close, but sign is Latin signum, from another root.

# focus
? The root is the fire in the middle of a house. Its relatives {come out of the oven full of dimples = focaccia}, {ring the bell that sends teenagers home = curfew}, and {hold the crowd at intermission = foyer ~ lobby}.
focus | Latin | hearth
  ~focus = focuses, foci, focused, focal | English | hearth | Latin focus, the family hearth. Kepler borrowed it in 1604 for the point where a lens gathers sunlight hot enough to light paper, and the word has been sharpening ever since.
  focārium | Medieval Latin | fireplace
    foyer | French | hearth, home
      ~foyer = foyers | English | hearth | French foyer, the hearth. Old theaters were unheated, so between acts the audience crowded into the one room with a fire, and the lobby kept the name.
  focācius | Latin | of the hearth
    focaccia | Italian | hearth bread
      ~focaccia | English | hearth bread | Latin panis focacius, bread baked in the ashes of the hearth. The dimples are pressed in with fingertips, so the olive oil has somewhere to pool.
      μπουγάτσα = bougatsa | Greek | custard pie | Greek bougatsa, a custard pie in flaky pastry, from the same hearth bread, perhaps by way of Turkish. In Thessaloniki it is breakfast, dusted with sugar and cinnamon.
  feu | French | fire
    cuevrefeu | Old French | cover the fire
      ~curfew = curfews | English | cover the fire | Old French cuevrefeu, “cover the fire”: an evening bell told every house to bank its hearth, so the wooden streets would not burn down. Now it tells teenagers to come home.
  focīlis | Vulgar Latin | of fire
    fusil | French | flintlock
      ~fusillade = fusillades | English | volley of shots | French fusiller, to shoot, from fusil, the flintlock gun, named for the steel that struck sparks from its flint. A fusillade is many of them firing at once.
      ~fusilier = fusiliers | English | musketeer | French fusilier, a soldier with a fusil, the light flintlock. British regiments kept the name for centuries after the flintlocks went to museums.
  focālia | Vulgar Latin | firewood
    fouaille | Old French | firewood
      ~fuel = fuels, fueled, fueling, refuel | English | firewood | Old French fouaille, firewood for the hearth. For most of history fuel meant wood, and the right to gather it from the lord’s forest was written into leases.
  hogar | Spanish | home | Spanish hogar, first the hearth and now the home it warms. Spanish kept the fire too: fuego, as in Tierra del Fuego, named for the campfires Magellan saw along its shore.
! fire = fires, flame, blaze | Plain English fire, from another root.
!! fuse = fuses | Latin fusus, melted, from another root, despite the sparks.
!! furnace = oven | Latin fornax, an oven, from another root.
! hearth | Plain English hearth, from another root.
! pizza | Italian, from another root, though it shares the oven.
!! lobby | Medieval Latin lobia, a covered walk, from another root.

# ditto
? The root points things out. Its relatives {rule Rome for six months in an emergency = dictator}, {stand at the front of a classroom = teacher}, and {drop into a turnstile slot = token}.
*deyḱ- | PIE | to show, to point out
  dīcere = dico | Latin | to say
    dictus | Latin | said
      detto | Italian | said
        ~ditto = dittos | English | said | Tuscan ditto, “said”: merchants wrote it in ledgers for “the said month”, rather than write it out again. Two small marks under a word still say it once more.
    ~dictator = dictators, dictatorship | English | one who says | Latin dictator, one who gives orders: a Roman given total power for six months in a crisis. Cincinnatus gave it back after about two weeks and went home to plow.
    ~verdict = verdicts | English | truly said | Latin vere dictum, “truly said”, by way of Anglo-French. A verdict is what twelve jurors are willing to swear is true.
    iūdex = iudex | Latin | judge
      ~judge = judges, judgment, judgement | English | one who says the law | Latin iudex, from ius, law, and dicere, to say: the one who speaks the law aloud, so it holds.
  index | Latin | pointer
    ~index = indexes, indices | English | pointer | Latin index, a pointer, the finger that shows the way. A book’s index points you to the page, and so does the finger beside your thumb.
  δείκνυμι = deiknumi | Ancient Greek | to show
    παράδειγμα = paradeigma | Ancient Greek | example
      ~paradigm = paradigms | English | example | Greek paradeigma, an example shown side by side. Thomas Kuhn made the paradigm shift famous in 1962, and meetings have been shifting them ever since.
  *taikną | Proto-Germanic | sign
    tācen | Old English | sign
      token = tokens | English | sign | Old English tacen, a sign. A token of love shows a feeling, and a subway token showed you had paid.
    tǣcan | Old English | to show
      teach = teaches, taught, teacher, teachers | English | to show | Old English tæcan, to show, to point out. A teacher was first someone who pointed the way, long before anyone handed out homework.
  zeigen | German | to show | German zeigen, to show. The index finger is the Zeigefinger, the showing finger, and the hands of a clock are its Zeiger, its pointers.
  digitus | Latin | finger
    ~digit = digits, digital | English | finger | Latin digitus, a finger, perhaps the pointing one, though not everyone agrees on the root. People counted on their fingers, so the ten digits became numbers.
+ dīcere | English | dictate, dictation, diction, dictionary, predict, prediction, contradict, edict
+ index | English | indicate, indication, indicator
!! dot = dots | Plain English, from another root.
!! duplicate = duplicates | Latin duplex, double, from another root.
! same | Plain English same, from another root.
! repeat = repeats | Latin repetere, to seek again, from another root.
! quote = quotes | Medieval Latin quotare, to number, from another root.
!! copy = copies | Latin copia, plenty, from another root.

# martyr
? The root keeps things in mind. Its relatives {wear black at a funeral = mourn}, {fill a book with an old general’s life = memoir ~ autobiography}, and {go around the office to be deleted unread = memo ~ spam, email}.
*(s)mer- | PIE | to remember
  μάρτυς = martus | Ancient Greek | witness
    ~martyr = martyrs, martyrdom | English | witness | Greek martus, a witness: one who remembers and testifies. Christians who died rather than deny their faith bore witness with their lives, and the word took their meaning.
  memor | Latin | mindful
    memoria | Latin | memory
      ~memory = memories, memorial, memorize | English | mindfulness | Latin memoria. Ancient orators memorized long speeches by placing each part in a room of an imaginary palace, then walking through it.
      ~memoir = memoirs | English | a remembrance | French mémoire, a memory: then a whole book of them. Augustine’s Confessions, written around 400, is often called the first autobiography.
    memorandum | Latin | a thing to remember
      ~memo = memos, memorandum, memoranda | English | to be remembered | Latin memorandum, a thing that must be remembered. Office memos are remembered for about as long as it takes to delete them.
    memorāre = memoro | Latin | to bring to mind
      rememorārī = rememoror | Late Latin | to recall
        ~remember = remembers, remembered, remembrance | English | to recall | Old French remembrer, to bring to mind again. Remembrance Day falls on the eleventh day of the eleventh month, with a silence at the eleventh hour.
      commemorāre = commemoro | Latin | to bring to mind together
        ~commemorate | English | to remember together | Latin commemorare, to call to mind together. A commemorative stamp is a memorial small enough to lick.
  *murnaną | Proto-Germanic | to mourn
    murnan | Old English | to mourn
      mourn = mourns, mourning, mourner, mournful | English | to remember with sorrow | Old English murnan, to grieve, probably from the root of remembering: mourning is memory that hurts. Victorian widows wore black for two years.
  स्मृति = smriti | Sanskrit | what is remembered | Sanskrit smriti, what is remembered: the Hindu texts handed down by people, as against sruti, what was heard: the revealed scriptures.
!! saint = saints | Latin sanctus, holy, from another root.
! witness | Plain English witness, from another root.
!! martial | Latin Martius, of Mars, from another root.
!! mortal = mortality | Latin mors, death, from another root, though just as grim.
! remind = reminder | Plain English, from another root, though it means much the same.
! hero = heroes | Greek heros, from another root.

# insomnia
? The root sleeps. Its relatives {walk castle halls washing imaginary blood off their hands = somnambulist ~ sleepwalker}, {put a volunteer into a trance on stage = hypnosis}, and {make Beatrix Potter’s bunnies drowsy after too much lettuce = soporific}.
*swep- | PIE | to sleep
  somnus | Latin | sleep
    ~insomnia = insomniac, insomniacs | English | sleeplessness | Latin insomnia, from in-, not, and somnus, sleep. Counting sheep barely helps, one study found; picturing a calm waterfall works better.
    ~somnolent = somnolence | English | sleepy | Latin somnolentus, sleepy. A somnolent afternoon lecture is the cheapest sleeping pill on any campus.
    ~somnambulist = somnambulism, somnambulists | English | sleepwalker | Latin somnus, sleep, and ambulare, to walk. Lady Macbeth is the stage’s best-known sleepwalker, washing her hands in her sleep.
  sopor | Latin | deep sleep
    ~soporific = soporifics | English | sleep-making | Latin sopor, deep sleep. Beatrix Potter warned that eating too much lettuce is soporific, at least for bunnies.
  ὕπνος = hupnos | Ancient Greek | sleep
    Ὕπνος = Hypnos | Ancient Greek | the god of sleep | Greek Hypnos, the god of sleep and twin brother of Thanatos, death. His son Morpheus brought dreams, and lent his name to morphine.
    ~hypnosis = hypnotic, hypnotize, hypnotist, hypnotism | English | a sleep | Greek hupnos, sleep: the trance looked like sleep to James Braid, the Scottish doctor who named it in the 1840s. He later wished he hadn’t: patients stay awake.
  swefn | Old English | sleep, dream
    sweven = swevens | English | dream | Old English swefn, sleep and dream. Chaucer still used sweven for a dream, before the word itself fell asleep.
  स्वप्न = svapna | Sanskrit | sleep, dream | Sanskrit svapna, sleep and dream. Indian philosophy counts it as the mind’s second state, between waking and deep dreamless sleep.
  сон = son | Russian | sleep, dream | Russian son, sleep or dream, the same root with its first sounds worn away. A dream that comes true is son v ruku, a dream into the hand.
! sleep = slept, asleep | Plain English sleep, from another root.
! nap = naps | Plain English nap, from another root.
! dream = dreams | Plain English dream, from another root.
!! morphine | Greek Morpheus, the god who shaped dreams, from another root.
!! coma | Greek koma, deep sleep, from another root.
!! siesta | Spanish, from Latin sexta, the sixth hour: another root.

# calculate
? The root is limestone, or a little pebble of it. Its relatives {build the white cliffs of Dover = chalk}, {harden into a skeleton = calcium}, and {lay a giant’s road of stone columns off the coast of Ireland = causeway}.
calx | Latin | limestone, a pebble
  calculus | Latin | a little pebble
    ~calculate = calculates, calculated, calculating, calculation | English | to count with pebbles | Latin calculare, to reckon with pebbles on a counting board. A calculated risk is one whose pebbles have all been counted first.
    ~calculator = calculators | English | a reckoner | First a person who calculated, then a machine. The first pocket calculators of the early 1970s cost several hundred dollars, and did little more than add and multiply.
    ~calculus = calculi | English | a pebble | Latin calculus, a little stone. Newton and Leibniz fought for years over who invented the calculus, and dentists still scrape off the other kind, the stony tartar on your teeth.
  ~chalk = chalky, chalkboard | English | lime | Old English cealc, from Latin calx. The white cliffs of Dover are chalk: the shells of countless tiny sea creatures, pressed into rock.
  ~calcium | English | lime | Humphry Davy isolated it in 1808 and named it after calx, lime. An adult skeleton holds about a kilogram of it.
  ~calcify = calcified, calcification | English | to turn to lime | Modern Latin, from calx. Arteries calcify with age, and so, some say, do opinions.
  calciāta | Vulgar Latin | paved with lime
    caucie | Old French | a raised road
      ~causeway = causeways | English | a paved road | Old Northern French caucie, a raised road, with an English way added. The Giant’s Causeway in Ireland is 40,000 basalt columns, laid down, the legend says, by a giant on his way to Scotland.
  Kalk | German | lime | German Kalk, lime, and Kalkstein, limestone. Germans wage a constant war on Kalk, the limescale that furs up their kettles.
+ calx | English | calcite, calcareous, calcine
! count = counting | Latin computare, from another root.
! compute = computer | Latin computare, from another root.
!! abacus | Greek abax, a counting board, from another root.
!! recalcitrant | Latin calx, heel: kicking back. Same spelling, but another word.
!! inculcate | Latin calx, heel: stamping something in. Same spelling, but another word.
! pebble = pebbles | Plain English pebble, from another root.
! lime = limestone | Plain English lime, from another root.

# delirious
? The root follows a track, like a plow in its furrow. Its relatives {are what school is for = learn}, {fill the notebooks of anyone collecting old songs and sayings = lore}, {are the wooden foot a cobbler builds a shoe on = last}, and {keep Paul Bunyan and Bigfoot alive = folklore}.
*leys- | PIE | a track, a furrow
  līra | Latin | furrow | Latin lira, a furrow. Roman farmers plowed in straight lines, and anyone who wandered out of his furrow had gone de lira, off the track.
    dēlīrāre = deliro | Latin | to go off the furrow
      ~delirious = delirium, deliriously | English | off the furrow | Latin delirare, to go off the furrow. Delirium tremens, the drunkard’s shakes, is Latin for “trembling madness”.
  *laistiz | Proto-Germanic | track
    last = lasts, lasted, lasting, everlasting | English | track; to follow on | Old English laest, a footprint, gave the cobbler’s last, the wooden foot a shoe is built on. Its verb, laestan, to follow a track, gave to last: to keep going.
  *laizō | Proto-Germanic | teaching
    lore = lores | English | teaching | Old English lar, teaching: what you know by following the tracks of those before you. Dragon lore, sea lore, family lore.
      folklore = folklorist | English | the people’s lore | Coined in 1846 by William Thoms, who wanted a good Saxon word to replace “popular antiquities”. French, Spanish, Italian and Russian all borrowed it whole.
  *liznōną | Proto-Germanic | to learn
    learn = learns, learned, learnt, learning, learner | English | to follow the track | Old English leornian, from a root meaning a track: to learn is to follow the trail someone else has left. A learned judge has two syllables.
  lehren | German | to teach | German lehren, to teach: a Lehrer is a teacher, and a Lehrling an apprentice, still following the track.
  Gleis | German | track | German Gleis, a railway track, from the same root. At a German station your train leaves from Gleis 7, track seven, probably on time.
! mad = madness | Plain English mad, from another root.
!! crazy = craze | Plain English craze, to crack, from another root.
! rave = raving | Old French raver, from another root.
! fever = feverish | Latin febris, from another root.
! teach = teacher | Plain English teach, from another root.
!! lyre = lyres | Greek lyra, from another root, though it sounds the same in Latin.

# fierce
? The root is a wild beast. Its relatives {were once an antidote to snakebite and are now a sticky syrup = treacle}, {stomped across the Cretaceous on beast-feet = theropod}, and {are cats that went back to the wild = feral}.
*ǵʰwer- | PIE | wild animal
  ferus | Latin | wild
    fiers | Old French | wild, proud
      ~fierce = fiercely, fierceness | English | wild | Old French fiers, from Latin ferus, wild. Fierce first described animals, then knights, and now, in fashion magazines, a good pair of boots.
    ~feral = ferals | English | gone wild | Latin ferus, wild. A feral cat was born to tame ones but has gone back to the wild, and Australia has millions of them, hunting native birds.
    ferōx | Latin | wild-looking
      ~ferocious = ferocity, ferociously | English | wild-looking | Latin ferox, wild-eyed. The wolverine, ferocious for its size, will drive a bear off its dinner.
  θήρ = ther | Ancient Greek | wild beast
    θηριακή = theriake | Ancient Greek | antidote to bites
      theriaca | Latin | antidote
        ~treacle | English | antidote | Greek theriake, a cure for wild animal bites, made with up to 64 ingredients, viper flesh among them. Sweetened with syrup, it gave its name to the syrup itself.
    ~theropod = theropods | English | beast-foot | Greek ther, beast, and pous, foot: the meat-eating dinosaurs, Tyrannosaurus among them. Birds are their living descendants.
    ~megatherium | English | great beast | Greek mega, great, and therion, beast: a ground sloth the size of an elephant, named in 1796 by Georges Cuvier from bones found in Argentina.
  зверь = zver | Russian | wild beast | Russian zver, a wild beast. A zverinets is a menagerie, and zverstvo, beastliness, is an atrocity.
  žvėris = zveris | Lithuanian | wild beast | Lithuanian zveris, a beast. Lithuanian kept the old sounds of the root almost unchanged, as it often does.
! wild = wilder | Plain English wild, from another root.
! beast = beasts | Latin bestia, from another root.
!! savage = savages | Latin silvaticus, of the woods, from another root.
! fear = feared | Plain English fear, from another root.
!! ferry = ferries | Plain English ferry, from another root, despite the sound.
!! ferret = ferrets | Latin furo, a thief, from another root.

# leash
? The root doesn’t try very hard. It’s {on a hot dog = relish}, {in a landlord’s desk = lease}, {in the medicine cabinet = laxative}, {in a free market = laissez-faire}, and {in what Romantic poets do on a sofa = languish}.
*sleh₁g- | PIE | to be slack
  laxus | Latin | loose
    ~lax = laxity | English | loose
    ~relax = relaxes, relaxed, relaxing, relaxation | English | to loosen again | Latin relaxare. Doctors first did it to muscles and bowels. People did it to themselves only later, when they were told to.
    ~laxative = laxatives | English | loosening | It loosens. Chaucer already mentions one, and it’s for a rooster with bad dreams.
    laxāre | Latin | to loosen
      laissier | Old French | to let go
        ~leash = leashes, leashed, unleash, unleashed | English | letting go | Old French laisse: probably what you let the dog run on. So it’s named for the wrong end of the walk.
        ~lease = leases, leased, leasing, lessee, lessor, leaseholder | English | letting go | Old French for letting go: the owner lets go of a house for a year, and doesn’t let go of the deposit.
        laisser faire | French | let them do it
          ~laissez-faire = laissez faire | English | let them do it | Around 1680 a French minister asked some merchants what he could do for them. Leave us alone, said one, and economists have quoted him ever since.
      relaissier | Old French | to leave behind
        ~relish = relishes, relished, relishing | English | aftertaste | Old French reles, what’s left behind on your tongue. First it was only a taste, then the pleasure of it, and then something with pickles.
        ~release = releases, released, releasing | English | to let go again
      laschesse | Old French | slackness
        ~laches | English | slackness | A lawyer’s word, said like “latches”. You knew about it, you did nothing for years, and now you want your money. Too late, says the judge.
  *slakaz | Proto-Germanic | loose
    slæc | Old English | loose
      slack = slacks, slacker, slackers, slacken, slackened, slacking | English | loose | In 1918 Americans used the noun with -er for men who dodged the army. In the 1990s it was a way of life, with a couch.
    slacian | Old English | to loosen
      slake = slakes, slaked, slaking | English | to loosen | Old English slacian. You can do it to a rope, a fire, or a thirst. They all let go of you a little.
  languēre | Latin | to be faint
    ~languid = languidly, languor, languorous | English | faint | Latin languidus. In a poem it’s a lady on a sofa. In a cat, it’s the time between two meals.
    ~languish = languishes, languished, languishing | English | to grow faint | People used to do it for love. Now it’s done in prisons, and by mail in a spam folder.
!! lash = eyelash, lashes | Perhaps from the sound of a whip.
!! lasso = lace, latch | Latin laqueus, a noose. It also holds animals, but it’s no relation.
!! leech | Old English laece, a worm that sucks blood. It never lets go.
!! language = tongue, linguist, lingo, bilingual | Latin lingua, the tongue.
! delay = relay, relays | Old French laier, to leave. It may belong here, or to an old Germanic word. Nobody has settled it.
! lag = laggard | Nobody knows. It fits so well that it’s suspicious.
! dog = walk, collar, puppy, bark, rope, strap, lead, chain, pet, muzzle, park, harness, cord | On the same walk, but from other roots.
! loose = loosen, lazy, limp, weak, tired, free, idle, rest, sloppy | That’s the meaning of the root, from other words.

# ditch
? The root pins things to the wall. It’s {in your lower leg = fibula}, {around the lowest fields in Holland = dike ~ levee, dam}, {in a library drawer, with tiny pages = microfiche}, {above an altar = crucifix}, and {around Marie Antoinette’s shoulders = fichu}.
*dʰeygʷ- | PIE | to stick in, to fix
  dīc | Old English | trench, wall
    ditch = ditches, ditched, ditching | English | trench, wall | If you make a trench, you get a wall for free. Old English had one word for both. This is the half with the water in it.
    dig = digs, digging, dug, digger, diggers | English | to make a trench
  dík | Old Norse | trench, wall
    ~dike = dikes, dyke, dykes | English | trench, wall | The half that you can stand on. The boy who saved Haarlem with his finger isn’t Dutch. An American wrote about him in 1865, and the Dutch put up a statue for the tourists.
  fīgere | Latin | to fasten
    fībula | Latin | clasp
      ~fibula = fibulas, fibulae | English | clasp | Latin for a clasp, a kind of safety pin. Next to the shinbone, the thin one looks like the needle of it.
    fīxus | Latin | fastened
      ~fix = fixes, fixed, fixing, fixture, fixtures, fixation, fixate | English | fastened
      ~affix = affixes, affixed | English | fastened to
      ~prefix = prefixes | English | fastened in front
      ~suffix = suffixes | English | fastened behind
      ~crucifix = crucifixes, crucify, crucified, crucifixion | English | fastened to a cross | For hundreds of years, Christians hardly ever made one. It would have been like wearing a little electric chair.
    trānsfīgere | Latin | to pierce through
      ~transfix = transfixes, transfixed, transfixing | English | to pierce through | To put a spear right through someone. Since nobody moves much after that, you can also do it with a look.
    ficher | French | to drive in
      fiche | French | peg, card
        ~microfiche = microfiches, fiche | English | small card | In French it was a peg, then a card you pinned up, then a card with notes. This one holds a hundred pages of an old newspaper, and gives you a headache.
      fichu | French | stuck on
        ~fichu = fichus | English | stuck on | A bit of lace that’s been stuck around the neck in a hurry. In French the word also means “done for”, and in 1789 it was.
    fincar | Spanish | to stay put
      ~finca = fincas | English | where you stay put | A Spanish country estate, where you’ve put down your stakes. Hemingway had one in Cuba, and wrote The Old Man and the Sea there, among some fifty cats.
    suffīgere | Latin | to fasten underneath
      soffitto | Italian | ceiling
        ~soffit = soffits | English | ceiling | The underside of an arch, a stair, or the part of a roof that sticks out. You’ve seen thousands. Only builders and wasps ever think about it.
!! figure = fiction, effigy, figures | Latin fingere, to shape with your hands.
!! fetish = fetishes | Portuguese feitiço, something made by magic.
!! fiber = fibre, fibers | Latin fibra, a thread.
!! dish = disk, disc, dishes | Greek diskos, something you throw.
!! stitch = stitches | Old English stice, a prick.
!! digit = digital, digits | Latin digitus, a finger. It’s only good for a very small hole.
! trench = hole, canal, moat, road, water, mud, drain, gutter, channel, shovel, abandon, dump, car, field, culvert | That’s what it means now, but from other roots.
! pin = nail, attach, glue, fasten, stick, stuck, screw, clasp, needle, stake, repair, mend | That’s the meaning of the root, from other words.
`;

// Trees for the title screen. None of them may be about a puzzle word, or they'd give answers away.

export const DEMO = String.raw`

# Cognillion
*ǵenh₁- | PIE | to give birth
  *kunją | Proto-Germanic | family
    cynn | Old English | family
      kin | English
  *kindą | Proto-Germanic | child
    Kind | German | child
  nāscī | Latin | to be born
    nātūra | Latin | birth
      ~nature | English
    cognātus | Latin | born together
      ~cognate | English
        Cognillion | English
  γένος = genos | Ancient Greek | birth, kind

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
