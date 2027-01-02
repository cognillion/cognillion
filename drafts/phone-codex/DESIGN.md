# Cognillion on a phone

**Keep the box still. Give the space above it to the thing the player just earned.** In the fourth picture the game has a useful answer to *pheromone* and a delightful clue. The player can see half a line of one and none of the other. That is the moment the layout breaks the game. At the same height the proposed layout has 182 px for reading. The two-line response and two short clues fit while the player can still type.

[Open the clickable study](index.html) in a browser. It starts at the worst height. The controls outside the phone are for comparing designs. They are separate from the proposed game screen.

## What the five pictures show

I used the attached order. The pictures are 738 image pixels wide for 412 CSS pixels. I multiplied distances by 412/738, about 0.56. The web page begins about 175 image pixels down. Its lower edge is about 1414, 970 or 855 depending on the browser and keyboard. All estimates below are in **CSS pixels** and exclude the browser controls. Allow a few pixels for line height and rounded corners.

| Picture | Approximate vertical space | What a player experiences |
| --- | --- | --- |
| 1 · Title, 690 high | About 250 through the end of the tree, including a 55 high top strip. Another 85–90 for the large title and its margins, 90 for the introduction, 40 for language, 90 for the two rows of actions, 40 for the rule at the foot. The rest is spacing. | Everything important fits. The same name appears twice in about 100 px. The top strip is mostly empty aside from two settings. Small age dates at the left are about 10–12 px. “Past days” occupies a row on its own. Keep the living title tree. Let its final plate be the name, put the settings over that space and pair the two secondary links. |
| 2 · *corner*, 443 high | Header 44, tree 156, panel 243. Inside the panel the second *corner* takes about 35, Clue and the radish 44, the input 54, and Give up with the gap above it 52. About 58 remain. | The opening instruction just fits in two lines. There is no useful reserve for a clue or a find. The 100 × 48 Give up button sits about 4 px below Guess, leaving roughly 285 px of its row unused. The little radish leaves overlap. The English prompt has a Hebrew keyboard. That mismatch is visible, but the picture does not show a failed guess. |
| 3 · *corn*, look back, 690 high | Header 56, tree about 330, panel about 304. The footer takes about 70 including a 48 high full-width button. The top of the card, date, link, word and gloss use about 120 before the paragraph. | The paragraph fits. The rule at its foot and scroll thumb imply there is more. The path and rarity list below are out of view. The age labels, dates and several glosses are only about 10–13 px. Across five branches, *hornet* and *cheer* compete with their own glosses and nearby dates. The date for *corn* appears twice. Next word is the largest target on a screen for exploring. |
| 4 · *fairy*, miss plus autofill, 380 high | Header 44, tree about 131, repeated word 35, Clue and plant 43, input 54, Give up row 52. That spends about 359 before the miss. Chrome’s accessory strip above the keyboard costs a further 63 relative to picture 2, already allowed for in 380. | **Only about 21 px remain**, including the gap above the reply. The first line is visibly sliced through, the other root and its meaning are hidden, and the earned clue is invisible. The old forms have shrunk to about 11–13 px and have lost their translations. The danger button is fully visible. The thing the user paid for is not. |
| 5 · Same miss, keyboard closed, 690 high | Header 56, tree 267, panel 367. The repeated heading and plant row together use 97, the input 58, Give up 54, reply about 53 and one clue block about 79. About 25 remain at the bottom. | Closing the keyboard reveals the two-line explanation, “to carry”, and the voice-in-your-pocket clue. Nothing in that reply is missing here. At this height a second clue or the first definition will soon require scrolling. The label over one clue costs roughly 25 and repeats what the leaf indicates. Even here the five leaves are hard to count. |

A large target can be good even when the row wastes space. The fix is to **share rows and remove repetition**, keeping a large area to tap.

## Why the short layout fails

The page already asks Chrome to resize for the keyboard in `public/index.html`. In `public/js/main.js`, `fit()` applies `low` at 560 px or less, and the visual viewport resize handler updates the height. Both 443 and 380 get the same treatment. `public/js/view.js` drops age names in its low layout and makes the tree fit the remaining room. The tree is already making concessions.

In `public/style.css` the play panel gets 58% of the space after the header, 61% when short. After a round it gets 48%. At 380, (380 − 44) × 0.61 gives **205 px** for the entire play panel. The roughly 184 px before the reply consume nearly all of it. A 17 px reply at 1.32 line height needs about 45 px for two lines, before padding.

