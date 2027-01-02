# Looking at the new game

These scripts open `drafts/strangers-modes/` in Chrome or Edge, play it and take pictures. Run them from the project folder, after `npm ci`. The
first line of each says how it's used. `CHROME_PATH` says where the browser is if it isn't found.

**Pictures**

| | |
| --- | --- |
| `steps.mjs` | The handiest. A few words play the game: `node tools/browser/steps.mjs out 'a\|390x664@2\|word=1&speed=3\|calm; shot; right; calm; shot found'` |
| `states.mjs` | Every state of a part, or one of them: `node tools/browser/states.mjs out 1-he-390x664 2-en-1451x700-dark:met` |
| `sheet.mjs` | Several pictures on one sheet: `node tools/browser/sheet.mjs all.jpg 4 out/*.png` |
| `pic-crop.mjs` | Cut-outs, enlarged |
| `map-look.mjs` | The map behind "Read more", for every word |

**Checks**

| | |
| --- | --- |
| `gaps.mjs` | How much room there is between things, in every state. After every change of the layout |
| `chaos.mjs` | Presses at random on several pages at once. After every change of what happens when |
| `old-phone.mjs` | A browser that pretends to be older |
| `engines.mjs` | The engine of iOS 15, today's Safari and Firefox. They have to be downloaded first: see its first lines |
| `touch-play.mjs` | Fingers on a phone: digging, scratching, letters |
| `life-check.mjs` | The creatures, and whether they leave when something happens |
| `light-contrast.mjs` | How well every text stands out from lit paper |
| `light-robust.mjs` | Does the light go out when there's no graphics card, a slow one, or one that's taken away? |
| `light-cost.mjs`, `prof.mjs` | What a picture costs, and which functions take the time. Run these alone |
| `hear-modes.mjs` | The sounds as pictures |

`ask.mjs` runs a piece of code in the page and prints what it returns. `cut-sounds.mjs` makes `samples.js` out of the recordings that `SOUNDS.md` lists.
`tour.mjs` has the way through all states that the others walk, and `lib.mjs` finds the browser.

**Sizes worth trying.** Phones: 390x664, 375x553, 360x640, 412x785, 320x568. Computers: 1451x700, 1824x861, 1366x657, 1280x720. Tablets: 820x1180, 1024x768.
