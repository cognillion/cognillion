# Cognillion, the new game: what was built, and what is still in doubt

Read this **after** you have played one whole day in each language, once well and once badly. It explains the design, so it spoils the first impression.

Last updated on January 2, 2027. It replaces the version of January 1. The folder is still called `strangers-modes`, after an earlier idea.

**New since you last saw it**

- The game asks for **one thing at a time**. The second word comes up only with the last question.
- Every root has **a shape of its own**: an onion, a mandrake, a garlic, a root that ends in smoke, and two more.
- It's **a whole day** now: a title, two pairs of words, an evening, and "Dig deeper" as an extra after the second pair.
- At the end **four relatives come by themselves**. The whole family, down to the oldest form, opens only for somebody who asks.
- The pointer no longer gives light during the round. What moves, moves by itself, and rarely.

## Run it

Open `drafts/strangers-modes/index.html` in a browser. No server is needed. The fonts come from `drafts/strangers/fonts`.

| Address | What it does |
| --- | --- |
| `?lang=he` | starts in Hebrew |
| `?mode=easy`, `normal`, `advanced` | picks a mode (also in the gear) |
| `?word=1`, `?word=2` | straight to a pair, without the title, and nothing is saved |
| `?word=2&at=won` | straight to its end; `?at=day` to the end of a day |
| `?later` | the same pair, a month later |
| `?light`, `?dark` | picks the colors |
| `?flat` | without the light, as on a device that can't do it |
| `?root=onion` (`mandrake`, `garlic`, `smoke`, `ginger`, `tulip`) | another shape for the shared root |
| `?guest=mole` (`ants`, `moth`, `worm`, `glow`) | who passes by when it's quiet for about ten seconds |
| `?level=0` to `3`, `?speed=3` | the light at one quality, and everything three times as fast, for tests only |

| File | What's in it |
| --- | --- |
| `words.js` | all short texts and the four pairs. Its first lines explain how a pair is written. |
| `book.js`, `trees.js` | the longer texts with their paths and places, and the whole families |
| `round.js`, `day.js`, `title.js` | the round, what's around the rounds, and the title |
| `app.js`, `lands.js` | the drawing, the places and the pictures at the end |
| `roots.js`, `plate.js` | the shapes of the roots, and what's written on them |
| `weeds.js` | the little plants of wrong answers |
| `deeper.js`, `dig.js` | the older root, and the soil over it |
| `tree.js`, `map.js`, `atlas.js` | the whole family, and the map behind "Read more" |
| `light.js`, `letters.js`, `threads.js`, `life.js`, `air.js` | light, changing letters, threads in the soil, creatures and packets of light, weather |
| `sound.js`, `samples.js` | the sounds; `SOUNDS.md` says where they come from (all CC0) |

In `pictures/`: three rounds step by step, the pull frame by frame, the six roots, the title, the way down, and what there is on a computer and on a phone.

## What the user wants

- The joy of learning that two words with nothing in common are one family. Everything else serves that moment.
- Simple and calm, with a feeling of progress, and buttons that are fun to press. One mystery at a time.
- The full tree is for somebody who insists. But it has to be there, down to the oldest root.
- Nothing is ever held back until tomorrow. A next-day bonus may only be a gift.
- Effects are rare, happen by themselves, and have a reason. They have to run on older phones. They're made lighter when needed, **never shorter**.
- Nothing nearly touches anything else, and text is large.
- **The example words stay as they are** until everything else is settled. Please don't suggest other pairs for now.
- It shouldn't look as if an AI had made it.

## The round

1. **The root.** One word stands there with its root, and on the root there's a question mark. *In a Roman house, what was the focus?*
2. **What it turned into.** A second shoot comes up beside the first, with an older or foreign word on it and "…?" below. *In France, focus became feu. What is it?*
3. **The hidden word.** That shoot opens its sign, and the question mark is on the sign. Here the riddle stands on one side, and the clue with its yellow tab directly above the answers. In Easy the sign shows the word, and one question is left.

Then comes the pull. The word that was found turns from its oldest form into today's, letter by letter. The root says its whole line (*Latin focus "hearth", perhaps from Proto-Indo-European \*dʰegʷʰ- "to burn"*), and the relatives sprout. Pressing one shows the line that it came down. Then there are three buttons: the next words, the whole family, and one extra ("Dig deeper", or "Ask a friend").

