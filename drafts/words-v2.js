// The word list of version 2, kept for ideas. Nothing uses this file.
// The word list. This is the file to edit when you want to add or fix words.
//
//   # night                         starts a puzzle; the word the player is shown
//   *nókʷts | PIE | night           one word per line: form | language | meaning | rarity
//     nox | Latin | | 2             indent by two spaces to hang a word under its ancestor
//       νύξ = nyx, nix, nux | ...        after "=": other spellings the player may type
//       ~nocturnal | English | | 2  "~" marks a borrowing (drawn as a dotted branch)
//   + nox | English | noctambulist  quick way to add more answers under a word already on the tree
//   ! raat | why it doesn't count   a tempting wrong answer, with the reason shown
//
// "*" marks a reconstructed form, which nobody wrote down and nobody can guess.
// Meaning: leave it empty when the word simply means the same as the puzzle word. Plain
// translations like that earn half the rarity points, so nobody wins by just speaking a language.
// Rarity is a rough guess from 1 (familiar) to 4 (hidden gem), used only until you run
// tools/build_lexicon.py, which measures it. That tool also adds the thousands of extra answers
// in lexicon.js, so this file only needs the main branches.
// Accents, capitals and punctuation are ignored when a guess is checked.
// Puzzles are served seven a day, in the order they appear here. Add new ones at the end.
//
// The trees are simplified: many real intermediate stages are skipped.

