# Two strangers

## At the last question, before reading on

I already knew both answers from the first review. I can judge the staging and what still surprised me. I can't stand in for a new player.

**English, light, desktop.** I picked *wizard*, tried *icon*, then *idea*. The round felt solved when “form” appeared on the blue root. I deliberately tried *look at* before *shape*. **The surprise was *spy*.** I'd tell someone that one. I expected the glove to grab the blue word or my answer. It came in for red. The sudden kaleidoscope and the two highlighted pieces were worth waiting for. Ending on “somebody is looking” gave the trap the last word.

**Hebrew, dark, 390 × 844 browser viewport.** I chose הארץ, קליניקה, ספות. “Three” gave me a fresh little puzzle. With מיטה hanging off the word, I ruled out doors and what I read as wardrobes straight away. The best moment came after I'd answered, when the sentence changed who was leaning, from the diners to the earth. Seeing קלי light up twice did more for me than the stripes. For a moment the green stem looked like it had cut the fingers off the palm.

## Keep this round

**The meeting gave me satisfaction. The surprise happened elsewhere.** Watching the gap close told me exactly how far I'd got. I never missed the old counters. Going back to five picks would bury the best question.

**The one change before testing** is to let a perfect player discover *spy* too. Keep the root and “form” for this test. When the glove lifts, briefly pick out *scope*, then settle on *eido*.

> The looking part, *scope*, is a cousin of *spy*. The link to *history* is **shape**. Greek *eidos* was the form you saw. A *histōr* knew because they’d seen.

If the player already got the *spy* line on a slip, start at “The link”. Ask first-time players what they nearly picked and what they'd retell. If all they did was match *form* to *shape*, next try leaving *form* in the *idea* sentence alone.

## What I'd keep and cut

- **Look.** Yes, it has its own silhouette. The two crooked signs moving together are the identity. A different striped sky each time would look like a template. Make the stripes tip together as the diners recline. Reuse motions like folding, turning and joining. Spend custom art on pairs where it explains the answer.
- **Type.** I checked my notes against `words.js`. I read ארוחות (meals) as ארונות (wardrobes). Keep the poster face on signs. Try the body face on choices. Also fix “the root below” on desktop. It's above the question.
- **Glove.** Once at the final question feels right. I withdraw my suggestion to talk through the pull. Silence leaves room to guess. In code it actually pulls again on every retry. Keep the full motion, but let the hand wait open nearby after a slip. In [my sketch](../strangers-codex/index.html) the palm goes behind both stems, the fingers curl across them in sequence and the thumb closes over the fingers. Same timing. The menu in the top corner switches pairs.
- **Tree.** The two stems are the first two branches. “The whole family” should grow directly out of this picture. Tap *idea* to see its own route alongside *kaleidoscope*. Tap a joint for the older spelling, quote and date. Keep the list as an index. Offer the tree again after “Show the answer”. Right now that route ends at replay or switching languages. In friend mode cover the highlights too. I could still see **eido**.
- **Day and rank.** Three pairs, three questions each. Two clues and one payoff. Count first tries out of nine, let ties stand, show rank only on request. One point per question, no speed or rarity multiplier. Every replay opens all the wrong-answer stories for free. Any next-day cousin is an unscored extra.

## Can this stretch to 200 pairs?

Write the last question first. *Pen* practically wrote itself once I spotted the bad cut. *Focus* needed the embers clue to make *douse* a fair temptation. **מגבר was hardest.** Both pottery and bone can break. I added “sometimes it hurts” to make the second answer useful. If that gives too much away, this pair may work better as a bonus story. Count pairs with a fair wrong theory, a clue that changes your mind and a line worth repeating. A shared root alone predicts none of those.

I used the project's *feather*, *focus* and מגבר trees. These are drafts, without independent source checks. Before publication check the Spanish occupation, *spy*, *icon* and קליקה, and the boundary of *hist-* before teaching it as an exact split. I used a local browser preview, no physical phone or listening test.

## Three playable drafts

[Play all three](../strangers-codex/index.html) · [Pair data](../strangers-codex/pairs.js) · [Glove and pictures](../strangers-codex/study.js)

The sketch loads the neighbouring mock-up's unchanged scripts, fonts and styles. The entries inherit its controls and palettes. I played all three and checked the grip at 360 × 640 and desktop width.

<details>
<summary>Full entries in the mock-up's words.js format</summary>

```js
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
```

</details>