**Why the order changed.** The user noticed that the old first screen had two mysteries at once: an unknown root and an unknown word that shared it. "Dig deeper", "A month later" and "Ask a friend" follow the same rule now.

**The roots.** The shape says something about its words: an onion for the hearth, a mandrake for *grammar* (whose cousin *glamour* was a magic spell), cloves like little jars for the eye powder, a tail of smoke for the jinn, a ginger with claws for the crab, and a tulip bulb that covers itself for the garden. The mandrake sleeps in the ground, cries out a little when it's pulled, as in the legend, and falls asleep again in the evening. Limbs hang from the body like those of a paper puppet.

**The whole family.** The root goes back into the ground and everything that ever grew from it grows again, with all the words in between: deeper is older, dark tags are old forms, yellow ones are words of today. One thread of light leads from each word to the root, so a branch is as thick as the number of its words. In Advanced, words that nobody has seen yet are blank there, and a press asks for them. The older root's words and the gift of the next month stay out until they have been earned.

**Wrong answers** are still little plants with roots of their own. **Flowers** mark what was right at once. In the evening one quiet line explains them.

## What became of your notes

| Your note | What was done |
| --- | --- |
| Two questions stood on the first screen | One at a time, through the whole game |
| Early *curfew* and real relatives were "not that one" | "Keep that guess for the last question." A relative is called one, and a near answer gets a hint of its own. None of these counts as a mistake. |
| The feeler seemed to connect a wrong word to the root | It stops short, with dark soil in between |
| One storm is funny, six are expensive | The whole storm comes only at the first miss. Weather stays behind the signs. |
| The pointer's light competes with the text | Gone from the round. It's a lantern in "Dig deeper" only. |
| The right answers were often in the middle | Their places vary, and stay the same when somebody tries again |
| Line up *cuevre-feu* and *cur-few* | On the sign one turns into the other, and the fire stays lit |
| One expandable tree, out of the winning picture | Built, as the last layer |
| A flower at the join for everybody; the sidebar should tell apart what was found | Built |
| Signs need focus, buttons mustn't answer while hidden | Built. A whole round can be played with Tab and Enter. |
| The tree can give away the return gift | It doesn't list it before |
| Hedge *focus* 1604, the crab and the jinn in the long texts too | Done there and in the tree |
| Your digging gesture | Taken over: the older root lies under loose soil that can be scraped away, or dug with a button |

**Not taken over, and why**

- **A shorter pull.** The user's rule is that effects get lighter, never shorter.
- **Other names for the modes.** The user chose them, and a line under each one says what it means.
- **No scraps when a button is pressed, and no bad weather.** The user asked for both.
- **"I know another word".** Not built. I like it, but it needs a list of all relatives that is long enough not to reject a right one.

## The drawing

Everything is drawn by the program in the browser. There are no picture files.