export const WORDS = String.raw`

# night
*nókʷts | PIE | night
  *nahts | Proto-Germanic
    niht | Old English
      night | English
    naht | Old High German
      Nacht | German | | 1
    nacht | Dutch | | 1
    nátt | Old Norse
      natt | Swedish | | 2
      natt | Norwegian | | 2
      nat | Danish | | 2
      nótt | Icelandic | | 3
  nox = noctem | Latin | | 2
    noche | Spanish | | 1
    nuit | French | | 1
    notte | Italian | | 1
    noite | Portuguese | | 2
    noapte | Romanian | | 3
    nit | Catalan | | 3
    nocturnus | Latin | of the night
      ~nocturnal | English | | 2
      ~nocturne | French | night piece | 2
    aequinoctium | Latin | equal night
      ~equinox | English | equal night | 3
  νύξ = nyx, nix, nux | Ancient Greek | | 3
    νύχτα = nychta, nihta, nixta, nykhta, nikhta | Greek | | 3
  *noťь | Proto-Slavic
    ночь = noch, noč, noc | Russian | | 2
    noc | Polish | | 2
    noc | Czech | | 2
    noć | Serbo-Croatian | | 3
    ніч = nich | Ukrainian | | 3
  *noxts | Proto-Celtic
    anocht | Irish | tonight | 4
    nos | Welsh | | 4
  naktis | Lithuanian | | 4
  nakts | Latvian | | 4
  nákt = nakta | Sanskrit | | 4
  natë | Albanian | | 4
+ nox | English | noctambulist, noctambulism
+ νύξ | English | nyctophobia
+ noche | Spanish | anoche, medianoche, nochebuena
+ Nacht | German | Mitternacht, Weihnachten, Nachtigall
+ nuit | French | nuitée
+ notte | Italian | mezzanotte
! raat = rat, ratri | Hindi rāt comes from Sanskrit rātri, which has a different root.

# mother
*méh₂tēr | PIE | mother
  *mōdēr | Proto-Germanic
    mōdor | Old English
      mother | English
    muoter | Old High German
      Mutter | German | | 1
    moeder | Dutch | | 1
    móðir | Old Norse
      mor = moder | Swedish | | 2
      mor = moder | Danish | | 2
      móðir | Icelandic | | 3
  māter | Latin | | 2
    madre | Spanish | | 1
    madre | Italian | | 1
    mère | French | | 1
    mãe | Portuguese | | 2
    mare | Catalan | | 3
    māternus | Latin | motherly
      ~maternal | English | | 1
      ~maternity | English | | 2
    mātrōna | Latin | married woman
      ~matron | English | | 3
    mātrīx | Latin | womb
      ~matrix | English | womb, then mould | 3
    māteria | Latin | timber, stuff
      madera | Spanish | wood | 4
      ~material | English | | 3
  μήτηρ = meter, mitir | Ancient Greek | | 3
    μητέρα = mitera, metera | Greek | | 3
    μητρόπολις = metropolis | Ancient Greek | mother city
      ~metropolis | English | mother city | 4
  *mati | Proto-Slavic
    мать = mat | Russian | | 2
    matka | Polish | | 2
    matka | Czech | | 2
    мати = mati, maty | Ukrainian | | 3
    majka | Serbo-Croatian | | 3
  *mātīr | Proto-Celtic
    máthair | Irish | | 3
  *mā́tā | Proto-Indo-Iranian
    mātṛ́ = matr, matar | Sanskrit | | 3
      mā̃ = maa, ma, maan, माँ | Hindi | | 2
      ~mātā = mata, माता | Hindi | | 2
    mādar = madar, مادر | Persian | | 3
  mayr = մայր | Armenian | | 4
  motina | Lithuanian | | 4
  māte | Latvian | | 4
  motër | Albanian | sister | 4
+ mother | English | motherboard
+ māter | English | matriarchy, matrimony, alma mater
+ μητρόπολις | English | metropolitan
+ μήτηρ | English | Demeter
! mama = mamma, mam, maman, mom, mum, mamusia | Baby-talk words like mama spring up independently all over the world.

# three
*tréyes | PIE | three
  *þrīz | Proto-Germanic
    þrīe | Old English
      three | English
    drī | Old High German
      drei | German | | 1
    drie | Dutch | | 1
    þrír = thrir | Old Norse
      tre | Swedish | | 2
      tre | Danish | | 2
      þrír = thrir | Icelandic | | 3
  trēs | Latin | | 2
    tres | Spanish | | 1
    trois | French | | 1
    tre | Italian | | 1
      trio | Italian | group of three | 2
        ~trio | English | | 2
    três | Portuguese | | 1
    trei | Romanian | | 3
    triplus | Latin | threefold
      ~triple | English | | 2
    trīnitās | Latin | threeness
      ~trinity | English | | 3
  τρεῖς = treis, tris | Ancient Greek | | 3
    τρεις = treis, tris, tria | Greek | | 2
    τρίπους = tripous | Ancient Greek | three-foot
      ~tripod | English | three-foot | 3
    τριάς = trias | Ancient Greek | group of three
      ~triad | English | | 3
  *trьje | Proto-Slavic
    три = tri | Russian | | 2
    trzy | Polish | | 2
    tři | Czech | | 2
    tri | Serbo-Croatian | | 2
  *trīs | Proto-Celtic
    trí | Irish | | 3
    tri | Welsh | | 3
  *tráyas | Proto-Indo-Iranian
    tráyas = tri, traya | Sanskrit | | 3
      tīn = teen, तीन | Hindi | | 2
    se = seh, سه | Persian | | 3
  trys | Lithuanian | | 4
  trīs | Latvian | | 4
  tre | Albanian | | 4
  erekʿ = erek, yerek, երեք | Armenian | | 4
+ þrīe | English | third, thrice
+ trēs | English | trivial, testament, tertiary, trimester, trillion, travel, travail
+ trēs | Spanish | trece, treinta, tercero, trabajo
+ trēs | French | treize, trente, tiers, travail
+ trēs | Italian | tredici, trenta, terzo
+ trēs | Portuguese | treze, trinta, terceiro, trabalho
+ drī | German | dritte, dreizehn, dreißig
+ τρεῖς | English | trilogy, trigonometry, triceratops, triathlon, trigraph
+ три | English | troika
+ se | English | sitar

# name
*h₁nómn̥ | PIE | name
  *namô | Proto-Germanic
    nama | Old English
      name | English
    namo | Old High German
      Name | German | | 1
    naam | Dutch | | 1
    nafn | Old Norse
      namn | Swedish | | 2
      navn | Danish | | 2
      navn | Norwegian | | 2
      nafn | Icelandic | | 4
  nōmen | Latin | | 2
    nombre | Spanish | | 1
    nom | French | | 1
    nome | Italian | | 1
    nome | Portuguese | | 1
    nume | Romanian | | 3
    nom | Catalan | | 3
    ~noun | English | | 3
    nōminālis | Latin | of a name
      ~nominal | English | | 2
    nōmināre | Latin | to name
      ~nominate | English | | 2
  ὄνομα = onoma | Ancient Greek | | 3
    όνομα = onoma | Greek | | 3
    συνώνυμος = synonymos | Ancient Greek | same name
      ~synonym | English | | 3
    ἀνώνυμος = anonymos | Ancient Greek | nameless
      ~anonymous | English | nameless | 3
  *jьmę | Proto-Slavic
    имя = imya, imja, imia | Russian | | 2
    imię | Polish | | 2
    jméno | Czech | | 3
    ime | Serbo-Croatian | | 3
  *anman | Proto-Celtic
    ainm | Irish | | 4
    enw | Welsh | | 4
  *Hnā́ma | Proto-Indo-Iranian
    nā́man = nama | Sanskrit | | 3
      nām = naam, नाम | Hindi | | 2
    nām = naam, نام | Persian | | 3
  anun = անուն | Armenian | | 4
  emër | Albanian | | 4
+ name | English | nickname
+ nōmen | English | nomenclature, denominator, denomination, renown
+ nom | French | renommée
+ ὄνομα | English | antonym, onomatopoeia, patronymic

# water
*wódr̥ | PIE | water
  *watōr | Proto-Germanic
    wæter | Old English
      water | English
    wazzar | Old High German
      Wasser | German | | 1
    water | Dutch | | 1
    vatn | Old Norse
      vatten | Swedish | | 2
      vand | Danish | | 2
      vann | Norwegian | | 2
      vatn | Icelandic | | 3
  *utraz | Proto-Germanic | water animal
    otor | Old English
      otter | English | water animal | 3
  unda | Latin | wave | 3
    onda | Spanish | wave | 3
    onda | Italian | wave | 3
    onde | French | wave | 3
    undulātus | Latin | wavy
      ~undulate | English | | 4
    inundāre | Latin | to flood
      ~inundate | English | | 4
  ὕδωρ = hydor, hudor, ydor | Ancient Greek | | 3
    ὕδρα = hydra | Ancient Greek | water snake
      ~hydra | English | water snake | 3
    ~hydrogène | French | water-maker | 3
      ~hydrogen | English | water-maker | 3
    ~hydrant | English | | 3
    ~hydrate = hydration, dehydrate | English | | 3
  *voda | Proto-Slavic
    вода = voda | Russian | | 1
      водка = vodka | Russian | little water | 2
        ~vodka | English | little water | 2
    woda | Polish | | 2
    voda | Czech | | 2
    voda | Serbo-Croatian | | 2
  *udenskyos | Proto-Celtic
    uisce | Irish | | 3
      ~whiskey = whisky | English | water of life | 3
    uisge | Scottish Gaelic | | 4
  vanduo | Lithuanian | | 4
  ūdens | Latvian | | 4
  udán = udaka | Sanskrit | | 4
  wātar = wadar | Hittite | | 4
+ *watōr | English | wet, wash
+ unda | English | abundant, abundance, redundant, surround, redound, undine
+ hydrate | English | carbohydrate
! agua = acqua, aqua, eau, água, apă, aigua | Latin aqua comes from a different root, *h₂ekʷ-.

# new
*néwos | PIE | new
  *niwjaz | Proto-Germanic
    nīwe | Old English
      new | English
    niuwi | Old High German
      neu | German | | 1
    nieuw | Dutch | | 1
    nýr | Old Norse
      ny | Swedish | | 2
      ny | Danish | | 2
      ny | Norwegian | | 2
      nýr | Icelandic | | 3
  novus | Latin | | 2
    nuevo = nueva | Spanish | | 1
    nuovo = nuova | Italian | | 1
    novo = nova | Portuguese | | 1
    neuf | French | | 2
    nou | Romanian | | 3
    nou | Catalan | | 3
    ~nova | English | new star | 3
    novellus | Latin | fresh, young
      nouveau = nouvelle, nouvel | French | | 1
      ~novel = novelty | English | | 2
    renovāre | Latin | to make new
      ~renovate | English | | 2
    innovāre | Latin | to renew
      ~innovate = innovation | English | | 3
    novīcius | Latin | newcomer
      ~novice | English | | 3
  νέος = neos | Ancient Greek | | 3
    νέος = neos, neo | Greek | | 2
    ~neon | English | the new gas | 3
  *novъ | Proto-Slavic
    новый = novyy, novy, noviy, novyi, novyj | Russian | | 2
    nowy | Polish | | 2
    nový | Czech | | 2
    nov = novi | Serbo-Croatian | | 3
  *nouyos | Proto-Celtic
    nua | Irish | | 3
    newydd | Welsh | | 3
  *náwas | Proto-Indo-Iranian
    náva | Sanskrit | | 3
      nayā = naya, नया | Hindi | | 2
    now = no, نو | Persian | | 3
      ~Nowruz = norouz, nauruz, navruz | English | Persian New Year | 4
  naujas | Lithuanian | | 4
  nēwas | Hittite | | 4
  nor = նոր | Armenian | | 4
+ new | English | anew
+ νέος | English | neologism, misoneism
+ nouveau | French | renouveau
+ neu | German | Neuigkeit

# heart
*ḱérd- | PIE | heart
  *hertô | Proto-Germanic
    heorte | Old English
      heart | English
    herza | Old High German
      Herz | German | | 1
    hart | Dutch | | 1
    hjarta | Old Norse
      hjärta | Swedish | | 2
      hjerte | Danish | | 2
      hjerte | Norwegian | | 2
      hjarta | Icelandic | | 3
  cor | Latin | | 2
    corazón | Spanish | | 1
    cœur | French | | 1
    cuore | Italian | | 1
    coração | Portuguese | | 2
    cor | Catalan | | 3
    *corāticum | Vulgar Latin
      courage | French | courage | 2
        ~courage | English | | 2
    cordiālis | Latin | of the heart
      ~cordial | English | | 3
    accordāre | Vulgar Latin | to be of one heart
      ~accord | English | | 3
    recordārī | Latin | to call to mind
      ~record | English | | 4
  crēdō | Latin | I believe ("I place my heart") | 4
    ~credit | English | | 4
    ~creed | English | | 4
  καρδία = kardia, cardia | Ancient Greek | | 3
    καρδιά = kardia | Greek | | 3
    ~cardiac | English | | 2
    ~cardiology | English | | 2
  *sьrdьce | Proto-Slavic
    сердце = serdtse, serdce, sertse | Russian | | 2
    serce | Polish | | 2
    srdce | Czech | | 3
    srce | Serbo-Croatian | | 3
  *kridyom | Proto-Celtic
    croí | Irish | | 3
    craidd | Welsh | centre | 4
  hṛ́d = hrid, hrdaya, hridaya | Sanskrit | | 3
  dil = دل | Persian | | 3
    ~dil = दिल | Hindi | | 2
  širdis | Lithuanian | | 4
  sirds | Latvian | | 4
  sirt = սիրտ | Armenian | | 4
  kēr | Hittite | | 4
+ cor | English | discord, misericord, concordance
+ crēdō | English | grant, miscreant, recreant
+ καρδία | English | pericardium
+ srdce | Czech | milosrdný

# foot
*pṓds | PIE | foot
  *fōts | Proto-Germanic
    fōt | Old English
      foot | English
    fuoz | Old High German
      Fuß = fuss | German | | 1
    voet | Dutch | | 1
    fótr | Old Norse
      fot | Swedish | | 2
      fod | Danish | | 2
      fot | Norwegian | | 2
      fótur | Icelandic | | 3
  pēs = pedis, pedem | Latin | | 2
    pie | Spanish | | 1
    pied | French | | 1
    piede | Italian | | 1
    pé | Portuguese | | 2
    peu | Catalan | | 3
    pedālis | Latin | of the foot
      ~pedal | English | | 2
    pedester | Latin | on foot
      ~pedestrian | English | | 2
    pedō | Late Latin | foot soldier
      peón | Spanish | labourer, pawn | 4
      ~pawn | English | foot soldier | 4
      ~pioneer | English | foot soldier | 4
    impedīre | Latin | to shackle the feet
      ~impede | English | | 4
  πούς = pous, podos | Ancient Greek | | 3
    πόδι = podi | Greek | | 3
    πόδιον = podion | Ancient Greek | little foot
      ~podium | English | little foot | 3
    ὀκτώπους = oktopous | Ancient Greek | eight-foot
      ~octopus | English | eight-foot | 3
    τρίπους = tripous | Ancient Greek | three-foot
      ~tripod | English | three-foot | 3
    ~podiatrist = podiatry | English | | 3
  *pěšь | Proto-Slavic | on foot
    пешком = peshkom | Russian | on foot | 4
    pieszo | Polish | on foot | 4
    pěšky | Czech | on foot | 4
  *pā́ts | Proto-Indo-Iranian
    pā́da = pad | Sanskrit | | 3
      pā̃v = paon, paanv, paav, panv, paw, पाँव | Hindi | | 2
    pā = pa, پا | Persian | | 3
      pāy-jāma = پیژامه | Persian | leg garment
        ~pajamas = pyjamas, pajama, pyjama | English | leg garment | 3
  pėda | Lithuanian | footprint | 4
  pēda | Latvian | | 4
  otn = ոտն | Armenian | | 4
  pātas | Hittite | | 4
+ *fōts | English | fetter, fetch
+ pēs | English | pedestal, pedigree, centipede, millipede, piedmont, vamp
+ πούς | English | platypus, antipodes, arthropod, Oedipus, trapeze, pilot
+ pied | French | piétiner

# tooth
*h₃dónts | PIE | tooth
  *tanþs | Proto-Germanic
    tōþ | Old English
      tooth | English
    zand | Old High German
      Zahn | German | | 1
    tand | Dutch | | 1
    tǫnn | Old Norse
      tand | Swedish | | 2
      tand | Danish | | 2
      tann | Norwegian | | 2
      tönn | Icelandic | | 3
    tūsc | Old English
      tusk | English | | 3
  dēns = dentem, dentis | Latin | | 2
    diente | Spanish | | 1
    dent | French | | 1
      ~dentiste | French | dentist | 2
        ~dentist | English | | 2
    dente | Italian | | 1
    dente | Portuguese | | 1
    dinte | Romanian | | 3
    dent | Catalan | | 3
    ~dental | English | | 2
    dent-de-lion | Old French | lion's tooth
      ~dandelion | English | lion's tooth | 3
    tridēns | Latin | three-toothed
      ~trident | English | three-toothed | 3
  ὀδούς = odous, odontos | Ancient Greek | | 3
    δόντι = donti, dondi | Greek | | 3
    ~orthodontist = orthodontics | English | | 3
    ~mastodon | English | breast-tooth | 4
  *dantom | Proto-Celtic
    déad | Irish | | 4
    dant | Welsh | | 3
  *Hdánts | Proto-Indo-Iranian
    dánta | Sanskrit | | 3
      dā̃t = daant, dant, daat, दाँत | Hindi | | 2
    dandān = dandan, دندان | Persian | | 3
  dantis | Lithuanian | | 4
  atamn = ատամն | Armenian | | 4
+ tooth | English | teeth
+ dēns | English | dentures, indentation, dentition, edentulous
+ ὀδούς | English | periodontal, odontology
! зуб = zub, ząb, zab, zubъ | Slavic *zǫbъ first meant "peg". Its English relative is comb.

# sun
*sóh₂wl̥ | PIE | sun
  *sunnǭ | Proto-Germanic
    sunne | Old English
      sun | English
    sunna | Old High German
      Sonne | German | | 1
    zon | Dutch | | 1
  *sōwulō | Proto-Germanic
    sól | Old Norse
      sol | Swedish | | 2
      sol | Danish | | 2
      sól | Icelandic | | 3
  sōl | Latin | | 2
    sol | Spanish | | 1
    sol | Portuguese | | 1
    sole | Italian | | 1
    *soliculus | Vulgar Latin | little sun
      soleil | French | | 1
    soare | Romanian | | 3
    sōlāris | Latin | of the sun
      ~solar | English | | 2
    sōlstitium | Latin | sun standing still
      ~solstice | English | sun standing still | 3
  ἥλιος = helios, ilios | Ancient Greek | | 3
    ήλιος = ilios, helios | Greek | | 2
    ~helium | English | | 3
  *sъlnьce | Proto-Slavic
    солнце = solntse, solnce, sontse, solntce | Russian | | 2
    słońce | Polish | | 2
    slunce | Czech | | 3
    sunce | Serbo-Croatian | | 3
  *sāwol | Proto-Celtic
    haul | Welsh | | 4
  *súHar | Proto-Indo-Iranian
    sū́rya = surya | Sanskrit | | 3
      sūraj = suraj, सूरज | Hindi | | 2
    khorshid = khorshed, xorshid, خورشید | Persian | | 3
  saulė | Lithuanian | | 4
  saule | Latvian | | 4
+ sun | English | Sunday
+ *sunnǭ | English | south
+ sōl | English | insolation, turnsole
+ ἥλιος | English | heliotrope, heliocentric, aphelion, heliograph
+ soleil | French | tournesol
+ Sonne | German | Sonntag

# brother
*bʰréh₂tēr | PIE | brother
  *brōþēr | Proto-Germanic
    brōþor | Old English
      brother | English
    bruoder | Old High German
      Bruder | German | | 1
    broer = broeder | Dutch | | 1
    bróðir | Old Norse
      bror = broder | Swedish | | 2
      bror = broder | Danish | | 2
      bror | Norwegian | | 2
      bróðir | Icelandic | | 3
  frāter | Latin | | 2
    frere | Old French
      frère | French | | 1
      ~friar | English | | 3
    frate | Italian | friar | 3
      fratello | Italian | | 1
    frate | Romanian | | 3
    frāternus | Latin | brotherly
      ~fraternal | English | | 2
    frāternitās | Latin | brotherhood
      ~fraternity | English | | 2
  φράτηρ = phrater | Ancient Greek | clan member | 4
  *bratrъ | Proto-Slavic
    брат = brat | Russian | | 1
    brat | Polish | | 2
    bratr | Czech | | 2
    brat | Serbo-Croatian | | 2
  *brātīr | Proto-Celtic
    bráthair = dearthair | Irish | | 3
    brawd | Welsh | | 3
  *bʰráHtā | Proto-Indo-Iranian
    bhrā́tṛ = bhrata, bhratar | Sanskrit | | 3
      bhāī = bhai, भाई | Hindi | | 2
    barādar = baradar, biradar, birader, bradar, برادر | Persian | | 3
  brolis | Lithuanian | | 4
  brālis | Latvian | | 4
  ełbayr = yeghbayr, eghbayr, եղբայր | Armenian | | 4
+ brother | English | buddy
+ frāter | English | fraternize, confraternity, frat
+ frère | French | confrère
+ frāter | Spanish | cofradía
+ φράτηρ | English | phratry
! hermano = hermana, irmão, irmã, germà | Spanish hermano comes from Latin germānus, "of the same stock".
! αδελφός = adelfos, adelphos | Greek adelphós means "from the same womb", a different root.

# two
*dwóh₁ | PIE | two
  *twai | Proto-Germanic
    twā | Old English
      two | English
      twin | English | | 3
    zwei | Old High German
      zwei | German | | 1
    twee | Dutch | | 1
    tveir | Old Norse
      två | Swedish | | 2
      to | Danish | | 2
      to | Norwegian | | 2
      tveir | Icelandic | | 3
  duo | Latin | | 2
    dos | Spanish | | 1
    deux | French | | 1
    due | Italian | | 1
      ~duet | English | | 2
    dois = duas | Portuguese | | 1
    doi | Romanian | | 3
    dos | Catalan | | 3
    ~duo | English | | 2
    duplus | Latin | twofold
      ~double | English | | 2
    duālis | Latin | of two
      ~dual | English | | 2
    dubitāre | Latin | to be of two minds
      ~doubt = dubious | English | of two minds | 4
  δύο = duo, dyo, dio | Ancient Greek | | 3
    δύο = duo, dyo, dio | Greek | | 2
  *dъva | Proto-Slavic
    два = dva | Russian | | 1
    dwa | Polish | | 2
    dva | Czech | | 2
    dva | Serbo-Croatian | | 2
  *dwāu | Proto-Celtic
    dó | Irish | | 3
    dau | Welsh | | 3
  *dwáH | Proto-Indo-Iranian
    dvá = dvau | Sanskrit | | 3
      do = दो | Hindi | | 2
    do = دو | Persian | | 3
  du | Lithuanian | | 4
  divi | Latvian | | 4
  dy | Albanian | | 4
  erku = yerku, երկու | Armenian | | 4
+ twā | English | twice, twelve, twist, betwixt, twig, twill
+ duo | English | binary, biscuit, balance, bicycle, combine, dozen, duplicate, duplicity, duodecimal
+ duo | Spanish | doce
+ duo | French | douze
+ duo | Italian | dodici
+ duo | Portuguese | doze
+ dubitāre | English | indubitable
+ dubitāre | French | doute
+ δύο | English | dilemma, diploma, dichotomy
+ zwei | German | Zweifel, zwölf, zwanzig

# seven
*septḿ̥ | PIE | seven
  *sebun | Proto-Germanic
    seofon | Old English
      seven | English
    sibun | Old High German
      sieben | German | | 1
    zeven | Dutch | | 1
    sjau | Old Norse
      sju | Swedish | | 2
      syv | Danish | | 2
      sju = syv | Norwegian | | 2
      sjö | Icelandic | | 3
  septem | Latin | | 2
    siete | Spanish | | 1
    sept | French | | 1
    sette | Italian | | 1
    sete | Portuguese | | 1
    șapte | Romanian | | 3
    set | Catalan | | 3
    September | Latin | seventh month
      ~September | English | seventh month (of the Roman year) | 2
  ἑπτά = hepta, epta | Ancient Greek | | 3
    επτά = epta, efta, εφτά | Greek | | 2
    ~heptagon | English | | 3
  *sedmь | Proto-Slavic
    семь = sem | Russian | | 2
    siedem | Polish | | 2
    sedm | Czech | | 2
    sedam | Serbo-Croatian | | 3
  *sextam | Proto-Celtic
    seacht | Irish | | 3
    saith | Welsh | | 3
  *saptá | Proto-Indo-Iranian
    saptá = sapta | Sanskrit | | 3
      sāt = saat, सात | Hindi | | 2
    haft = هفت | Persian | | 3
  septyni | Lithuanian | | 4
  septiņi | Latvian | | 4
  shtatë | Albanian | | 4
+ seven | English | sennight
+ septem | English | septuagenarian, septennial, Septuagint, septuple
+ septem | Spanish | semana, séptimo, setenta
+ septem | Portuguese | semana
+ septem | French | semaine
+ September | Italian | settembre
+ septem | Italian | settimana
+ ἑπτά | English | heptathlon, hebdomadal
+ sieben | German | siebzehn, siebzig

# mouse
*múh₂s | PIE | mouse
  *mūs | Proto-Germanic
    mūs | Old English
      mouse | English
    mūs | Old High German
      Maus | German | | 1
    muis | Dutch | | 1
    mús | Old Norse
      mus | Swedish | | 2
      mus | Danish | | 2
      mús | Icelandic | | 3
  mūs | Latin | | 2
    mūsculus | Latin | little mouse
      ~muscle | English | little mouse | 2
      ~mussel | English | little mouse | 3
      ~músculo | Spanish | muscle | 3
      moule | French | mussel | 3
    mūrīnus | Latin | of mice
      ~murine | English | | 4
  μῦς = mys | Ancient Greek | | 3
  *myšь | Proto-Slavic
    мышь = mysh, mysch | Russian | | 2
    mysz | Polish | | 2
    myš | Czech | | 3
    miš | Serbo-Croatian | | 3
  *mūš | Proto-Indo-Iranian
    mū́ṣ = mush, musha, mushaka, musaka | Sanskrit | | 3
      muṣká = mushka | Sanskrit | little mouse
        ~mushk = moshk, مشک | Persian | musk | 4
          ~musk | English | little mouse | 4
    mūsh = moosh, موش | Persian | | 3
  mi | Albanian | | 4
  mukn = muk, մուկն | Armenian | | 4
+ mouse | English | dormouse
+ musk | English | muskrat, nutmeg
+ μῦς | English | myalgia, myocardial, myosin, myositis, mysticete
+ mūs | Spanish | murciélago
! souris | French souris comes from Latin sōrex, "shrew".
! ratón = raton, rato, rat | Spanish ratón belongs with English rat, another family altogether.
! topo | Italian topo comes from Latin talpa, "mole".

# nose
*néh₂s | PIE | nose
  *nusō | Proto-Germanic
    nosu | Old English
      nose | English
      nosþyrl | Old English | nose-hole
        nostril | English | nose-hole | 3
    nasa | Old High German
      Nase | German | | 1
    neus | Dutch | | 1
    nǫs | Old Norse
      näsa | Swedish | | 2
      næse | Danish | | 2
      nese | Norwegian | | 2
  nāsus | Latin | | 2
    nez | French | | 1
    naso | Italian | | 1
    nas | Romanian | | 3
    nas | Catalan | | 3
    ~nasal | English | | 1
  nārēs = naris | Latin | nostrils | 3
    nariz | Spanish | | 1
    nariz | Portuguese | | 1
  *nosъ | Proto-Slavic
    нос = nos | Russian | | 2
    nos | Polish | | 2
    nos | Czech | | 2
    nos | Serbo-Croatian | | 3
  nā́sā = nasa, nas | Sanskrit | | 3
  nosis | Lithuanian | | 4
  nāss | Latvian | nostril | 4
+ *nusō | English | ness
+ nariz | Spanish | narigón
+ nez | English | pince-nez
! naak = nak | Hindi nāk looks related, but its history is disputed, so it isn't counted.

# knee
*ǵónu | PIE | knee
  *knewą | Proto-Germanic
    cnēow | Old English
      knee | English
      cnēowlian | Old English
        kneel | English | | 3
    kneo | Old High German
      Knie | German | | 1
    knie | Dutch | | 1
    kné | Old Norse
      knä | Swedish | | 2
      knæ | Danish | | 2
      kne | Norwegian | | 2
      hné | Icelandic | | 4
  genū | Latin | | 2
    *genuculum | Vulgar Latin | little knee
      genou | French | | 1
      ginocchio | Italian | | 1
      joelho | Portuguese | | 2
      genunchi | Romanian | | 3
      genoll | Catalan | | 3
      hinojo | Spanish | (old-fashioned) | 4
    ~genuflect | English | to bend the knee | 3
  γόνυ = gony, gonu | Ancient Greek | | 3
    γόνατο = gonato | Greek | | 3
    γωνία = gonia | Ancient Greek | corner, angle
      ~pentagon = polygon, hexagon, octagon | English | five-cornered | 4
      ~diagonal | English | corner to corner | 4
  jā́nu = janu | Sanskrit | | 3
  zānu = zanu, زانو | Persian | | 3
  gēnu | Hittite | | 4
  cunr = tsunr, tsunk, ծունր | Armenian | | 4
+ genū | English | genuflection, genicular
+ γωνία | English | trigonometry, orthogonal, goniometer
+ genou | French | agenouiller
! rodilla | Spanish rodilla is "little wheel", from Latin rotella.
! колено = koleno, kolano | Slavic *kolěno comes from a different root.

# guest
*gʰóstis | PIE | stranger, guest
  *gastiz | Proto-Germanic
    giest | Old English
      guest | English
    gast | Old High German
      Gast | German | | 1
    gast | Dutch | | 1
    gestr | Old Norse
      gäst | Swedish | | 2
      gæst | Danish | | 2
      gjest | Norwegian | | 2
      gestur | Icelandic | | 3
  hostis | Latin | stranger, then enemy | 3
    hueste | Spanish | army | 4
    hostīlis | Latin | of an enemy
      ~hostile | English | | 2
  hospes | Latin | host or guest | 3
    huésped | Spanish | | 2
    hôte | French | host or guest | 2
    ospite | Italian | | 2
    hóspede | Portuguese | | 2
    oaspete | Romanian | | 3
    ~host | English | | 2
    hospitāle | Late Latin | guest-house
      ~hospital | English | guest-house | 2
      hôtel | French | hotel | 2
        ~hotel | English | | 2
      ~hostel | English | | 3
    ~hospice | English | | 3
    ~hospitable = hospitality | English | | 3
  *gostь | Proto-Slavic
    гость = gost | Russian | | 2
    gość | Polish | | 2
    host | Czech | | 3
    gost | Serbo-Croatian | | 3
+ hostis | English | hostility
+ hospes | English | hostage, hostess, ostler
! ξένος = xenos, ksenos | Greek xénos may be related, but linguists still disagree, so it isn't counted.

# sweet
*swéh₂dus | PIE | sweet
  *swōtuz | Proto-Germanic
    swēte | Old English
      sweet | English
    suozi | Old High German
      süß = suess, süss | German | | 1
    zoet | Dutch | | 1
    sœtr | Old Norse
      söt | Swedish | | 2
      sød | Danish | | 2
      søt | Norwegian | | 2
      sætur | Icelandic | | 3
  suāvis | Latin | pleasant | 3
    soave | Italian | gentle | 3
    ~suave | Spanish | soft | 2
    ~suave | French | mild | 3
    ~suave | English | | 2
  suādēre | Latin | to make pleasant, to urge | 4
    ~persuade | English | | 3
    ~dissuade | English | | 4
  ἡδύς = hedys, hedus, idys | Ancient Greek | | 3
    ἡδονή = hedone, hedoni, idoni | Ancient Greek | pleasure
      ~hedonism = hedonist, hedonistic | English | | 3
  svādú = swadu | Sanskrit | | 3
    ~svād = swad, svaad, swaad, स्वाद | Hindi | taste | 4
+ suādēre | English | persuasion, persuasive, suasion
+ suāvis | English | assuage
+ ἡδονή | English | hedonic
! dulce = dulcis, dolce, doux, doce, dolç, douce | Latin dulcis comes from a different root.
! сладкий = sladkiy, sladky, słodki, sladký, sladko | Slavic *soldъkъ grew out of the word for salt.

# door
*dʰwṓr | PIE | door
  *durz | Proto-Germanic
    duru | Old English
      door | English
    turi | Old High German
      Tür = tuer | German | | 1
    tor | Old High German
      Tor | German | gate | 2
    deur | Dutch | | 1
    dyrr | Old Norse
      dörr | Swedish | | 2
      dør | Danish | | 2
      dør | Norwegian | | 2
      dyr | Icelandic | | 3
  forēs | Latin | | 3
    forās = foris | Latin | out of doors
      fuera | Spanish | outside | 3
      fuori | Italian | outside | 3
      fora | Portuguese | outside | 3
      ~forest | English | (woods) outside | 4
      ~foreign | English | from outside | 4
  θύρα = thyra, thura, thira | Ancient Greek | | 3
    θύρα = thyra, thura, thira | Greek | | 3
    θυρεός = thyreos | Ancient Greek | door-shaped shield
      ~thyroid | English | door-shaped | 4
  *dvьrь | Proto-Slavic
    дверь = dver | Russian | | 2
    drzwi | Polish | | 2
    dveře | Czech | | 3
    двері = dveri | Ukrainian | | 3
  *dworos | Proto-Celtic
    doras | Irish | | 3
    drws | Welsh | | 3
  *dʰwā́r | Proto-Indo-Iranian
    dvā́r = dvara, dwar, dwara | Sanskrit | | 3
      ~dvār = dwar, dvaar, द्वार | Hindi | | 3
    dar = در | Persian | | 3
  durys | Lithuanian | | 4
  durvis | Latvian | | 4
  derë | Albanian | | 4
  duṙ = դուռ | Armenian | | 4
+ forās | English | forum, forensic, foreclose, forfeit, faubourg
+ forās | French | dehors, faubourg
+ forās | Spanish | forastero
+ *dvьrь | English | Dvorak
+ *dvьrь | Russian | двор
! puerta = porte, porta, ușă, portal | Latin porta comes from *per-, "to pass through", the root of English ford.

# snow
*snóygʷʰos | PIE | snow
  *snaiwaz | Proto-Germanic
    snāw | Old English
      snow | English
    snēo | Old High German
      Schnee | German | | 1
    sneeuw | Dutch | | 1
    snær | Old Norse
      snö | Swedish | | 2
      sne | Danish | | 2
      snø | Norwegian | | 2
      snjór | Icelandic | | 3
  nix = nivem, nivis | Latin | | 2
    nieve | Spanish | | 1
    *nivicāre | Vulgar Latin | to snow
      neige | French | | 1
    neve | Italian | | 1
    neve | Portuguese | | 1
    neu | Catalan | | 3
    nea | Romanian | | 4
    nevada | Spanish | snow-covered | 3
      ~Nevada | English | snow-covered | 3
  νίφα = nifa, nipha | Ancient Greek | | 4
  *sněgъ | Proto-Slavic
    снег = sneg | Russian | | 2
    śnieg | Polish | | 2
    sníh | Czech | | 3
    snijeg = sneg | Serbo-Croatian | | 3
    сніг = snih | Ukrainian | | 3
  *snig- | Proto-Celtic
    sneachta | Irish | | 3
  sniegas | Lithuanian | | 4
  sniegs | Latvian | | 4
+ nix | English | subnivean

# fish
*peysḱ- | PIE | fish
  *fiskaz | Proto-Germanic
    fisc | Old English
      fish | English
    fisk | Old High German
      Fisch | German | | 1
    vis | Dutch | | 1
    fiskr | Old Norse
      fisk | Swedish | | 2
      fisk | Danish | | 2
      fisk | Norwegian | | 2
      fiskur | Icelandic | | 3
  piscis | Latin | | 2
    pez | Spanish | | 1
    pesce | Italian | | 1
    peixe | Portuguese | | 1
    peix | Catalan | | 3
    pește | Romanian | | 3
    *pisciō | Vulgar Latin
      poisson | French | | 1
    piscātus | Latin | a catch of fish
      pescado | Spanish | fish as food | 1
      ~pysgod | Welsh | | 4
    piscīna | Latin | fish pond
      ~piscine | French | swimming pool | 3
      ~piscina | Spanish | swimming pool | 3
    ~Pisces | English | | 2
    porpois | Old French | pig-fish
      ~porpoise | English | pig-fish | 4
  *ɸēskos | Proto-Celtic
    iasc | Irish | | 3
    iasg | Scottish Gaelic | | 4
+ piscis | English | piscatory, pescatarian, grampus
+ piscis | Spanish | pesca, pescador
+ piscis | French | pêche, pêcher
! рыба = ryba, riba | Slavic *ryba has its own, obscure origin.
! ψάρι = psari, ichthys, ἰχθύς, ichthus | Greek ichthýs and psári come from other roots.

# father
*ph₂tḗr | PIE | father
  *fadēr | Proto-Germanic
    fæder | Old English
      father | English
    fater | Old High German
      Vater | German | | 1
    vader | Dutch | | 1
    faðir | Old Norse
      far = fader | Swedish | | 2
      far = fader | Danish | | 2
      far | Norwegian | | 2
      faðir | Icelandic | | 3
  pater | Latin | | 2
    padre | Spanish | | 1
    padre | Italian | | 1
    père | French | | 1
    pai | Portuguese | | 2
    pare | Catalan | | 3
    paternus | Latin | fatherly
      ~paternal | English | | 2
      ~paternity | English | | 2
    patrōnus | Latin | protector
      ~patron | English | | 3
  πατήρ = pater, patir | Ancient Greek | | 3
    πατέρας = pateras | Greek | | 3
    πατριώτης = patriotes | Ancient Greek | of the same fatherland
      ~patriot | English | of the fatherland | 3
    πατριάρχης = patriarches | Ancient Greek | chief of a family
      ~patriarch | English | | 3
  *ɸatīr | Proto-Celtic
    athair | Irish | | 3
  *pHtā́ | Proto-Indo-Iranian
    pitṛ́ = pitr, pitar | Sanskrit | | 3
      ~pitā = pita, पिता | Hindi | | 2
    pedar = padar, pidar, پدر | Persian | | 3
  hayr = հայր | Armenian | | 4
+ pater | English | patrician, pattern, perpetrate, Jupiter, padrone
+ paternus | English | expatriate, repatriate
+ πατριώτης | English | compatriot, allopatric
+ πατριάρχης | English | patriarchy
! papa = papá, dad, baba, tata, táta, baap, abba, pap | Baby-talk words like papa spring up independently all over the world.
! отец = otets, otec, ojciec, otac | Slavic *otьcь comes from *átta, another old word for father.

# ten
*déḱm̥ | PIE | ten
  *tehun | Proto-Germanic
    tīen | Old English
      ten | English
    zehan | Old High German
      zehn | German | | 1
    tien | Dutch | | 1
    tíu | Old Norse
      tio | Swedish | | 2
      ti | Danish | | 2
      ti | Norwegian | | 2
      tíu | Icelandic | | 3
  decem | Latin | | 2
    diez | Spanish | | 1
    dix | French | | 1
    dieci | Italian | | 1
    dez | Portuguese | | 1
    zece | Romanian | | 3
    deu | Catalan | | 3
    December | Latin | tenth month
      ~December | English | tenth month (of the Roman year) | 2
    decimus | Latin | tenth
      ~decimal | English | | 2
      ~dime | English | a tenth | 3
      ~decimate | English | to kill one in ten | 3
    duodecim | Latin | two and ten
      ~dozen | English | two and ten | 3
  δέκα = deka, dheka | Ancient Greek | | 3
    δέκα = deka, dheka | Greek | | 2
    ~decade | English | | 2
    ~decathlon | English | | 3
  *desętь | Proto-Slavic
    десять = desyat, desjat, desiat, desat | Russian | | 2
    dziesięć | Polish | | 2
    deset | Czech | | 2
    deset | Serbo-Croatian | | 3
  *dekam | Proto-Celtic
    deich | Irish | | 3
    deg | Welsh | | 3
  *dáća | Proto-Indo-Iranian
    dáśa = dasa, dasha | Sanskrit | | 3
      das = dus, दस | Hindi | | 2
    dah = ده | Persian | | 3
  dešimt | Lithuanian | | 4
  desmit | Latvian | | 4
  dhjetë | Albanian | | 4
  tasn = tas, tasy, տասն | Armenian | | 4
+ decem | English | denarius, duodenum, decurion
+ decem | Spanish | dinero
+ decem | French | denier
+ δέκα | English | decagon, decalogue
+ *déḱm̥ | English | hundred
+ zehn | German | zwanzig

# cow
*gʷṓws | PIE | cow, ox
  *kūz | Proto-Germanic
    cū | Old English
      cow | English
    kuo | Old High German
      Kuh | German | | 1
    koe | Dutch | | 1
    kýr | Old Norse
      ko | Swedish | | 2
      ko | Danish | | 2
      ku | Norwegian | | 2
      kýr | Icelandic | | 3
  bōs = bovem, bovis | Latin | | 2
    buey | Spanish | ox | 2
    bœuf | French | ox, beef | 1
      ~beef | English | | 2
    bue | Italian | ox | 2
    boi | Portuguese | ox | 2
    bou | Romanian | ox | 3
    bou | Catalan | ox | 3
    bovīnus | Latin | of cattle
      ~bovine | English | | 2
  βοῦς = bous, vous | Ancient Greek | | 3
    βόδι = vodi, bodi | Greek | ox | 3
    βούτυρον = boutyron | Ancient Greek | cow-cheese
      ~butter | English | cow-cheese | 4
    βουλιμία = boulimia | Ancient Greek | ox-hunger
      ~bulimia | English | ox-hunger | 4
  *govędo | Proto-Slavic | cattle
    говядина = govyadina, govjadina | Russian | beef | 3
    hovězí | Czech | beef | 4
    govedo | Serbo-Croatian | cattle | 3
  *bāus | Proto-Celtic
    bó | Irish | | 3
    buwch | Welsh | | 4
  *gā́wš | Proto-Indo-Iranian
    gáu = go, gaus | Sanskrit | | 3
      gāy = gaay, gai, gaya, गाय | Hindi | | 2
    gāv = gaav, گاو | Persian | | 3
  govs | Latvian | | 4
  kov = կով | Armenian | | 4
+ βοῦς | English | buffalo, bucolic, hecatomb, Bosphorus
+ *gā́wš | English | gaur
! vaca = vache, vacca, vacă, vaquero | Latin vacca has a different, uncertain origin.
! корова = korova, krowa, kráva | Slavic *korva is "the horned one". Its English relative is hart.

# red
*h₁rewdʰ- | PIE | red
  *raudaz | Proto-Germanic
    rēad | Old English
      red | English
    rōt | Old High German
      rot | German | | 1
    rood | Dutch | | 1
    rauðr | Old Norse
      röd | Swedish | | 2
      rød | Danish | | 2
      rød | Norwegian | | 2
      rauður | Icelandic | | 3
  *rustaz | Proto-Germanic
    rūst | Old English
      rust | English | | 3
    rost | Old High German
      Rost | German | rust | 4
  ruber | Latin | | 3
    rubeus | Latin | reddish
      rouge | French | | 1
        ~rouge | English | | 2
      rubio | Spanish | blond | 3
      roig | Catalan | | 4
    rubīnus | Medieval Latin | red stone
      ~ruby | English | red stone | 2
    rubrīca | Latin | red chalk
      ~rubric | English | red heading | 4
  russus | Latin | | 3
    rosso | Italian | | 1
    roux | French | red-haired | 3
    russeus | Latin | reddish
      rojo | Spanish | | 1
      roxo | Portuguese | purple | 4
    ~russet | English | | 4
  ἐρυθρός = erythros, eruthros | Ancient Greek | | 3
    ~erythrocyte | English | red cell | 4
  *rudъ | Proto-Slavic
    рыжий = ryzhiy, ryzhy, ryzhij, ryzhyy | Russian | red-haired | 3
    rudy | Polish | red-haired | 3
    rudý | Czech | | 3
  *roudos | Proto-Celtic
    rua | Irish | red-haired | 3
    rhudd | Welsh | | 4
  raudonas | Lithuanian | | 4
  ruds | Latvian | reddish brown | 4
  rudhirá | Sanskrit | | 4
+ ruber | English | corroborate, rubicund, rubescent, rissole
+ ἐρυθρός | English | erythema
+ rēad | English | ruddock, raddle
! красный = krasnyy, krasny, krasnyi, krasniy | Russian krásnyj first meant "beautiful".
! czerwony = červený, crven, červonyj, червоний, chervonyi | Named after the worm that red dye was made from.
! vermelho = vermell, vermeil | From Latin vermiculus, "little worm", the source of a red dye.

# know
*ǵneh₃- | PIE | to know
  *knēaną | Proto-Germanic
    cnāwan | Old English
      know | English
  *kunnaną | Proto-Germanic | to know how
    cunnan | Old English
      can | English | to know how | 3
        cannot | English | | 2
    können = koennen | German | can | 2
    kunnen | Dutch | can | 2
    kunna | Swedish | can | 3
    *kannijaną | Proto-Germanic | to make known
      kennen | German | | 1
      kennen | Dutch | | 1
      känna | Swedish | | 2
      kende | Danish | | 3
      kjenne | Norwegian | | 3
  nōscere = nosco | Latin | | 3
    cognōscere = cognosco | Latin | | 3
      conocer | Spanish | | 1
      connaître | French | | 1
      conoscere | Italian | | 1
      conhecer | Portuguese | | 1
      cunoaște | Romanian | | 3
      ~cognition = cognitive | English | | 3
      ~recognize = recognise | English | | 2
    nōbilis | Latin | well known
      ~noble | English | well known | 4
    ignōrāre | Latin | not to know
      ~ignore = ignorant | English | not to know | 3
    ~notion | English | | 4
  γιγνώσκω = gignosko, ginosko | Ancient Greek | | 3
    γνῶσις = gnosis | Ancient Greek | knowledge
      ~diagnosis = diagnose | English | | 3
      ~agnostic | English | not knowing | 3
      ~gnostic | English | | 3
  *znati | Proto-Slavic
    знать = znat | Russian | | 2
    znać | Polish | | 2
    znát | Czech | | 2
    znati | Serbo-Croatian | | 3
    знати = znaty | Ukrainian | | 3
  jñā = jna, jnana, janati | Sanskrit | | 3
    jānnā = janna, jaanna, jaana, जानना | Hindi | | 2
  dānestan = danestan, danistan, دانستن | Persian | | 3
  žinoti | Lithuanian | | 4
  zināt | Latvian | | 4
+ know | English | acknowledge
+ can | English | could
+ ignōrāre | English | ignorance
+ nōscere | English | notice, notify, notorious, narrate
+ cognōscere | English | recognition, reconnaissance, reconnoitre, connoisseur, incognito, quaint
+ connaître | French | connaissance
+ γνῶσις | English | prognosis
! saber = savoir, sapere, sabir | Latin sapere, "to taste, to be wise", has a different root.
! wissen = weten, veta, vide, vite | These belong with English wit, from *weyd-, "to see".
! cognate | Good thought, but cognate comes from *ǵenh₁-, "to be born".

# wind
*h₂weh₁- | PIE | to blow
  *h₂wéh₁n̥ts | PIE | blowing
    *windaz | Proto-Germanic
      wind | Old English
        wind | English
      wint | Old High German
        Wind | German | | 1
      wind | Dutch | | 1
      vindr | Old Norse
        vind | Swedish | | 2
        vind | Danish | | 2
        vindur | Icelandic | | 3
        vindauga | Old Norse | wind-eye
          ~window | English | wind-eye | 3
    ventus | Latin | | 2
      viento | Spanish | | 1
        ventana | Spanish | window | 3
      vent | French | | 1
      vento | Italian | | 1
      vento | Portuguese | | 1
      vânt | Romanian | | 3
      vent | Catalan | | 3
      ventilāre | Latin | to fan
        ~ventilate = ventilation | English | | 2
    *wintos | Proto-Celtic
      gwynt | Welsh | | 3
    *HwáHatas | Proto-Indo-Iranian
      vā́ta | Sanskrit | | 3
      bād = baad, باد | Persian | | 3
  *wedrą | Proto-Germanic
    weder | Old English
      weather | English | | 3
    wetar | Old High German
      Wetter | German | weather | 3
    weer | Dutch | weather | 3
  *větrъ | Proto-Slavic
    ветер = veter | Russian | | 2
    wiatr | Polish | | 2
    vítr | Czech | | 3
    vjetar = vetar | Serbo-Croatian | | 3
  nirvāṇa | Sanskrit | blown out
    ~nirvana | English | blown out | 4
  vėjas | Lithuanian | | 4
  vējš | Latvian | | 4
+ *windaz | English | winnow
! άνεμος = anemos | Greek ánemos comes from *h₂enh₁-, "to breathe", the root of animal.

# young
*h₂yuh₁en- | PIE | young
  *h₂yuh₁n̥ḱós | PIE | youthful
    *jungaz | Proto-Germanic
      geong | Old English
        young | English
      jung | Old High German
        jung | German | | 1
      jong | Dutch | | 1
      ungr | Old Norse
        ung | Swedish | | 2
        ung | Danish | | 2
        ung | Norwegian | | 2
        ungur | Icelandic | | 3
    *yowankos | Proto-Celtic
      óg | Irish | | 3
      ifanc | Welsh | | 4
  iuvenis = juvenis | Latin | | 2
    joven | Spanish | | 1
    jeune | French | | 1
    giovane | Italian | | 1
    jovem | Portuguese | | 1
    jove | Catalan | | 3
    june | Romanian | | 4
    iūnior = junior | Latin | younger
      ~junior | English | | 2
    iuvenīlis | Latin | youthful
      ~juvenile | English | | 2
    ~rejuvenate | English | | 3
  *junъ | Proto-Slavic
    юный = yunyy, yuny, yunyi, junyj, yuniy | Russian | | 3
  *Hyúwā | Proto-Indo-Iranian
    yúvan = yuva | Sanskrit | | 3
      ~yuvā = yuva, युवा | Hindi | | 3
    javān = javan, jawan, جوان | Persian | | 3
      ~javān = jawan, javan, जवान | Hindi | | 3
  jaunas | Lithuanian | | 4
  jauns | Latvian | | 4
+ young | English | younger
+ geong | English | yeoman
+ jung | German | Jugend, Junker
+ iuvenis | Spanish | juventud
+ iuvenis | Italian | gioventù
+ iuvenīlis | English | juvenilia
! молодой = molodoy, molodoi, mladý, mlady, młody, mlad | Slavic *moldъ first meant "soft".
`;