The actual order in the markup is task, desk, status, feed. The desk includes the plant, form and Give up. Only the feed scrolls on a phone. The status is outside it, and the enclosing panel clips overflow. A scrollable area can therefore have no usable height. Moving a clue into view inside it cannot recover that space. Some comments and the description of where a leaf lands still imply a different order.

The current game allows more than five finds. It already has one definition at a time, a queue for rapid guesses, and grouped finds. Preserve these. A right answer can also fade the entire panel while the branch lights up, unless typing, pending guesses or reduced motion prevent it. A disappearing field would make it harder to tell whether a phone took the next guess.

## Three approaches

| Approach | What changes | Main cost |
| --- | --- | --- |
| **One scrolling page** | Pin the input at the bottom. Put the tree, reply, newest clue, definition and shelves in one document. Scroll to the newest relevant item on submission. | Smallest change. The word and root can disappear, and automatic scrolling can take a reader away from their place. Eight finds push destinations far apart. |
| **A typing view and a reading view** · recommended | Keep the puzzle, root and leaves in a compact header. Swap clues, the definition and the found list in the same space. Restore the illustrated branches as soon as the player asks to read. | Older forms at 380, and the relationship between several branches, take an extra tap. A player sees one group of information at a time. |
| **Close the keyboard on every find** | Always return to a large illustrated tree and a definition after success. Keep the keyboard up on misses with the new clue above it. | Gives the discovery the whole screen. Reopening the keyboard for every idea makes a quick run feel slow and repeatedly shifts the page. The crowded miss still needs its own layout. |

I would choose the second. Hearing *fārī*, *fātum*, *fae* together is useful. Having them permanently visible in tiny letters while the next idea is hidden defeats their purpose. The compromise costs one deliberate tap on **Read** when someone wants to follow the history. It costs no extra taps on a run of guesses.

## The player's four moments

1. **Thinking and typing.** Start a new phone round with the keyboard down. Let the player look at the word and its old forms before tapping the field. While typing keep the puzzle, root and permitted meaning, leaves left, current clue or definition and input stable. At 443 keep a line of older forms. At 380 keep the root and meaning. Never disclose a withheld meaning. Keep any queued guesses accessible without replacing a draft.
2. **Right.** Keep the keyboard up if it was up. Acknowledge the word right away, select Definition, show a check and one fact. Let the light move in the map strip without hiding the form. The player can continue typing through it or choose Read to see both paths. A tapped find replaces that definition. A new accepted word becomes the selection again. Keep gold gaps visible and mark the corresponding shelf words if they have gaps.
3. **Wrong.** Keep the keyboard up. Open Clues at the top with the short reply followed immediately by the new clue. For *pheromone*, the other root means “to carry”. The clue below suggests *telephone*. Those two thoughts belong together. A voluntary Clue gives the same placement without the rebuke. A repeat or typo keeps the leaf. On the final loss, close the keyboard because the next action is choosing one of three words. Winning that choice returns one leaf and leaves the field ready for a deliberate tap.
4. **Reading.** Read or the phone’s keyboard dismissal expands the view. Retain the draft, selected word and reading position. Give the two relevant branches room, restore the total and day progress, and show the day’s leaf carrier. Tap a word on the tree or a shelf to read it. Tree groups the other paths by their first intermediate form. A tap on the field resumes typing. No timer closes the keyboard or returns a reader to the latest find.

Submitting on the phone should use the keyboard’s action key or Guess. Keep the same input node mounted and preserve composition, caret and selection. Avoid forcibly focusing it after a player dismissed the keyboard. The current submit and trade handlers refocus it. Restrict that to preserving an already active field. The existing wrong-keyboard conversion is worth keeping. The app cannot assume that autocomplete settings remove Chrome’s accessory bar.

## The space budget in the prototype

| Region | Autofill 380 | Keyboard 443 | Reading 690 |
| --- | ---: | ---: | ---: |
| Header including Give up | 48 | 48 | 48 |
| Root, forms or illustrated paths | 40 | 70 | 212 |
| Clues, Definition, Found | 46 | 46 | 46 |
| **One scrolling reading area** | **182** | **215** | **272** |
| Leaf carrier | 0 | 0 | 48 |
| Clue, input and Guess together | 64 | 64 | 64 |
| Total | 380 | 443 | 690 |