- **Light.** The root is a lamp, and every sheet of paper casts a soft shadow. The method is *holographic radiance cascades* ([arXiv 2505.02041](https://arxiv.org/abs/2505.02041)), written for WebGL2. **A correction:** I wrote that I had found no other version for browsers. There is one, in [TypeGPU](https://docs.swmansion.com/TypeGPU/ecosystem/typegpu-radiance-cascades/). It needs WebGPU, which older phones don't have.
- **Letters.** On the title they begin as the signs of 3,000 years ago and turn into today's. When the language changes, the letters that both alphabets share cross over. The same method turns *cuevrefeu* into *curfew*.
- **Dots.** What was never written down, like \*dʰegʷʰ-, is made of dots (ordered dithering), and everything that somebody did write is solid.
- **Soil.** Over the older root lies loose soil, grain by grain. It falls and slides, and light breaks through.
- **Threads.** On the title and in the evening fine roots look for free soil ([space colonization](https://www.algorithmicbotany.org/papers/colonization.egwnp2007.html)). Where two plants meet, light runs from one to the other.
- **Passers-by.** When nobody does anything for about ten seconds, one creature comes by: a mole, a moth, a worm that bends around the stones, a glow-worm, or ants with the letters of a root that's already known. They hurry away when somebody presses something.
- **Parallax.** With every right answer the view moves a little around the plant.
- **The map.** "Read more" opens a hole in the picture. Below it lies a map of cut paper, and the root grows from land to land.

**What it costs.** With the processor slowed six times and a phone's screen, the pull still shows 55 to 57 pictures a second, with 7 to 8 ms of the page's own work for each. The graphics card needs 0.7 to 2.4 ms on this computer. An old phone's graphics chip is much slower, and I couldn't measure one. The light watches itself: when pictures come late it gets coarser in three steps, then it turns itself off and the flat drawing takes over, in the middle of a round if need be. Nothing is painted while nothing moves, and half as often while only a creature does.

## Where I have doubts

1. **Is the first question too bare now?** One word, one root, one question mark, three answers. Does a new player know what they're playing for? The title says it in two lines.
2. **Does the last question feel like the high point**, now that the second word appears so late?
3. **Do the shapes help or distract?** The mandrake has a face. Is it charming, or does it take attention from the words on its belly?
4. **Is the line on the root understood?** Especially the star and the small raised letters in \*dʰegʷʰ-, and the dots.
5. **Three buttons at the end.** Is it clear which one goes on, and does anybody open the whole family?
6. **Advanced** types three answers and then finds blank words in the tree. Is that one game or two?
7. **Hebrew's second question** still asks for a meaning, where English asks for a thing.
8. **Is the older root a reward, or one thing too many** right before the evening?
9. **The weather**: does it still punish?

## What was checked

The scripts are in `Cognillion toolkit/browser`, next to the project folder. Each one says in its first line how it's used. They need Edge.

- **Whole days** in two languages, three modes, light and dark, lit and flat, and without movement, from 320×568 to 1824×861, with tablets in between.
- **Room between things** in every state (`gaps.mjs`): about 20 pixels or more on a computer and 8 on a phone. In the family tree of a computer it's 10 or more, and on the smallest phones a few places are 1 to 4 pixels short.
- **Random presses** on three to six pages at once, with changes of language, mode and window in the middle (`chaos.mjs`). The last runs found nothing that broke.
- **The keyboard alone** for a whole round and the family, in the lit and the flat version.
- **A browser that pretends to be older** (`old-phone.mjs`): without some newer functions, and with the light in half precision. It finds no mistakes. Comparing the code with what Safari 15.4 can read turned up one expression that iPhones before iOS 16.4 can't. That's fixed here. **The published game has the same problem** in `public/js/`: `game.js`, `en/rules.js`, `en/say.js` and `he/rules.js`. On those phones it can't start.
- **The light** without a graphics card, with a slow one, and with one that's taken away (`light-robust.mjs`).
- **Contrast** (`light-contrast.mjs`): a few colored words on lit soil reach only 2.9 to 4.4 to 1 at their worst spots.

**Not checked:** a real phone, Safari and Firefox, a phone's keyboard over the page, the sounds by ear, and anybody who doesn't know the answers.

## Before this can replace the real game

- About 70 pairs in this form, and more for Hebrew. There are four. Each needs three questions with their wrong answers, a path for the map, a place and a picture, and a root.
- The server's part: the day's words, results, past days. Nothing of that is connected.
- `samples.js` holds 1.6 MB of sounds. They should load after the first screen.
- Old words for new players, as proposed before: two new pairs a day and one that returns after a month. "A month later" in the evening shows what that looks like. It isn't decided.

## Facts and sources

Most short texts come from the cards in `public/js/en/words.js` and `public/js/he/words.js`. For the longer ones:

- *Focus*: Latin hearth, Kepler's 1604 book, English in the 1600s ([Etymonline](https://www.etymonline.com/es/word/focus)); the hearth, the household gods and the garlands ([Smith's Dictionary](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/SMIGRA*/Focus.html)). That Kepler chose the word because of the burning is likely, not certain, and the text says "probably". The selfie of 2002: [PetaPixel](https://petapixel.com/2018/01/17/who-invented-the-selfie/).
- *Curfew*: [Merriam-Webster](https://www.merriam-webster.com/words-at-play/a-short-history-of-curfew); no early evidence for William the Conqueror ([Britannica 1911](https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Curfew)). One scholar doubts the "fire" but calls the usual account more plausible ([OUPblog](https://blog.oup.com/2024/02/a-four-forked-etymology-curfew/)). The bell in [Wallingford](https://wallingfordtowncouncil.gov.uk/?p=13680).
- *Feu* from *focus*, in place of *ignis*: [Larousse](https://www.larousse.fr/dictionnaires/francais/feu), [IE-CoR](https://iecor.clld.org/cognatesets/877). *Chimney*: [Merriam-Webster](https://www.merriam-webster.com/dictionary/chimney). *Kettle*: [Etymonline](https://www.etymonline.com/de/word/kettle) calls the Latin origin only probable, and so does the text.
- *Foyer*: the warm room ([Dictionary.com](https://www.dictionary.com/browse/foyer)). Dictionaries differ on the year in English (1833 or 1859), so the text says "1800s".
- *Focaccia* and its cousins: [Wikipedia](https://en.wikipedia.org/wiki/Focaccia). *Fuel*, the right to firewood: [Wiktionary](https://en.wiktionary.org/wiki/fuel). *Focus* in place of *ignis*: [Wikipedia](https://en.wikipedia.org/wiki/Lexical_changes_from_Classical_Latin_to_Proto-Romance). Tierra del Fuego: [Wikipedia](https://www.wikiwand.com/en/Tierra_del_Fuego); "land of smoke" is poorly sourced, and the text says "some say".
- אלכוהול: Paracelsus and *alcohol vini* ([Dictionary of Astronomy](https://dictionary.obspm.fr/terms/alcohol/)). מכחול: Mishnah Kelim 13:2, where the small spoon for the ear comes from a commentary ([Mishnah.org](https://www.mishnah.org/?p=2794)). כוחל: Mishnah Shabbat 8:3 ([Wikisource](https://he.wikisource.org/wiki/%D7%9E%D7%A9%D7%A0%D7%94_%D7%A9%D7%91%D7%AA_%D7%97)). כחול from the powder is doubted by some ([Balashon](https://www.balashon.com/2006/08/kachol.html?m=1)), and the text says so. וורקוהוליק in 1947 and 1968: [Barry Popik](https://barrypopik.com/blog/workaholic).
- *Focus* before Latin: disputed ([IE-CoR](https://iecor.clld.org/cognatesets/877)), and \*dʰegʷʰ-, "to burn", is one proposal ([kaikki](https://kaikki.org/dictionary/Latin/meaning/f/fo/focus.html)). The root says "perhaps". Kepler's use of 1604 is mathematical ([Springer](https://link.springer.com/article/10.1007/s00407-016-0175-2)).
- *Crab*, *carve* and *graphein* from \*gerbʰ-, "to scratch" ([Wiktionary](https://en.wiktionary.org/wiki/Reconstruction:Proto-Indo-European/gerb%CA%B0-), [crab](https://en.wiktionary.org/wiki/crab)): a reconstruction, and the texts say "probably".
- *Graphium*: Caesar and his pen ([Suetonius, Julius 82](https://lexundria.com/suet_jul/82/r)). *Graffiti* in English since 1851 ([Etymonline](https://www.etymonline.com/word/graffito)). The wall that hasn't collapsed: CIL IV 1904 ([Mau 1899](https://digi.ub.uni-heidelberg.de/diglit/mau1899/0564)). More than 11,000 inscriptions ([Smithsonian](https://www.smithsonianmag.com/history/pompeiis-graffiti-captures-every-joke-boast-and-argument-of-an-ancient-roman-city-frozen-in-time-180987831/)).
- *Grammar* and letters ([Education in ancient Greece](https://en.wikipedia.org/wiki/Education_in_ancient_Greece)), *stæfcræft* ([Wiktionary](https://www.wiktionary.com/wiki/st%C3%A6fcr%C3%A6ft)), *photograph* 1839 ([Etymonline](https://www.etymonline.com/index.php?term=photograph)), *glamour* in Burns ([RBWF](https://www.rbwf.org.uk/poems/on-the-late-captain-groses-peregrinations-thro-scotland)).
- *Berlin* ([Wikipedia](https://en.wikipedia.org/wiki/History_of_Berlin)) and *York* ([Etymonline](https://www.etymonline.com/word/York)): both "probably". *Mosaic* ([Wiktionary](https://en.wiktionary.org/wiki/mosaico)), *fresco* ([Merriam-Webster](https://www.merriam-webster.com/dictionary/Frescoes)), *manner* ([Etymonline](https://www.etymonline.com/de/word/manner)).
- *Bougatsa*: dictionaries disagree ([English](https://en.wiktionary.org/wiki/%CE%BC%CF%80%CE%BF%CF%85%CE%B3%CE%AC%CF%84%CF%83%CE%B1) and [Greek](https://el.wiktionary.org/wiki/%CE%BC%CF%80%CE%BF%CF%85%CE%B3%CE%AC%CF%84%CF%83%CE%B1) Wiktionary), so here it's "perhaps". `public/js/en/words.js` still says "by way of Turkish" as a fact.
- כחל and Akkadian *guḫlum* ([Wiktionary](https://en.wiktionary.org/wiki/%D9%83%D8%AD%D9%84)): "perhaps" on the root. *Alcohol vini* and Paracelsus ([Wikipedia](https://wikipedia.com/wiki/Alkanol)).
- מג׳נון, ג׳ין, עובר from Arabic *j-n-n*, "to hide" ([dictionaries](https://arabiclexicon.hawramani.com/%d8%ac%d9%86%d9%86/), [majnūn](https://en.wiktionary.org/wiki/%D9%85%D8%AC%D9%86%D9%88%D9%86)). For the jinn that's the traditional account, and the text says so. גן, הגנה and the Semitic root ([Wiktionary](https://en.wiktionary.org/wiki/%D7%92%D6%BE%D7%A0%D6%BE%D7%9F)); הגנה was coined by Rashi, according to Klein ([Sefaria](https://www.sefaria.org/api/words/%D7%94%D7%92%D7%A0%D7%94)). דיבוק, גולם, אורח ([Wiktionary](https://en.wiktionary.org/wiki/%D7%93%D7%99%D7%91%D7%95%D7%A7), [here](https://en.wiktionary.org/wiki/%D7%92%D7%95%D7%9C%D7%9D) and [here](https://en.wiktionary.org/wiki/%D7%90%D7%95%D7%A8%D7%97)). Majnun and Layla ([Wikipedia](https://en.wikipedia.org/wiki/Layla_and_Majnun)).
- The first letters: Wikipedia on the [Phoenician alphabet](https://en.wikipedia.org/wiki/Phoenician_alphabet), [Gimel](https://en.wikipedia.org/wiki/Gimel), [Ayin](https://en.wikipedia.org/wiki/Ayin), [Nun](https://en.wikipedia.org/wiki/Nun_(letter)), [Yodh](https://en.wikipedia.org/wiki/Yodh), [Lamedh](https://en.wikipedia.org/wiki/Lamedh), [Waw](https://en.wikipedia.org/wiki/Waw_(letter)), [Qoph](https://en.wikipedia.org/wiki/Qoph).
- Where the oldest forms stand on the map: Indo-European ([Lazaridis et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11922553/)), Semitic ([Kitchen et al. 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2839953)). Both are "maybe here" on the map.
- The mandrake that shrieks when it's pulled ([Royal College of Physicians of Edinburgh](https://www.rcpe.ac.uk/heritage/heritage-blog/shrieking-mandrake), [Wellcome Collection](https://wellcomecollection.org/stories/mandrake-medicine-and-myths)). It isn't in any text, only in what the root does.
- The coastlines are from [Natural Earth](http://www.naturalearthdata.com/about/terms-of-use/), in the public domain. The cuneiform was cut out of Noto Sans Cuneiform (SIL OFL).
- **From general knowledge, still to be checked:** the Egyptian use of kohl, ג׳ל and ג׳לטו, לחם as "food", שפה as "edge", *feed*, that children wore kohl, *numerus*, לג׳נן and ג׳ננה, the weight of a paperclip, Clapton's *Layla*, what the Quran says of the jinn, the translators of Toledo, Ezekiel in Babylonia, the meanings of *telegram*, *diagram*, *epigram* and *anagram*, and Kepler's years in Prague.
