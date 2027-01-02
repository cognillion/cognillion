# The family branch

## Three ideas

**The family branch.** One branch holds five leaves and a nest with one speckled egg per answer. Each relative hatches a wide-eyed owl, and its nearest sibling leans over to inspect the newcomer.

**The tree’s new spectacles.** A tree peers through a pair of glasses with five leaves swept across its brow. Each find polishes one hazy patch on the lenses until it spots the player and raises an eyebrow.

**A very small orchard.** Each find ripens one outlined pear on a branch with five leaves at its tip. The branch bends under the fruit, and the final pear just touches the rim of the guess box.

**I’d choose the family branch.** Looking for relatives literally brings a family together. A player who has spent four leaves and found four words still has four little faces looking back. Glasses need too much detail at phone size, and fruit is too easy to mistake for another thing to lose.

## Try it

Open `index.html` from disk. The buttons simulate events and the buttons below the panel jump to particular moments. The language switch mirrors the game panel and changes the example to Hebrew. The outer controls stay in English. The page uses the existing local game fonts when available, with system fallbacks.

- Press **Right answer** twice. An egg hatches, its shell sits briefly on the owlet’s head, and the first bird peeks at the second. The birds stay.
- Press **Wrong answer**. The outermost leaf flutters down and turns gold. Press **Clue** and clippers snip the next leaf before it falls. Both leave a small bare knot, never a ghost leaf.
- Press **Gem**. One owl hatches with a gold diamond and one leaf unfolds, up to the five-leaf limit. At five leaves only the bird changes.
- Jump to **Last leaf**. Four owls, one egg and one gold leaf are visible together. The leaf has short rays and the input has a gold edge.
- Spend that leaf. The bare branch offers a three-pronged fork over three choices. A correct choice hatches an owl and returns one leaf. This chance comes once. Try spending all five leaves at the start to see it without almost finishing the round.
- At the end the family settles down with closed eyes. Whatever hatched stays in the nest. There is no idle motion, alarm, sad face or penalty animation for ending the round.

## Notes for integration

The strip is wordless. The word list, form, status line and test controls are outside it. The prototype simulates the result of a guess and uses a short sample list. Keep the real judge, clues, scores, input and last-chance choices in the game.

Use the number of accepted guesses for owls, the round’s actual capacity for eggs plus owls, and the remaining leaf count for foliage. These are independent. A gem can arrive when the branch is full. Only animate regrowth when the leaf count increases. A gap, duplicate or spelling correction alone changes neither count.

Keep the artwork in the same row as Clue. The drawing is at most 276 × 90 CSS pixels on a computer or 276 × 45 on a 412 px phone. It shrinks horizontally with its aspect ratio intact where necessary. The drawing takes no pointer events. The entire strip mirrors in Hebrew, so the leaf nearest Guess always goes first. A screen reader gets both counts in the panel’s language.

Use one falling leaf per event. This demo keeps the flight within the strip. In the game, hand the leaf position to the existing flight code and let the clue appear at its normal destination. Keep the flight clear of the answer field and text. The drawing should never block typing. With reduced motion, show the new counts, the gem, the final leaf or the settled family immediately. Keep the existing clue and last-chance announcements.

**What to check with players.** Show the last-leaf picture without an explanation on a phone. Ask how many relatives they found, how many are still missing and how many misses they have left. Then try one find and one trade. If they count the eggs as extra lives, simplify the eggs to empty spaces in the nest before adding any labels.

## Pictures and artwork

Open **All 16 pictures** at the bottom of the page. Each row opens its transparent SVG at the original size. The same drawing routine in `branch.js` makes the live object and the exports. `phone-sequence.png` is an extra double-resolution contact sheet for the light phone view.

| Stage | Owls | Eggs | Leaves | Computer | Phone |
| --- | ---: | ---: | ---: | --- | --- |
| Start | 0 | 5 | 5 | [Light](computer-light-start.svg) · [Dark](computer-dark-start.svg) | [Light](phone-light-start.svg) · [Dark](phone-dark-start.svg) |
| Halfway | 3 | 2 | 3 | [Light](computer-light-halfway.svg) · [Dark](computer-dark-halfway.svg) | [Light](phone-light-halfway.svg) · [Dark](phone-dark-halfway.svg) |
| Last leaf | 4 | 1 | 1 | [Light](computer-light-last-leaf.svg) · [Dark](computer-dark-last-leaf.svg) | [Light](phone-light-last-leaf.svg) · [Dark](phone-dark-last-leaf.svg) |
| Finished with a gem | 5 | 0 | 2 | [Light](computer-light-finished.svg) · [Dark](computer-dark-finished.svg) | [Light](phone-light-finished.svg) · [Dark](phone-dark-finished.svg) |

**Art direction.** One gently rising bough. A shallow woven nest at one end, speckled eggs and squat little owls with heart-shaped cream faces. Five separate two-tone leaves at the other end. Olive, deep teal, straw and cream by day, sage and muted blue by night. Save gold for the last leaf, the light and the gem.

All shapes were drawn directly in SVG so that the eggs, eyes, blades and stems have precise positions at 45 px. No image generator was used, so there are no image-generation prompts or external art assets.