// Only used for the moving pictures on the title screen, which shows a different one each time.
export const DEMO = String.raw`
# star
*h₂stḗr | PIE | star
  *sternǭ | Proto-Germanic
    steorra | Old English
      star | English
    sterno | Old High German
      Stern | German
  stēlla | Latin
    estrella | Spanish
    étoile | French
    stella | Italian
  ἀστήρ = aster | Ancient Greek
    ~astronomy | English
    ~asterisk | English | little star

# salt
*séh₂l | PIE | salt
  *saltą | Proto-Germanic
    sealt | Old English
      salt | English
    salz | Old High German
      Salz | German
  sāl | Latin
    sal | Spanish
    sel | French
    sale | Italian
    salārium | Latin | salt money
      ~salary | English
  ἅλς = hals | Ancient Greek
  *solь | Proto-Slavic
    соль = sol | Russian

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

# eye
*h₃ekʷ- | PIE | to see
  *augô | Proto-Germanic
    ēage | Old English
      eye | English
    ouga | Old High German
      Auge | German
    auga | Old Norse
      öga | Swedish
      vindauga | Old Norse | wind-eye
        ~window | English
  oculus | Latin
    ojo | Spanish
    œil | French
    occhio | Italian
  *oko | Proto-Slavic
    oko | Polish
  akis | Lithuanian

# tree
*dóru | PIE | wood
  *trewą | Proto-Germanic
    trēow | Old English
      tree | English
    tré | Old Norse
      tre | Norwegian
  δρῦς = drys | Ancient Greek | oak
    ~dryad | English | oak nymph
  *dervo | Proto-Slavic
    дерево = derevo | Russian
  dāru | Sanskrit
    ~deodar | English | tree of the gods

# moon
*mḗh₁n̥s | PIE | moon, month
  *mēnô | Proto-Germanic
    mōna | Old English
      moon | English
    māno | Old High German
      Mond | German
    máni | Old Norse
      måne | Swedish
  mēnsis | Latin | month
    mes | Spanish
    mois | French
    mese | Italian
  μήν = men | Ancient Greek
  *měsęcь | Proto-Slavic
    месяц = mesyats | Russian
  mėnuo | Lithuanian
`;
