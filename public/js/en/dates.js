// When each English word on the trees is first known to have been written in English. Dictionaries often disagree by a few
// years, and older books keep turning up, so take them for a good idea of its age and no more.
//   OE      Old English, before 1100        1300s   some time in that century       1580s   some time in those ten years
//   1300    about that year                 1785    that year                       -       a name, which has no such date
// A word with @ is only meant on the tree of that puzzle word, where another word is spelled like it elsewhere.

export const DATES = `
OE: abide, alb, alight, along, answer, anthem, any, arm, August, ball, ban, bane, barm, barrow, be, bear, become, beetle, beget, bellows, belly, bend, bereave, beset, bide, bind, bishop, bishopric, bit, bite, bitter, black, blade, blossom, boat, boatswain, bolster, borough, bowl, brand, bread, break, brew, bridegroom, brimstone, broth, brother, build, bull, bullock, burden, burn, butter, can, candle, cap, Capricorn, carve, chalk, chill, choose, church, cold, come, cook, cool, corn, Cornwall, cow, crab, cram, creed, cross, cunning, daisy, daughter, December, deed, deem, Denmark, devil, disciple, ditch, do, doom, door, dough, drake, dust, ear, earnest, earwig, east, Easter, eat, eaves, edge, eight, eke, eleven, elf, else, end, ever, eye, eyot, fan, fang, farrow, farthing, father, fear, feather, fellow, fennel, fetter, few, field, fifteen, fifty, finger, fist, five, flax, fledge, fleet, fleeting, float, flood, floor, flow, flutter, fly, fodder, food, foot, forget, forlorn, fortnight, forty, foster, four, fourteen, fret, full, furlong, gall, genesis, gird, give, gold, gossip, Greenwich, guest, gut, hall, Harold, hart, have, hawk, head, heart, heave, hell, hen, hide, hide@cemetery, home, horn, hornet, horse, hose, hound, house, hundred, husband, imp, inch, is, island, kerf, kernel, kin, kind, king, kingdom, kitchen, kith, know, ladder, lady, lair, last, lather, law, lay, lea, lean, learn, leave, lend, lid, lie, life, light, listen, live, liver, long, lore, lose, loud, low@haul, Lucifer, lung, lye, mark, marsh, martyr, mash, master, mead, meal, mellow, Mercia, mere, merry, mete, middle, midge, midriff, mildew, mill, mind, mint, mirth, mold, Monday, month, moon, mother, mourn, mouse, much, murder, mussel, must, name, neighbor, nest, nestle, new, night, nine, noon, Norway, nose, nostril, now, October, offer, one, only, open, orchard, otter, over, palm, paradise, Pentecost, place, plant, pole@peasant, pound, proud, quern, quick, quicksilver, radish, raw, rear, reckon, red, rich, riddle, right, rise, root, run, rust, saddle, salt, saw, Saxon, school, score, scythe, sedge, see, seed, self, send, September, set, settle, seven, sharp, shear, sheath, shed, shirt, short, shrive, sickle, sight, sin, sister, sit, slack, slake, snow, some, soot, sooth, soothe, sow, spend, stall, stand, star, stead, steed, steep, steeple, stepmother, stick, stitch, stool, storm, straw, strawberry, streak, stream, street, strew, strike, stroke, stud, sun, Sweden, sweet, sweven, talent, tar, teach, team, teem, temple, ten, thatch, thimble, thin, thirst, thorough, thousand, three, thrill, through, thumb, tide, tie, tile, timber, time, tithe, token, tooth, tow, tray, tree, trough, truce, true, truth, Tuesday, tusk, twelve, twenty, uncouth, understand, up, verse, wain, waist, wake, walk, wallow, wane, warm, wash, watch, water, wax, way, wean, weather, weigh, welcome, wet, wheel, while, wick, wield, win, wind, winnow, winsome, wise, wish, wit, witness, wolf, wont, work, worm, wort, worth, wright, wrought, yard, yellow, yes, yoke, yolk, young, youth
1100s: accord, advent, band, betide, boon, booth, cell, council, court, cousin, duke, low@lager, multiply, nasturtium, onion, peace, prison, prophet, rent, rob, swain
1200: anniversary, article, aye@age, birth, blame, bloom, bulge, calendar, catch, chapter, charge, cheer, convent, cost, courtesy, cruel, custom, demon, dignity, figure, flower, fuel, general, get, gin, hale, hypocrite, journey, judge, Jupiter, legion, licorice, matter, medicine, microcosm, mold@modern, noble, November, once, patriarch, pay, peril, plight, poison, poor, purgatory, quaint, quire, raise, ransom, record, relic, religion, remedy, route, rule, same, save, scribe, seat, seem, senate, sentence, shingle, simple, sky, special, spice, state, strait, sue, summon, synagogue, term, trust, until, vamp, vigil, wait, want, waste, window, wing
1200s: acquit, advance, advice, age, ally, ampoule, arithmetic, art, astronomy, aureole, authority, betray, beverage, blasphemy, bond, burgess, bylaw, cage, cape, capital, carrion, case, cattle, cave, cellar, chair, chapel, chattel, chess, circumcise, circumstance, city, clear, color, comfrey, company, conscience, cope, corner, crime, crucifix, cull, dainty, dairy, dame, damsel, danger, debt, defend, describe, destroy, dicker, dike, discord, display, distance, distress, dragon, dropsy, eager, ease, eclipse, emperor, enemy, envy, estate, faith, fame, fender, fierce, flatter, flour, folly, fool, foreclose, foreign, forest, friar, furnace, gargoyle, gentle, gift, grange, grant, grief, guise, habit, haunt, homage, homicide, hospital, host, hostage, hostel, humble, idol, incense, instrument, junior, kerchief, kine, Kyrie, ledge, lesson, lettuce, levy, loan, loose, lunatic, malady, maul, memory, minister, minor, minstrel, misericord, money, monument, move, music, nature, nice, noise, office, ostrich, parable, parlor, perish, physician, plaice, plate, platter, plenty, prey, prowess, pure, pursue, quit, realm, reign, respite, riding@tribe, robe, roll, round, royal, russet, salary, siege, solstice, sovereign, spy, square, squire, stable, stage, station, statute, store, succor, suffer, superstition, symphony, testament, thwart, tidy, torch, torment, traitor, travail, treason, tribe, trinity, trouble, tug, unicorn, venison, venom, vermilion, voice
1300: account, acquaint, adjoin, affair, alone, amethyst, ancestor, apparel, assent, author, avail, beef, betroth, brief, caitiff, car, carol, cathedral, cement, certain, chance, charm, chase, check, chief, claim, collar, companion, consent, convey, corpse, corset, count, county, courage, course, covenant, coverlet, creature, curfew, current, cursor, curtain, defame, defense, defy, deign, deity, descend, despise, dispute, disturb, divine, doctor, dozen, dress, due, dungeon, duty, engine, escape, exchequer, fable, faint, fairy, fashion, fealty, feign, flat, florin, flourish, forfeit, fortune, garden, gender, girth, hauberk, incarnation, incline, inter, issue, jail, join, joust, June, latrine, lavender, leash, lever, litter, madam, majesty, major, marquis, matrimony, mayor, measure, medley, melancholy, mention, mischief, miscreant, muster, nation, necromancy, nimble, number, oblige, organ, orient, palsy, pantry, pardon, pare, parish, parliament, pasture, patron, pen, penthouse, perfect, pinnacle, pirate, plain, pork, potion, present, prose, pulley, purchase, purge, quarter, rail, refuse, region, release, relish, renown, requiem, restore, resurrection, rhinoceros, ruby, sacrilege, safe, sample, season, second, see@nest, sir, size, slander, slave, sojourn, soldier, spite, squat, stew, strain, stray, stress, substance, subtle, suit, sum, supplant, supple, surgeon, tax, tent, theme, trace, treat, treatise, trespass, vacant, vain, valor, value, vanish, vault, venial, venue, verdict, victuals, vigor, villain, vinegar, vision, void, vowel, voyage, wanton
1300s: abandon, abet, able, ablution, abridge, absent, absolute, abstract, abundance, accent, accident, acclaim, accomplish, achieve, act, acute, address, adieu, adjective, adjourn, admonish, adultery, advantage, advocate, agony, alarm, alien, allegory, alloy, alter, ambassador, ambition, amorous, amortize, amphisbaena, amphora, anatomy, ancient, animal, animate, antipodes, antler, apocalypse, apoplexy, apothecary, appetite, apply, aqua, Aquarius, army, arrest, arsenic, ascend, aspect, assault, assemble, asterisk, astrology, Atlantic, attribute, aurora, avoid, awkward, bait, base, belong, benefit, benign, biscuit, brace, brandish, bugle, bulimia, bundle, cadaver, cadence, calculator, captain, captive, carry, catholic, cemetery, censure, cent, chameleon, chandler, chant, chaplain, chariot, charnel, checkmate, chisel, choice, choler, cholera, cinquefoil, citizen, civil, clamor, client, climate, cockney, colony, comment, commotion, complain, complement, complete, complexion, comprehend, conceal, concord, concourse, concrete, condescend, confederate, confess, confuse, congeal, conjecture, conjunction, consequence, constant, constellation, constitution, consume, contagious, continent, contract, contrive, convenient, copious, copy, cordial, cornea, corporal, corpulent, corpus, correct, corrupt, count@deputy, courier, coy, create, credible, crescent, crone, crude, cycle, date, daub, dean, decide, decline, decree, deluge, denomination, derive, desolate, destitute, determine, devour, diarrhea, dictator, dig, digit, dime, dimension, diocese, direct, discern, discourse, discreet, discrete, disdain, dissolve, distract, distraught, diurnal, divorce, doff, don@fashion, duress, ecliptic, ecstasy, egg, embrace, empire, enchant, endeavor, endure, entire, entreat, equinox, erect, essence, eternal, ethics, eunuch, evident, ewer, example, execute, exempt, experience, experiment, expert, exploit, fate, feat, felicity, female, feminine, fence, ferment, ferret, fervent, fervor, fetlock, fetus, filial, firkin, fix, flame, fletcher, foil, forage, fraction, fragment, frail, frankincense, fraternity, fume, future, galaxy, garnet, genius, gorge, grain, grammar, guide, gun, hamadryad, hamlet, harmony, hectic, hellebore, hemorrhoid, herald, history, husk, hydra, idea, idiot, imbibe, immediate, impeach, imply, impute, increase, index, ineffable, infamous, infant, infect, ingot, instant, institute, involve, irk, jargon, jelly, jess, joist, journal, juncture, kennel, laches, languish, laundry, lavatory, laxative, lease, leaven, lees, legend, Lent, lethargy, lieutenant, ligament, lighter, linger, Lombard, longitude, lynx, magnify, malign, malleable, mallet, mania, manifest, margin, material, matrix, matron, mean, meddle, Medusa, meridian, mermaid, metropolis, migraine, mince, minute, mistress, mode, molar, moment, monster, mortal, mortgage, mortify, mortuary, motive, muscle, muse, musk, native, navy, Noel, noun, novelty, novice, object, obstacle, occasion, Occident, offend, omnipotent, optic, oread, ostler, ounce, overweening, oyster, pagan, pale, paramour, parochial, parvis, pastern, pastor, pattern, paucity, pawn, pedagogue, pensive, periphery, perpetual, perspective, perturb, petition, pew, phlegm, plague, plaintiff, plaintive, plait, plover, ply, pole@wheel, pomegranate, ponder, porpoise, poultry, preface, president, pretend, prize, problem, proclaim, profess, promote, prompt, prostrate, provoke, prudent, purloin, quart, quiet, quite, quotidian, radical, rankle, receipt, reconcile, rector, redemption, redress, refrain, refund, regal, regiment, regular, relax, relieve, rely, remember, render, repair, repeat, reply, reputation, resemble, residue, resist, respect, restrain, revolve, rover, rowel, rubric, salad, salute, satrap, sauce, saucer, saxifrage, scan, scent, schedule, schism, science, scissors, script, scum, secret, secretary, sect, section, sedition, seminal, seneschal, senior, sentiment, sequence, session, share, single, skirt, Slav, sober, solder, sole, solid, solitude, solve, source, species, specious, spectacle, splay, stallion, statue, stupor, subject, subsidy, superlative, supply, surprise, suspect, tart, task, tenant, testify, tetanus, text, thesis, thyme, tissue, toast, tone, tradition, trail, train, trammel, trance, transcend, transfer, translate, travel, treacle, treaty, trellis, tribune, tribute, tropic, tryst, unwieldy, vacation, valve, varnish, vassal, venery, vent, Venus, view, village, vital, vocal, volume, vouch, wardrobe, zodiac
1400: aggregate, augment, cardiac, carnal, catarrh, cornet, deputy, difficult, dismal, ensue, extol, fissure, funnel, incendiary, interrupt, lax, ledger, ligature, lotion, manure, memento, mosaic, numb, omega, origin, patter, polyp, porcupine, prevail, project, quadrant, quarry, quintal, rectify, rectum, reindeer, requite, sense, sewer, substitute, summit, survey, suspense, tennis, vaunt, vegetable, weird
1400s: abbreviate, abject, adjacent, affable, agriculture, alias, alleviate, amicable, amity, animosity, antidote, aquatic, assess, assimilate, assist, associate, atom, attract, auburn, bailiwick, bracelet, breve, brute, budget, bulwark, bustard, cabbage, carat, casualty, causeway, cervix, clan, claret, coarse, cohort, comestible, concave, concern, confide, congregate, construct, consummate, context, control, convalesce, convene, corn@corner, corporation, corporeal, cranium, crew, crisis, crucible, culture, curt, custody, dandelion, decade, decay, deck, defect, delinquent, denier, descendant, detect, detest, dial, diffident, diminish, dissent, distribute, docile, document, domestic, domicile, dominion, dose, duplicate, ecclesiastic, edition, educate, eject, elegant, elevate, emolument, employ, encourage, enema, entertain, episcopal, eradicate, escutcheon, ethnic, exeunt, exhibit, exhume, expedite, explain, extract, fabulous, facile, fecund, fertile, fiction, fidelity, flagrant, follicle, forum, fracture, fraternal, fulminate, furtive, garble, germ, gorgeous, gorget, graft, helmet, hostile, human, illuminate, immense, impetus, impregnable, incentive, infest, infidel, inflammation, infringe, ingenious, inoculate, instinct, instruct, interest, inure, inveigle, invent, itinerary, jetty, league@alloy, legerdemain, Levant, liable, luminous, lunar, march, marine, marmalade, maternal, maxim, mellifluous, memoir, mental, metaphor, misnomer, mizzen, mobile, moiety, motor, nausea, naval, nickname, nocturnal, novel, oblong, obsequious, opulent, oriflamme, orthodox, osprey, pansy, paradigm, parent, parley, peasant, pedigree, pericardium, persecute, pinion, pleat, poise, potable, precise, pregnant, premonition, prepare, prescribe, prevent, produce, prohibit, prolong, propitious, prospect, protect, protest, provide, pusillanimous, putative, quintessence, recline, redeem, reject, relinquish, remote, rennet, reside, rest, result, retrieve, revenue, revive, rosemary, rotund, rupture, sausage, scale, scribble, seigniorage, seminary, sensual, separate, sequel, Shrove, skim, social, solar, somnolent, stay, steak, stove, stratagem, strict, structure, stupefy, subjugate, sumptuous, supersede, supplicate, surge, surround, survive, symbol, synonym, terminal, terrier, testicle, texture, thurible, torture, tract, transit, tribunal, trident, triple, trivial, tumor, tumult, turbulence, type, union, unite, valentine, vanguard, venereal, ventilate, vertebra, vigilant, vintage, vocation, wagon, wizard
1470s: curtail, improve
1480s: relate
1500: comptroller, diabolical, faction, gravity, modern, obsess, ocular, suave, supine, timbrel
1500s: Argonaut, boor, cornucopia, gabion, horoscope, intelligent, margrave, paralipsis
1509: brevity
1510s: alternate, bilge, brumal, Cyclops, dissuade, dome, fragile, pauper, persuade, pilot, terrace, tome, trophy, widdershins
1513: Florida
1520s: accumulate, aggravate, anathema, antic, antithesis, capuchin, chapeau, conductor, conjugate, consist, contraband, contribute, don@dungeon, epitome, evacuate, extort, fumigate, gargle, gonorrhea, illustrate, impale, imperative, initial, leer, lustre, neglect, occur, paralysis, pioneer, seduce, somersault, supercilious, supreme, ticket, tolerate, twit, viper
1530: scapegoat
1530s: accommodate, affix, antique, apology, apostrophe, aqueduct, armada, assiduous, association, bankrupt, barmy, career, carnation, catastrophe, censor, century, concoct, decent, decorate, dissident, economy, effigy, egregious, elongate, encyclopedia, excrement, exit, fact, humiliate, hussar, ignominy, lien, mix, occult, paradox, perfume, pester, platonic, porcelain, prostitute, quietus, recant, secure, society, sorority, strath, subtract, tarragon, toilet, trope, vocabulary
1540s: aborigine, acrimony, appendix, archetype, arthritis, astringent, ballot, breviary, cachexia, carnival, cavity, civic, conjugal, conspicuous, corsair, credit, curtsy, cynic, doge, exterminate, foist, grave, immolate, innovate, insidious, instigate, jostle, maritime, mister, monitor, nominate, parallel, parenthesis, pentameter, perpetrate, platform, plethora, puny, regicide, revolt, sediment, segregate, stupendous, stupid, superb, symptom, vacuum
1550s: ambrosia, anemone, apricot, architect, atone, billow, caesura, conflagration, demonstrate, dilute, dryad, enthymeme, expect, factory, fornicate, furl, futile, Junker, liturgy, nautical, nectar, neophyte, nomad, onomatopoeia, panache, peso, postscript, rajah, retort, rhythm, scheme, scope, trove, utopia, vicinity
1560s: acme, bourgeois, burgher, calculate, capable, chorus, coil, despot, diabetes, distinguish, druid, ellipsis, elucidate, empirical, exclaim, exult, flamingo, helix, hospitable, illustrious, insult, jetsam, jut, levity, marquetry, metonymy, modest, mutiny, officious, orgy, pedestal, pentagon, portrait, Puritan, quintuple, relevant, salient, segment, shah, steganography, surly, symmetry, tetrahedron, trawl, turban, valet
1570: polyhedron
1570s: abort, amnesty, anomaly, armadillo, balloon, bib, caparison, compliment, crusade, democracy, emotion, escort, event, excise, excursion, heptagon, hypotenuse, infantry, integer, interject, matriculate, metastasis, model, nemesis, oval, pancreas, parabola, paronomasia, pell-mell, plus, rectangle, refraction, rival, rut, sentinel, sullen, tulip, valid, vast
1580s: abrupt, accomplice, analysis, atlas, beleaguer, buffalo, canary, canto, category, citadel, climax, concise, critic, dejected, desultory, diary, dirigible, epic, epistrophe, generous, haul, idiom, insist, intervene, jovial, Madonna, madrigal, magnanimous, major-domo, mandarin, mediocre, meditate, mestizo, module, molasses, mosquito, musket, musketeer, navigate, padre, page, parapet, physics, piazza, quatrain, rampart, recipe, rivulet, Sanhedrin, scandal, skeptic, spectator, stanza, symposium, tmesis, torrid, trait, transfix, universe, usquebaugh, zeugma
1590s: affidavit, agora, albumen, alert, anorexia, antagonist, antinomy, auction, auspicious, bandage, bandit, belvedere, cash, commemorate, contemplate, corridor, cynosure, decimate, dental, deracinate, disaster, disgust, ecumenical, edible, Eldorado, energy, entity, escalade, esplanade, essay, excavate, excruciating, frontispiece, gargantuan, genuine, grenade, Hades, hecatomb, hidalgo, hypochondriac, hypothesis, jugular, languid, lucid, manuscript, median, Mediterranean, opal, patriot, perfidy, perplex, petulant, precipice, prototype, Rajput, redundant, rout, sedentary, speculate, stigma, stratum, tangent, tantalize, translucent, truffle, ultramarine
1600: anonymous, auxiliary, avenue, baritone, candidate, canine, carnage, catheter, centipede, class, contest, decimal, dissect, disseminate, dogma, epidemic, exist, feral, flotsam, foundry, idiosyncrasy, idyll, impact, impede, inject, insect, legislator, leprechaun, lexicon, maniac, nautilus, nefarious, omniscient, operate, palisade, panegyric, pentathlon, peon, plane, premium, promiscuous, rally, resent, role, specter, strophe, toga, torrent, tranquil, tripod, unique, vegetate
1600s: Amanda, Atlantis, Belgium, comply, consensus, cosmetic, Creole, cultivate, durbar, guru, hospodar, hut, Ostrogoth, parade, pneumonia, quarantine
1601: rheumatism
1610: cadet, nomenclature
1610s: acquiesce, anterior, bucolic, Caesarean, census, cognate, compete, consternation, criterion, cult, cuticle, decoy, dichotomy, district, dominate, elated, epoch, expletive, explicit, ignore, integument, intercalate, llano, longevity, museum, niche, obstruct, padishah, parasol, parole, patronymic, pedal, rotunda, Sanskrit, sensation, sentry, similar, soffit, specimen, spectrum, strap, synopsis, synthesis, system, technology, tympanum, vehicle, villa, yogi
1613: computer
1614: logarithm
1620s: accolade, acid, apparatus, autonomy, candid, clinic, coeval, complicate, contact, discount, discriminate, ditto, dragoon, gusto, heliotrope, hydraulic, hyphen, insomnia, inspect, inundate, junta, juvenile, lucubrate, oaf, palindrome, plectrum, solvent, textile, turbid, unanimous, venerate
1630s: amphibian, amputate, anthology, compute, devastate, dinar, etch, fiduciary, forceps, juggernaut, miscellaneous, parry, program, punch, remark, selfish, sentient, specific, talisman, thermometer, vivid, voracious
1640s: cajole, cascade, clepsydra, coma, demagogue, demented, derelict, encyclical, eon, evolve, federal, ferocious, focus, granite, homogeneous, hotel, incognito, inert, invigorate, liaison, marinate, melee, opera, ostracize, pasha, phosphorus, precocious, prefix, prostate, protuberance, pumpkin, quincunx, recruit, regurgitate, resilient, reveille, salvage, sedate, squad, telescope, typography, ulterior
1650s: adroit, album, asymptote, autopsy, brandy, cacophony, Cambrian, cargo, cogent, complex, corpuscle, cortex, cruciferous, cruise, cumulus, currency, deciduous, degustation, disrupt, endemic, ennead, erupt, escapade, euphemism, forensic, genie, handicap, lacteal, mantis, morass, naive, narrate, nasal, obese, ossuary, ovary, oxymoron, paraphernalia, paraplegia, pendulum, pluvial, pony, primeval, puerile, pulmonary, ragout, reliquary, senescent, simulate, simultaneous, stellar, subcutaneous, suicide, synergy, syzygy, tact, tectonic, walrus
1660s: atrocious, barometer, calculus, celiac, chandelier, convivial, doyen, duenna, facsimile, filigree, gregarious, jaunty, lactation, mall, mnemonic, nectarine, ontology, organism, palimpsest, pandemic, rhododendron, senile, sketch, soporific, sternum, tuber, undulate, vermicelli, zoology
1670s: anecdote, aubade, bibulous, clairvoyant, demiurge, fusilier, horticulture, hygiene, incisor, levitate, minuet, nave, ornithology, protagonist, routine, status, suite, template, travesty
1678: plan
1680s: biography, chiaroscuro, commode, diagnosis, effervescent, font, fuse, maelstrom, maladroit, mob, ogle, paregoric, plaza, plexus, preponderance, stimulus, strabismus
1682: Louisiana, Philadelphia
1690: marquee
1690s: contrast, domino, homonym, jet, maharaja, maharajah, momentum, pool, solo, thymus, tortilla, trajectory, Valhalla
1693: Australia
1700s: Afghanistan, Ayurveda, boustrophedon, corps, gist, Kshatriya, Lothario, Scandinavia, tureen, Vedanta
1701: chaise
1702: bivouac, secede, strop
1703: delirious, ensemble
1704: metallurgy, prude, vector
1706: anabasis, aster, cheque, crucial, dyspepsia, fibula, obituary, phlox, trapezoid
1707: armistice, puree
1711: flotilla, junction, lipogram, mezzanine
1712: checkers
1713: gelatin, ossify
1714: condominium, connoisseur, presentiment
1715: costume, thaumaturge, whiskey
1716: pedestrian
1717: evanescent
1718: crux, propaganda
1719: levee
1720: chaperone, glamour
1720s: trio
1721: moribund, recrudescence
1722: portfolio, terracotta
1725: caramel, chute
1726: thyroid
1727: anemometer, demarcation, dendrite, euphoria, myopia, troubadour
1730: soprano
1732: constrict
1733: palaver
1734: roulette, Veda
1735: lunge
1738: chenille
1740: teleology
1741: bandana
1743: alibi, podium
1744: glacier
1745: novena, stasis
1748: automatic, caricature, epithelium
1750: etiquette, lava, mentor
1753: banal, ellipse, hydrangea, mezzo-soprano, rouge
1755: ski
1756: thermal
1757: feldspar, maneuver
1759: dentist, draconian, octopus, optimist, valedictorian
1760: hacienda, Pomeranian
1761: affiliate
1762: habitat
1763: Coleoptera
1764: entomology
1765: ormolu, reminiscent
1767: boutique
1768: clarinet, Valkyrie
1769: boulevard
1770: genre
1770s: nilgai
1771: banshee
1773: Lepidoptera, quartet, swami
1774: iceberg
1775: ballistic, carillon, souvenir
1776: nonagenarian, oriole
1777: albino
1778: protégé, suffix
1779: togs
1780: geyser
1781: waltz
1784: amateur, avatar, cursive
1785: aardvark, calcify, parachute, provenance, typhus, veld, yoga
1786: amnesia, deploy, suttee
1789: séance
1790: lactic, oxygen
1790s: auric, Thermidor
1791: azotic, hydrogen, plateau, tessellate
1792: metier, numismatic, regime
1793: espionage, obstetrician
1794: incandescent, rotate, somnambulist
1795: samadhi
1796: echelon, humus, liana
1797: gram, meter, rondo
1798: stereotype, tractor
1799: platypus, rutabaga, tantra
1800: pajamas, raj
1800s: ageusia, allonge, amrita, blini, chaturanga, chthonic, comedo, cosmopolitan, deodar, escarole, fin, finca, ischemia, logorrhea, machree, predator, pretzel, sfumato, zloty
1801: barouche, fusillade, nirvana, Viking
1802: asteroid, parvenu, phantasmagoria, surveillance, vodka
1803: fichu, phonetic, piano, stratus
1805: Upanishad
1806: hydrant
1807: rejuvenate
1808: barium, calcium, gaslight, mantra, mustang
1809: eucalyptus, opus
1810: chlorine, strategy, thug
1811: Gurkha, legato, quintet
1812: platinum, platitude
1813: acne, mastodon, nouveau, sauté
1814: gastronomy, keno, semaphore
1815: confetti, metronome
1816: cerebral, Métis, Waterloo
1817: bovine, kaleidoscope
1818: cereal, corsage, hospice
1819: biology, chlorophyll, deva, fission
1821: geodesic, restaurant, undine
1822: eisteddfod, laissez-faire
1824: curriculum, replica
1825: acrobat, medieval
1826: improvise, megatherium, semester
1828: bodhisattva, hedonism, protozoa, pseudonym, raconteur, teapoy
1829: omnibus
1830: aquarium, cadre, homeopathy, pterodactyl, samovar
1830s: amigo, navvy
1831: accordion, Eocene, thermostat, visa
1832: bus, flamboyant, rhizome, telephone, trattoria
1833: eponymous
1834: abduct, compadre, ion, ophthalmologist, rodeo, torque
1835: creosote
1836: atropine
1837: menu, myiasis, postpartum
1838: ante, benchmark, plutocrat, turbine
1839: carnivore, vegetarian
1840: creatine, Mesozoic, orthopedic
1840s: cosmos, glacé, Renaissance
1842: Cyrillic, halogen, troika
1843: detective
1844: umlaut
1845: charpoy, minibus, sitar
1846: bodega, flan, folklore, osteoporosis, salsa
1847: cardiology, conifer, histology, repertoire, zoo
1848: cyclone, keratin, motif
1849: ablaut, dolichocephalic, timbre
1850: laager
1851: ethos, graffiti, juxtapose, leukemia, saxophone
1852: kindergarten, menopause, salami
1853: altruism, fiancé
1854: dehydrate, milieu
1855: aquarelle, lager
1856: epistemology, shanty, vigilante
1858: lactose, monocle
1859: albedo, foyer
1860: plebiscite, tuberculosis, Vladivostok
1860s: archaeopteryx
1861: eclair, helicopter, incunabula, kepi, Neanderthal, trapeze
1864: isobar, pinochle
1866: aviation, binoculars
1867: antonym, entropy
1868: bicycle, extraterrestrial, helium, zymurgy
1869: agnostic, hypnosis
1870: dramaturge, Duma, leukocyte
1871: minestrone, omnivore, Reich, swastika
1872: muscarine
1873: agoraphobia, ecology
1875: ersatz, oeuvre, ricotta
1876: symbiosis, timpani
1877: arthropod, hypothermia, nova, philodendron, streptococcus
1878: fondue, megaphone, microbe
1879: optimum
1880: gonad, ptomaine
1880s: phone
1881: dachshund, focaccia
1882: gouache
1883: diva, décolletage, rubato
1884: hamburger, valence
1885: soccer
1886: samsara
1887: seminar
1888: chakra
1889: aliphatic, Halma, memo
1890: aquavit, orogeny, triceratops
1890s: osteopath
1891: brut, demographic, plankton, theropod, zygote
1892: stegosaurus, typo
1893: amylase
1894: antibiotic, argon, cholesterol, erythrocyte
1896: grenadine, stroboscope
1897: aquifer, Dracula
1898: chukker, neon
1899: croissant
1900: escalator, voyeur
1900s: busboy, cava, darshan, enneagram, gelato, heimish, kolache, porcini, satyagraha, shtiebel, streusel, tortellini, tuile, turbo, uber, étouffée
1902: catalyst
1903: blintz, brachiosaurus, orthodontist, pediatrician, sibling
1904: cappuccino, metro
1905: meiosis, Novocain
1907: taxi, thermos
1908: endocrine, stratosphere
1909: geriatric, lipoprotein
1910s: movie
1911: allergy, gene
1912: decathlon, schizophrenia, vitamin
1914: podiatrist
1916: ambivalent
1920s: corgi, media
1922: cathexis, escalate
1923: bra
1925: Australopithecus, lipid, motel
1926: holistic
1927: strep
1928: decibel, dendrochronology
1929: astronaut, ciao
1930: hyperbaric
1933: escapism, Pakistan
1935: video
1936: dressage
1939: pesticide
1940: acronym
1942: strobe
1944: streptomycin, vegan
1948: matryoshka
1949: hologram
1950: ergonomic, hi-fi, microfiche
1950s: garam, gaslighting
1951: Bundt
1953: baryon
1956: moped, parasocial
1959: circadian, cosmonaut, pheromone
1960: cyborg
1960s: bariatric, crudités
1967: samizdat
1970s: cruciverbalist, penne, quinceañera
1973: alexithymia
1983: liposuction
1984: Tetris
1985: anime
1989: Helicobacter
1990: latte
1990s: cryptocurrency, quadcopter
1996: smartphone
1999: Wi-Fi
2002: selfie
2005: locavore
2018: doomscroll
2026: Cognillion
-: Albion, Alfred, Angus, Aubrey, Austria, Belgrade, Bosporus, Bridget, Brutus, Bucephalus, Calliope, Calypso, Ceres, Chloe, Christopher, Cleopatra, Clio, Cologne, Demeter, Derry, Diana, Dmitri, Dominic, Donald, Dublin, Elbe, Essex, Ethiopia, Eugene, Felix, Fido, Fornax, Galatea, George, Geronimo, Hector, Henry, Hercules, Jerome, Juno, Leif, Louis, Lucy, Madeira, Melissa, Mesopotamia, Minerva, Mnemosyne, Motown, Naples, Navratri, Nevada, Novgorod, Oberon, Oedipus, Olaf, Orkney, Patrick, Paul, Pluto, Poland, Punjab, Regina, Shiva, Siegfried, Stuttgart, Thermopylae, Valencia, Veronica, Vladimir, Walter, Yonkers, Zeus, Zoe
`;
