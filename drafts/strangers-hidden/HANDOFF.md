# The hidden stranger: what was built, and what is still in doubt

> **There is a newer version.** Please play `drafts/strangers-modes/index.html` instead, and then read `drafts/strangers-modes/HANDOFF.md`. This page describes the version before it.

Read this **after** you have played both rounds. It explains the design, so it spoils the first impression.

## Run it

Open `drafts/strangers-hidden/index.html` in a browser. No server is needed. It loads the fonts and `sound.js` from `drafts/strangers/`.

| Address | What it does |
| --- | --- |
| `?lang=he` | starts with the Hebrew round |
| `?stranger=shown` | both words are seen from the start (also a button at the top) |
| `?light`, `?dark` | picks the colors |
| `?speed=3` | three times as fast, for tests only |

`words.js` has all the text, `app.js` the drawing and the round. `pictures/` has whole rounds on several screens, and `movement.jpg` has frames of the opening, a right answer and the pull.

## The round

1. One word is known. The other sign shows only a question mark. Thin roots run from both plants to one big root, which has no name yet.
2. **First question:** what the known word used to mean. A right answer turns its thread into a real root, and the meaning gets written on the shared root.
3. **Second question:** it hands over a key, which stays on the stranger's side until the end (*feu*, "fire"; or אל־, "the" in Arabic).
4. **Last question:** who is the stranger? The glove pulls, just as hard for a wrong answer as for a right one. If it's right, the root comes out, the sign turns around, and the root's color climbs through both plants into the letters that they share.
5. "Ask a friend" turns the sign away again and wipes the root, so the phone can be handed to somebody.

A wrong answer costs nothing and tells where that word comes from.

## What came from where

- **From your version:** the glove, plain lettering on the choices, the flames behind *focus*, *focus* and *curfew* as a pair, and your test for a good pair (a fair wrong theory, a clue that changes your mind, a line worth repeating).
- **Changed after a player's complaint:** the shared root was a yellow box, and nobody could tell that it was a root or that it was joined to the plants. Now it's a root with a body, a tail and side roots. The opening grows the threads up out of it before the plants appear, and pulling the stems moves it.
- **New:** the hidden stranger, the key that stays on the screen, and the root's color as the sign of what's shared.

## Where I have doubts

1. **Is the last question solved or guessed?** It works only if the player hears *feu* in cur-*few*, and notices that *alarm* and *bonfire* have no such sound. In Hebrew, אל־ has to rule out ערק, which is also Arabic. I can't tell how many people will use the key and how many will just recognize the answer.
2. **Hidden or shown?** Hidden gives a reason to go on and one clear reveal. Shown gives the strange question at once ("What could *focus* have to do with a *curfew*?"), which may be the better hook.
3. **The second Hebrew question** asks about a meaning and not about a relative. It's a less playful question than the English one.
4. **"Closer" is an extra press** after each answer. It gives time to read, but it may only be in the way.
5. **The root is blank until the first answer.** That may feel like a secret, or like something is missing.
6. **On a computer** there is a lot of empty ground at the sides.

## Not there yet

Scoring, the three words of a day, the end of a day, and the family tree that should grow out of the last picture. Now the family is a plain list.

## What was checked

- Ten whole rounds, each wrong answer once: two languages, light and dark, hidden and shown, from 360×640 to 1920×1000. Nothing overlaps or leaves the screen.
- Three presses at once, changing the language during the pull, turning the phone, reduced motion.
- With the processor slowed four times: about 0.3 s from a press to the next text, 3.5 s for the pull and the reveal together, and a typical frame of 16.7 ms.

**Not checked:** a real phone, the sound by ear, and a real player who doesn't know the answers.

**Facts:** most come from the cards in `public/js/en/words.js` and `public/js/he/words.js`. These were written from general knowledge and should be checked: *table* (Latin tabula), *feed* (family of food), *douse* (origin uncertain), מתכת (from נ־ת־ך), ורד (Old Persian, and perhaps related to *rose*). ערק as "sweat" is the usual account but isn't settled, and the text says "probably".