Only the middle region scrolls. The newest clue comes first. The counts on Clues and Found tell players what is offscreen without suggesting an upper limit. The hard case has four clues, eight finds across all rarity tiers, a two-line reply and a long definition. It should be possible to reach the fourth clue or last sentence with the keyboard open. Trying to show all of them simultaneously would defeat the purpose of large text.

Clues and definitions are 20 px with roughly 26–28 px between lines, the reply is 19 px, and typing is 22 px. Buttons and the field have at least 44 × 44 px of active space. A line and weight identify the active tab. A check, a cross, a numeric leaf count and explicit labels carry meaning alongside color. Keep text on a solid background. Use green for action, gold for a clue or special find and a quiet contrasting color for a miss. Leave red on the map. Keep the tree and map static under reduced motion. Mirror placement in Hebrew and keep the underlying geography oriented normally.

## With the keyboard closed

- **During the round**, show the puzzle once on its branch. Move the single-press **Give up** to the top at the reading start, alone with whitespace toward the center. It has an underline and a full tap target. Guess stays diagonally opposite. No confirmation, no coral block directly below Guess. The odd-day radish and even-day owls have a dedicated strip with a readable leaf count. Only the leaf count remains while typing.
- **Use one place for details.** Show dates, eras and full language labels on demand, with the selected word. Keep Home, sound and appearance in the game’s navigation or settings, away from Guess. The prototype’s appearance switch is outside the game for comparison. Keep visible, labeled access to these settings in production. Avoid tinted boxes within boxes and a heading over every clue.
- **After a round**, take away the form, leaf row and Give up. Put Next word in the existing header, separate from the taps on the tree. It remains easy to find. This frees the 70 px footer. At 690 the mockup gives 263 px to the illustrated paths and 333 px to Definition or All words. Use bold for found words and normal text for the rest, grouped by rarity. Tap the starting word to answer “Why this word?”. Keep deeper history and lookup links below the fact. A selected branch can play again without hiding the text.
- **Keep the wide-screen game unchanged.** Implement the compact layout only within the phone layout. Size the middle row from actual remaining height with a zero minimum. Observe the unobscured height, including keyboard changes that occur without a focus change. Do not subtract the keyboard a second time after the browser has resized the page. Respect page zoom and safe areas. Use a shorter root strip when height drops below about 420, and a taller reading layout when there is room. Preserve the current scroll anchor during a 443 to 380 transition.

## What to try and what I checked

- Start with **Hard case** at **412 × 380**. Read the miss. Scroll the clues to the end. Open **Definition** and reach the final sentence. Choose **Found 8** and tap a word. Type a few letters, press **Read**, then tap the field. Try the same in Hebrew. In the English example, *telephone* resolves a clue and becomes the ninth find.
- The desktop browser preview ran locally. I checked all twelve combinations of the three exact frame sizes, two themes and two editions. In each I measured the three content views, checked the eight shelf entries, and checked visible game inputs and buttons for a minimum 44 px in both dimensions. No horizontal overflow in the game frame appeared. Both hard-case replies occupied two lines. The English clue content measured 304 px including the reply and padding. The long English definition view measured 208 px at the shortest size. I scrolled to the end of both.
- I exercised draft retention, a right and a wrong submission, a clue trade, a ninth find in both languages, both carriers, simulated reduced motion, the last chance and its restored leaf, Give up, review selection and Next word. These are controlled examples. The map uses the local game outline with illustrative light, the tree shows simplified paths, and the carrier artwork is abbreviated. The total, rarity assignments, cards, clues and word lists are sample data. This is a layout study with a small input vocabulary, not a copy of the judge, scoring system, queue or map timing.
- The files use classic local scripts, styles and relative references to the game fonts. I checked via a local server. The preview browser restricts direct disk navigation, so I could not verify opening the file from the file manager. No real phone keyboard, autofill strip, touch accuracy, browser bar movement, screen reader or hardware animation performance was tested.

**Next test on the actual phone.** Ask a few players, including older readers, to make a miss with autofill visible and read the new clue aloud. Ask them to find the last clue, type half a guess, revisit a definition, and finish the guess. Switch keyboard languages, dismiss with Android Back and try enlarged text. Watch for a missing line, lost draft, unexpected keyboard dismissal, missed tap or accidental exit. Finally ask which pair of relatives surprised them. If they can operate the controls but miss the connection, give the branch more presence in the transition to reading.
