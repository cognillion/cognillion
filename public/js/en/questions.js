// The questions of a round, the same for everyone. For each puzzle word: which of its relatives are asked about, the most surprising last,
// and for each of them two words that aren't family: "king: genie/know/queen, puny/…". The right one stands first here, and somewhere
// among the three on the page. What is said about a wrong one is its "!" line in words.js, or else where its root is on another tree.
// The relatives are chosen by hand. tools/build_questions.mjs fills in wrong ones where there are none yet, and what it chose may be changed.

export const QUESTIONS = `
king: nature/name/pasture, kindergarten/intelligent/confederate, genius/queen/gelatin, oxygen/know/offend, puny/juniper/pen
onion: inch/rich/niche, universe/understand/concise, alone/garlic/anime, eleven/mono/legion, atone/ion/autonomy
journal: journey/convey/horn, Tuesday/treaty/tenant, jovial/oval/royal, dismal/devil/dissolve, diva/day/derive
eye: window/ignore/index, antler/alter/anthem, Cyclops/see/corps, ferocious/egg/foreclose, daisy/I/decay
yoga: jugular/stretch/vanguard, junta/adjust/until, joust/yogurt/cost, jostle/yolk/oyster
escape: chapel/chase/captive, chaperone/chandler/cadence, handicap/habitat/head, chapeau/captain/creature, scapegoat/escalate/sample
villain: village/vigilante/ventilate, vicinity/vocation/vain, economy/edition/emotion, parish/echo/paralysis, Viking/vile/riding
feather: panache/down/patriarch, helicopter/wing/hospitable, appetite/father/antidote, symptom/plume/spectrum, pterodactyl/pencil/predator
monster: demonstrate/man/devastate, museum/memory/momentum, money/amuse/month, comment/moment/consent, mosaic/Minotaur/memoir
soccer: second/secure/shed, suit/football/summit, execute/sack/evacuate, sue/rugby/set, see/sock/siege
dress: escort/extort/decorate, right/rest/trait, source/store/seduce, anorexia/abbreviate/authority, alert/press/alter
vodka: whiskey/waste/way, hydrogen/harmony/hamburger, abundance/advantage/automatic, otter/wade/oyster, surround/aqua/smartphone
true: tar/car/arm, truce/torque/turbulence, tryst/drupe/trait, endure/trunk/render, rhododendron/through/rhinoceros
punch: finger/fender/father, fist/faint/fuse, foist/foil/flourish, quintessence/punchline/suspense
restaurant: system/salute/settle, ecstasy/nectar/amnesty, superstition/strain/sentiment, prostitute/food/protagonist, obstetrician/rust/physician
lunatic: illustrate/imperative/innovate, Lucifer/lien/fletcher, leukemia/moon/last, gaslighting/lamp/gelatin, lynx/luxury/levy
chess: check/cheer/chute, exchequer/catheter/cholesterol, pasha/matador/plaza, checkmate/Sheikh/chapter, satrap/chest/strait
zodiac: vitamin/verdict/fiction, quick/quiet/stick, viper/verse/vector, hygiene/animal/hospice, usquebaugh/life/boutique
corner: unicorn/popcorn/monitor, hornet/coroner/context, carat/crown/chair, migraine/coin/infringe, reindeer/ginger/render
fairy: fate/flat/fan, infantry/itinerary/seminary, telephone/ferry/testament, bandit/fair/bit, blame/profane/brace
quarantine: squad/stead/salt, farthing/plague/fleeting, trapeze/cage/trope, quarry/quay/parry, Tetris/quaint/trail
nest: saddle/slander/stage, president/resilient/pesticide, soot/stool/booth, cathedral/nexus/catalyst, banshee/site/bandage
demon: democracy/deploy/decorate, tide/devil/guide, tidy/monster/thin, pandemic/damn/platonic, geodesic/lemon/redemption
shirt: short/hart/worth, score/store/scribe, carnival/casualty/cordial, curtail/certain/current, crone/carol/confuse
history: idea/index/abide, wizard/yard/wright, envy/levy/sentry, druid/hysteria/disrupt, kaleidoscope/herstory/schizophrenia
cursor: corridor/conductor/confide, career/concrete/cruise, horse/hose/hostel, caricature/curl/calculator, walrus/mouse/marquis
guru: grave/grange/gram, grief/give/genie, baritone/clarinet/burgess, aggravate/goulash/advantage, quern/engrave/uber
noun: nickname/moniker/nautical, anonymous/know/contagious, ignominy/unanimous/inflammation, onomatopoeia/none/cosmopolitan, Jerome/enormous/volume
wheel: pulley/car/pale, cyclone/wheeze/decline, culture/while/creature, accolade/colonel/accent, palindrome/circle/padre
ferret: transfer/weasel/tangent, fortune/ferrous/fracture, metaphor/simile/mentor, paraphernalia/fur/prescribe, Christopher/ferry/catastrophe
spice: expect/explicit/exempt, spite/size/stove, horoscope/holistic/choice, skeptic/space/solstice, bishop/spike/selfish
hostile: guest/angry/gut, hospital/enemy/hale, hostage/Eucharist/hose, hotel/gazpacho/hut, hospodar/ghost/phosphorus
avatar: thorough/wrought/thumb, nostril/initial/strike, thrill/blue/trail, trance/aviator/ancient, treason/tar/torment
robe: route/remote/rule, routine/reconcile/restrain, bankrupt/Robin/bear, rover/rope/improve, bereave/broke/prevent
selfie: sister/stellar/superb, idiot/me/pilot, gossip/single/obsess, sober/elf/solve, costume/shelf/coarse
organ: energy/orgasm/engine, surgeon/orange/robot, allergy/surge/apology, George/urge/grange, boulevard/opera/vocabulary
souvenir: avenue/acute/naive, welcome/epitome/segment, acrobat/memory/contact, diabetes/gift/distress, juggernaut/sovereign/document
dungeon: dome/tower/dime, danger/lord/ledger, madam/damage/media, timber/belladonna/time, domino/doom/dogma
pony: few/pew/fame, poor/pork/pastor, pool/horse/cool, orthopedic/poncho/arithmetic, pedagogue/phony/predator
nirvana: wing/ion/gin, window/nerve/now, weather/fenestra/relate, winnow/veil/nova
scandal: scale/sickle/salsa, scan/clan/chant, escalator/estate/calculator, echelon/decent/reckon, condescend/candle/consensus
fashion: fact/flat/faint, doom/bloom/zoo, hacienda/habit/ancient, confetti/passion/continent, anathema/fascinate/anthem
waltz: walk/wax/way, evolve/wall/solvent, helix/whirl/hamlet, helicopter/heliotrope/humiliate
bugle: beef/bear/mere, butter/cheese/bull, bulimia/bulldoze/climax, buffalo/bug/ball, Gurkha/taurus/gram
bus: opera/opal/embrace, copy/comply/corpus, manure/train/module, inure/rebus/inert
vegan: wake/waste/wax, watch/worth/vast, surveillance/meat/miscellaneous, bivouac/vague/boat, wait/week/art
nemesis: nomad/nova/anomaly, numb/thumb/forum, nimble/enemy/anime, metronome/amnesia/menopause, economy/name/acronym
pioneer: pedestrian/pretend/present, octopus/cousin/corpus, pajamas/first/program, pedigree/pediatrician/discreet, impeach/pie/impact
courage: record/mercy/region, credit/believe/critic, accordion/quarry/complexion, grant/cardinal/garnet, miscreant/cord/discrete
garden: orchard/orthodox/chakra, court/Eden/cortex, chorus/guard/cruise, curtsy/courgette/currency, cohort/exhort/cyborg
foreign: door/orgy/boon, forest/fret/resent, forensic/fortnight/fragment, forfeit/forage/receipt, thyroid/fore/thin
quaint: know/cow/ban, noble/neglect/naval, cunning/curtain/canine, uncouth/gnaw/until, narrate/knot/affiliate
bitter: bait/tooth/bind, beetle/beat/settle, fission/Beatles/fiction, abet/better/abide
insect: section/bug/station, saw/entomology/salt, scythe/scissors/soothe, sedge/sect/siege, Saxon/saxophone/stallion
science: conscience/conjecture/concrete, ski/chemistry/size, schedule/knowledge/cheque, nice/skill/niche, sheath/sky/subject
agony: navigate/nave/salvage, essay/pain/jess, synagogue/ego/symposium, ambassador/wagon/accomplish, squat/agog/station
weird: worm/ward/wont, divorce/vermouth/dictator, awkward/word/apparel, anniversary/wizard/strawberry, vermilion/very/verdict
legend: lesson/lea/ledge, elegant/entertain/plant, anthology/autonomy/authority, sacrilege/ledger/salvage, coil/leg/cool
pattern: patriot/platform/project, patter/pastor/latte, perpetrate/mother/prostate, compadre/abbot/capable, Patrick/Peter/platonic
futile: refuse/respite/rule, funnel/useless/full, font/fund/fin, geyser/fusty/expert, ingot/fountain/invent
flour: flower/fodder/foundry, blade/brace/bond, Florida/fledge/forum, portfolio/flow/parlor, chlorophyll/floor/cholesterol
color: hall/mall/gall, hell/dye/hostel, helmet/collar/hamlet, apocalypse/cello/accommodate, eucalyptus/heal/ecclesiastic
compliment: plus/palm/ply, plenty/praise/plant, supply/plump/apply, expletive/complicate/expert, plethora/please/platform
vowel: voice/poise/volume, vouch/speak/vector, epic/consonant/epidemic, advocate/avocado/antidote, provoke/vow/profess
dragon: dragoon/region/magnify, drake/see/dial, draconian/snake/median, tarragon/drachma/talisman, rankle/drag/rail
female: fetus/woman/fuse, filial/fertile/full, felicity/fetish/explicit, fennel/feline/fender, hidalgo/male/hale
author: auction/autopsy/patron, August/abrupt/acquit, waist/writer/waste, nickname/auto/nautical, auxiliary/audio/affiliate
mister: master/meditate/motel, much/man/mean, maxim/mist/mantis, omega/minister/tome, maharaja/sir/mandarin
menu: minute/median/mentor, mince/tiny/meal, minister/dish/monitor, minestrone/menial/metropolis, minstrel/main/immense
disaster: star/shear/stead, astronaut/planet/structure, asterisk/catastrophe/address, constellation/stare/cellar
company: food/foil/cook, pantry/bread/patron, foster/pest/father, forage/pan/fang, pester/pastry/prose
parliament: parole/pale/prize, problem/government/premium, ballistic/speak/alias, symbol/parachute/sibling, devil/ball/dial
physics: future/wife/fracture, husband/nature/husk, neighbor/is/lighter, build/fiscal/bull, imp/psychology/skim
paradise: dough/heaven/dogma, figure/garden/ignore, dairy/clay/decay, effigy/fig/exhibit, lady/parade/last
toilet: text/weave/get, technology/loo/tuberculosis, subtle/toil/salute, architect/tile/arithmetic, dachshund/tax/document
dainty: doctor/detect/dictator, dignity/teach/dissent, paradox/decade/purgatory, disciple/delicate/dissolve, disdain/didactic/affidavit
cholera: yellow/cell/cellar, gold/solder/oval, melancholy/humor/mayor, arsenic/green/appendix, chlorine/choir/choice
cabbage: chief/chase/cheer, capital/capable/catalyst, cattle/lettuce/catheter, mischief/capture/incline, achieve/kale/assemble
murder: mortal/motel/module, mortgage/kill/meditate, ambrosia/nightmare/hamburger, moribund/mortadella/mandarin, amortize/mortar/accommodate
grenade: grain/bomb/gin, granite/seed/genie, kernel/acorn/kerchief, filigree/granny/fledge, geriatric/gram/vertebra
meal: measure/dinner/mere, moon/lunar/mean, semester/oatmeal/remember, dimension/mile/defense, symmetry/metal/segment
salary: salad/slack/atlas, sauce/pepper/stage, sausage/wage/salvage, saucer/sail/superb, halogen/sale/harmony
recipe: catch/cadet/cent, have/cook/hale, cash/take/can, purchase/cap/prescribe, hawk/habit/hart
apricot: kitchen/rich/kerchief, biscuit/bake/bit, pumpkin/apple/prohibit, terracotta/melon/thermometer, precocious/peach/premium
canary: kennel/cat/engine, hound/bird/horn, cynic/Sirius/can, corgi/dog/crisis, chenille/cane/chandler
radish: root/carrot/rent, radical/garlic/rail, eradicate/rhubarb/duplicate, wort/red/wright
truffle: thimble/finger/tissue, thousand/swell/tug, tumor/mushroom/torque, tumult/trowel/stimulus, protuberance/trouble/produce
traitor: betray/give/treaty, pardon/spy/patron, date/day/deck, dose/deal/prose, anecdote/trader/acute
vehicle: wagon/legion/wont, voyage/bus/vigil, weigh/wheel/wright, trivial/vegetable/testicle, earwig/car/euphoria
charm: enchant/cock/benchmark, recant/song/relate, incentive/amulet/incognito, shanty/candle/sentry, hen/canal/head
soldier: solid/army/solve, save/saint/stove, safe/salary/set, catholic/sole/tectonic, hologram/hole/program
bourgeois: borough/booth/wrought, burgher/lighter/liturgy, barrow/mountain/prowess, iceberg/borrow/incisor, Bridget/bury/bandage
ostrich: egg/emu/extraterrestrial, ovary/bird/orgy, aviation/avocado/vocation, auspicious/sparrow/insidious, cockney/omelet/convey
cruel: raw/blood/raj, creatine/mean/certain, pancreas/crystal/parable, creosote/cruise/creature
marine: mermaid/sea/memoir, marsh/navy/mayor, marinate/marmalade/mandarin, rosemary/Mary/remedy, morass/mare/marquis
alibi: alien/other/vain, else/excuse/melee, adultery/alley/casualty, parallel/ally/apparel, allergy/altar/apology
etiquette: ticket/time/strike, stitch/strait/sentient, instinct/intelligent/innovate, steak/steer/stellar, distinguish/sting/optimist
ambition: exit/exhibit/edition, issue/go/tissue, perish/amble/plight, county/visit/cousin, obituary/itch/habitat
atom: anatomy/anomaly/autopsy, temple/cut/sample, entomology/molecule/emotion, contemplate/tomb/confederate, template/tomato/plateau
eager: edge/sour/redeem, acid/keen/abide, vinegar/sharp/vegetable, acne/eagle/accent, oxymoron/acre/omnibus
prison: surprise/suspense/stereotype, prey/grab/peso, comprehend/price/pretend, forget/press/fragment, beget/pregnant/present
poison: potion/drink/phone, beverage/potato/repertoire, imbibe/venom/imply, bibulous/pot/stimulus, bib/bible/bit
noon: nine/naive/endocrine, novena/nun/invent, enneagram/none/entertain, Navratri/new/naval
humble: human/earth/hut, homage/modest/hospitable, homicide/hummus/hospice, chameleon/humor/complexion, bridegroom/groom/bloom
clinic: lean/hospital/lien, climate/slant/captive, ladder/clean/ledger, lid/climb/lea
nausea: navy/name/naive, noise/poise/niche, nautilus/pendulum/contagious, Argonaut/naughty/automatic, navvy/navel/sensual
cereal: create/cortex/current, crescent/consent/resent, croissant/grow/continent, crew/sincere/corn, recruit/serial/receipt
candidate: candle/cadet/canine, candid/lamp/confide, chandelier/elect/chair, incense/Canada/immense, frankincense/candy/fan
porcelain: porcupine/prize/physician, porpoise/prostate/profess, aardvark/porch/armada, farrow/china/carol, Orkney/porridge/reply
budget: belly/ball/bull, bulge/burgess/ledge, bolster/bag/boutique, bellows/bulk/boat, Belgium/bell/epithelium
glamour: grammar/stigma/garnet, carve/coarse/chair, graffiti/scratch/gelatin, graft/school/gut, crab/glitter/car
flamingo: flame/fame/flat, black/pink/slack, flamboyant/fire/fang, fulminate/flash/duplicate, phlegm/phoenix/palm
insult: assault/assemble/sensual, result/jump/rest, salient/offend/solvent, sauté/salt/salute, somersault/salad/sentiment
fool: folly/foil/full, balloon/jester/boon, bowl/foliage/bond, bullock/bellows/bloom, ballot/fall/booth
plague: complain/captain/clarinet, plaintiff/plateau/plant, plankton/flog/platonic, plectrum/plank/spectrum, apoplexy/pest/apply
taxi: tax/meter/wax, task/cab/atlas, tact/touch/trait, entire/tactics/estate, integer/tangerine/shingle
mosquito: musket/gnat/quiet, muscarine/muscle/miscellaneous, myiasis/musk/mantis
crucial: cross/crisis/corps, crux/croissant/vital, crusade/cruel/confuse, crucible/crude/cordial
bandana: band/scarf/ban, bundle/ribbon/tie, bend/bangle/bear, Bundt/husband/understand, tulip/bandit/talisman
pirate: experiment/parrot/fright, peril/corsair/pilot, empirical/danger/euphoria, fear/buccaneer/fret
trouble: disturb/stir/disrupt, turbine/bother/whirlwind, storm/tumult/stool, turbo/turmoil/trope, perturb/turban/pasture
anemone: animal/wind/anomaly, animate/spirit/anthem, unanimous/cartoon/condominium, animosity/enemy/amnesty, pusillanimous/anemia/protagonist
fence: defend/sword/decent, gun/hedge/wall, manifest/gate/magnify, infest/pistol/inert, bane/foil/one
gusto: choose/flavor/cost, disgust/select/appetite, ageusia/savor/subsidy, Angus/gust/vanguard, Valkyrie/taste/vegetable
fragile: break/delicate/brace, frail/brittle/glass, fraction/crack/fiction, refrain/fragrant/restrain, saxifrage/fraught/strawberry
obese: eat/fat/get, edible/weight/food, etch/glutton/detect, comedo/devour/comply
loose: lose/slack/hose, analysis/lax/free, absolute/release/solstice, palsy/lust/ply, forlorn/louse/foreclose
molasses: marmalade/treacle/honey, mellifluous/melody/metropolis, Melissa/mellow/mead
glacier: cold/frost/cell, congeal/ice/context, jelly/iceberg/reply, gelato/glaze/relate
scribble: script/write/critic, describe/doodle/letter, manuscript/pencil/discreet, Shrove/scroll/solve, shrive/pen/strike
cascade: accident/fall/accent, chance/waterfall/tumble, case/suitcase/chase, cadaver/cataract/chapter, occasion/cadet/occult
rhythm: stream/drum/strain, diarrhea/beat/flow, catarrh/river/chapter, hemorrhoid/tempo/orthodox, maelstrom/rhyme/momentum
lava: laundry/wash/slander, latrine/water/soap, lotion/magma/legion, dilute/toilet/derive, lavender/volcano/ledger
ponder: pound/weigh/phone, spend/wonder/shed, pensive/pond/prevent, penthouse/muse/menopause, pansy/pander/parry
amateur: enemy/friend/exempt, amicable/amethyst/love, paramour/romance/parlor, Amanda/fan/armada, amigo/amen/arm
cosmetic: cosmos/lipstick/crisis, census/galaxy/consensus, censor/universe/conductor, microcosm/comet/dichotomy
ostracize: osteopath/bone/banish, ossify/skeleton/subsidy, ossuary/pearl/foundry, osprey/ostrich/secure
tennis: tent/rent/torment, tone/racket/tome, lieutenant/elastic/testament, sitar/tongue/shear, tetanus/ten/tangent
team: duke/group/deck, educate/duck/evacuate, tie/lead/time, abduct/steam/abrupt, wanton/train/tenant
torch: torture/structure/cryptocurrency, tortilla/fire/patriarch, tart/scorch/hart, nasturtium/turn/curriculum, thwart/twist/treaty
ransom: example/buy/embrace, prompt/simple/project, consume/money/concise, vintage/random/vigilante, sumptuous/handsome/symposium
armadillo: army/fit/yard, article/turtle/parable, arthritis/dill/authority, alarm/arrow/alias, logarithm/algorithm/flourish
peasant: pagan/plaza/piazza, page/farmer/pen, pay/peanut/ply, peace/pleasant/padre, propaganda/pheasant/protagonist
coy: quit/summit/guide, quite/toy/cheque, while/shy/choice, requiem/decoy/reconcile, tranquil/koi/trail
duty: debt/derelict/dime, able/task/alter, gift/tax/gut, malady/duet/mall, endeavor/have/endocrine
mustang: mash/car/mean, medley/mustache/horse, meddle/mingle/media, promiscuous/mustard/phosphorus, pell-mell/mess/pendulum
district: strict/stick/stigma, stroke/store/stereotype, stress/area/assess, streak/string/stead, astringent/street/sentient
toast: thirst/drink/optimist, terrace/bread/embrace, terrier/desert/thermometer, torrent/roast/torment, inter/terror/inert
talent: elated/estate/latte, translate/late/devastate, tolerate/retaliate/ventilate, legislator/lateral/lexicon, tantalize/tall/testament
sky: hide/cover/give, house/skin/hostel, scum/skull/spectrum, squire/obscure/secure, custody/ski/casualty
modern: model/motel/melee, modest/meter/month, medicine/new/decline, must/mood/vast, Medusa/medium/momentum
mezzanine: middle/balcony/melee, medieval/magazine/center, mediocre/medicine/mere, immediate/maze/imperative, Mesopotamia/meaning/metropolis
pretzel: brief/arm/prize, bra/short/snack, bracelet/bridge/resilient, merry/pretty/mentor, brachiosaurus/bracket/tuberculosis
send: sense/present/suspense, sentence/census/cent, scent/ascend/set, sentinel/senate/mail, widdershins/sand/address
dean: December/college/remember, dozen/deacon/nine, decimate/decent/decorate, hundred/denim/understand, tithe/den/tissue
venom: Venus/love/verse, win/venture/poison, wish/revenge/selfish, venerate/vein/vertebra, wean/want/clan
street: straw/road/stage, destroy/stern/distress, stray/stream/sentry, strategy/strict/stereotype, consternation/star/contact
cement: scissors/cut/schizophrenia, decide/concrete/decent, precise/cemetery/present, chisel/scent/cruise, circumcise/cider/conjecture
lung: elevate/breath/neglect, relieve/lunge/pulmonary, relevant/lift/resilient, lever/eleven/ledge, carnival/level/currency
concern: crime/sieve/scribe, secret/concede/seduce, secretary/conceal/seminary, hypocrite/corn/concrete, riddle/sacred/riding
platinum: plate/plain/latte, place/plenty/gold, platypus/planet/paralysis, flatter/plaster/broad, flan/platoon/fan
haul: class/drag/climax, calendar/halt/shout, clear/hall/carol, council/hollow/concise, eclair/call/nectar
want: vacation/wish/vocation, vacuum/van/empty, avoid/wander/acquit, vanish/vanilla/mantis, wanton/wait/chant
defy: faith/identify/faint, federal/deify/trust, fiancé/confetti/fin, Wi-Fi/define/infringe, bide/fiddle/bind
lager: law/legal/lea, lair/delay/beer, lay/lagoon/way, litter/league/lighter, fellow/lawn/deploy
flax: complex/fold/context, employ/please/linen, display/play/dissolve, exploit/flex/extort, accomplice/comply/accomplish
fleet: fly/navy/levy, flutter/flee/water, pulmonary/fluid/purgatory, pneumonia/plumber/fast, plutocrat/flat/platform
interest: yes/exist/rest, essence/yesterday/bank, proud/prove/prose, sin/prudent/ion, swastika/arrest/salsa
gist: jet/joust/get, object/junction/point, ease/guest/verse, adjective/jest/throw, enema/theme/engine
corset: corpse/bra/coarse, corporation/course/body, corporal/corner/corn, midriff/cork/monitor, leprechaun/court/repertoire
molar: mill/grind/gall, mellow/milk/tooth, mold/moral/module, emolument/molecule/document, maelstrom/melody/smartphone
sewer: aquarium/drain/acronym, island/isle/slander, aqueduct/equal/subject, gouache/eagle/fletcher, Scandinavia/sew/condominium
end: advance/bend/cadence, answer/amend/front, antic/entire/appendix, ancestor/ant/amnesty, antler/auntie/chandler
thug: toga/roof/tome, thatch/toggle/robber, tile/tiger/thin, detective/tectonic/derelict, stegosaurus/tug/stimulus
floor: plan/flood/plaza, piano/flour/carpet, explain/applaud/epitome, Poland/polka/pork, supplant/planet/stallion
trophy: tropic/medal/tectonic, heliotrope/turn/catastrophe, retrieve/trouble/remote, entropy/atrophy/royal, troubadour/trot/turbulence
loud: listen/noise/lien, slave/lute/famous, Cleopatra/lout/calculator, ciao/cloud/cow, leer/clear/uber
parade: parent/march/prevent, apparatus/paradise/ready, parachute/spare/patriarch, emperor/paradox/improve, pauper/pair/pale
neon: new/fresh/pew, novel/know/light, Novocain/noon/incline, Neanderthal/newt/entertain, Naples/Napoleon/nave
hectic: school/hectare/soothe, scheme/schism/hold, sketch/schedule/stick, epoch/synecdoche/explicit, eunuch/echo/benchmark
jail: cage/cavalry/cadet, cavity/caveat/prison, church/caviar/curtain, cajole/hole/vault, decoy/alcove/decay
oriole: aurora/aural/art, Easter/aura/bird, east/orient/last, Eldorado/orange/dawn, Austria/austere/abbreviate
wield: valentine/sword/ventilate, ambivalent/rule/ancient, convalesce/valley/cholesterol, herald/weld/head, Vladivostok/valet/verdict
rodeo: roll/cowboy/royal, role/surround/wheel, roulette/rotisserie/respite, control/road/conductor, comptroller/rot/cosmopolitan
thyme: perfume/rhyme/profess, dust/thigh/herb, stew/time/shed, typhus/theme/smoke, Dublin/thumb/decline
soprano: open/low/one, sum/soup/singer, sovereign/sober/solder, valet/soap/vast, hypochondriac/opera/cryptocurrency
loan: lend/remain/clan, eclipse/leave/debt, relic/alone/reckon, delinquent/liquid/dissent, ellipse/elixir/defense
gorgeous: gorge/gullible/grange, gargle/gorilla/gurgle, gargoyle/gorgonzola/garnet, carnivore/gourmet/swallow, jargon/gorgon/region
ensemble: same/one/name, simple/summer/band, seem/sesame/siege, samovar/sample/seminary, facsimile/semi/fame
marquee: mark/marble/mayor, margin/margarine/theater, march/marsh/impact, Denmark/market/border, Mercia/Mars/media
tribe: tribune/trick/turbulence, testify/tribulation/triumph, travel/truce/torque, trellis/try/number, protest/test/prowess
strap: apostrophe/trophy/smartphone, strobe/stress/belt, strep/street/strain, strophe/strip/turn, strabismus/trap/station
auburn: album/white/arm, elf/alpaca/cell, oaf/albatross/opal, daub/aubergine/uber, albumen/burn/acute
matter: matrix/mature/marquis, metro/mattress/mutter, matrimony/mate/harmony, madrigal/matador/meditate, matriculate/matinee/humiliate
furnace: warm/term/gram, thermos/hermit/furniture, forceps/fur/fracture, hypothermia/form/force, fornicate/fire/fortnight
category: allegory/catalog/apology, cram/cat/agriculture, gregarious/cater/rhinoceros, agoraphobia/agony/gather, egregious/Gregory/epithelium
life: liver/library/liturgy, leave/loaf/glue, twelve/lip/testicle, eleven/eclipse/fleeting, lipid/libido/imply
treat: train/treasure/tradition, tractor/treason/pull, portrait/tree/prohibit, distraught/trade/discrete, trattoria/threat/extraterrestrial
cemetery: hide/symmetry/guide, citadel/comma/seminary, haunt/cement/chant, coma/comet/grave, incunabula/hunt/vocabulary
age: junior/ache/ignore, June/edge/life, aye/agent/anime, utopia/July/initial, Junker/jungle/jess
mutiny: movie/mutton/memoir, moment/motto/mutant, mob/emoji/month, motif/mountain/push, moped/mute/median
lunge: longitude/lingerie/confide, linger/linguine/stretch, Lent/plunge/rent, Lombard/languid/omnibus, purloin/lung/plight
ferment: bread/ferocious/remedy, brand/fern/wine, brandy/branch/ban, broth/brown/boil, barmy/firm/parry
deputy: computer/putrid/captive, amputate/purse/clean, reputation/putty/redemption, puree/purple/pretend, raconteur/depot/reconcile
orient: origin/horizon/riding, rival/oracle/order, abort/orbit/art, earnest/river/east, rennet/ornament/resent
stupid: type/stomach/trope, typo/typhoon/stoic, steeple/step/settle, timbre/timber/hit, stepmother/stew/soothe
alloy: rally/colleague/rail, ligament/legal/tie, religion/allegiance/edition, furl/alley/fuse, liaison/alligator/lexicon
galaxy: lactose/milk/autopsy, lactation/gala/inflammation, lettuce/cream/fletcher, Galatea/gallon/plateau
season: sow/plant/now, seminar/Saturn/stellar, seminal/semester/sensual, disseminate/semolina/discrete
senate: senior/old/sentiment, senile/council/sickle, sir/sirloin/skim, seigniorage/sinister/shingle, seneschal/signal/sentient
focus: curfew/fire/pizza, foyer/lobby/fodder, fusilier/fuse/sibling, fusillade/furnace/affiliate
ditto: token/quote/tenant, teach/repeat/same, digit/copy/vigil, paradigm/dot/program, judge/duplicate/tug
martyr: memory/hero/vector, commemorate/saint/witness, memo/martial/remote, mourn/mortal/remind
insomnia: hypnosis/nap/holistic, soporific/morphine/sleep, sweven/siesta/dream
calculate: calcium/lime/count, chalk/inculcate/carol, calculus/abacus/occult, calcify/recalcitrant/compute
delirious: learn/fever/shear, folklore/crazy/mad, lore/lyre/rule
fierce: feral/ferret/wild, megatherium/savage/epithelium, theropod/ferry/beast
leash: lease/dog/atlas, relax/loose/rajah, relish/leech/selfish, laxative/lasso/devastate, slake/language/salsa
ditch: dike/dish/dime, crucifix/digit/stitch, transfix/fetish/affidavit, fibula/figure/pin, microfiche/fiber/pesticide
`;
