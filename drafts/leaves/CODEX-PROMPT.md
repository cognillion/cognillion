Design a new way to show the player's five leaves in Cognillion, a daily word-origin game in English and Hebrew.

**How the game works.** The player sees a word, such as *nest*, and types other words that grew from the same ancient root: *soot*, *saddle*, *chair*. There's no limit to how many they may find. The player has five leaves. A wrong guess costs one, and the lost leaf turns into a clue. The player can also press Clue to give up a leaf on purpose, and clippers cut it off. A hidden gem, the rarest kind of answer, grows a leaf back. After the last leaf there is one final chance. At the fifth find (the third or fourth in a small family) every leaf that's left pays points, once and for good, and the player can go on for more, or stop.

**What's wrong now.** The leaves grow on a twig that lies along the top edge of the guess box. It looks like decoration. Nothing happens on it when the player is right.

**What I want.** One simple object, by the guess box, that explains the rules without words:
- A right answer visibly does the tree some good, and the good adds up over the round.
- A wrong answer makes a leaf fall.
- It's clever, funny, or both. The best idea makes the player smile the first time and still isn't annoying on the hundredth.

You can generate images, so use that: a character, a small illustrated object or a set of poses are all open to you. Choose whatever suits the idea, and don't use a generated picture where a few lines of SVG would do better.

**First, look at**
- `README.md` for the rules, and `drafts/review/HANDOFF.md` for the design.
- `public/js/sprig.js` (the twig), `fall.js` and `flight.js` (falling leaves), `clip.js` (the clippers), `drawLeaves` in `public/js/main.js`, and `#desk` in `public/style.css`.
- The running game: `npm run dev -- --port 8787`, then http://localhost:8787. In the playtest bar go to day 8. *soot*, *saddle* and *chair* are right, *ersatz* is a gem, *banana* is wrong.
- `drafts/leaves/index.html`, with three ideas that already exist: a radish pulled out by its leaves, a plant that droops from "!" to "?", and roots that grow under the box. Don't repeat them. Beat them.

**It has to**
- Show at a glance how many leaves are left (0 to 5), and that every find adds something. Finds have no upper limit: most rounds have 3 to 12, and a few go past 20. The fifth is a milestone, never an end, so don't show "x out of 5".
- Work in every combination of the two, for example 9 found with 1 leaf left.
- Have a clear reaction to: a right answer, a wrong one, a leaf cut for a clue, a leaf growing back, the fifth find, the last leaf, and the end of the round.
- Take little room: about 90 px high on a computer, and 45 px on a phone 412 px wide, where the keyboard is often open. It must never cover the text, the Clue button or the input.
- Suit the look: calm, flat, soft colors, light and dark theme. No flashing. Gold already means light and rare finds, and red is the trail on the map.
- Work in Hebrew, where the page runs from right to left, and with `prefers-reduced-motion`.
- Contain no words, and never make the player feel like a loser.
- Stay light: vanilla JS, SVG and CSS, no libraries, and no more than about 150 KB of images in total. Images need transparent backgrounds and must be sharp on a phone screen.

**Deliver**
1. Three different ideas, two sentences each, and which one you'd choose and why.
2. The chosen one as a working page at `drafts/leaves-codex/index.html`, which opens straight from disk, with buttons for right answer, wrong answer, clue, gem, start over, and light or dark. Keep its images in the same folder, along with the prompts you made them with.
3. Pictures of it at the start, halfway, at the last leaf and when finished, in both themes, at computer and phone size. Look at them yourself and fix what's off before you finish.

**Don't**
- Don't change anything outside `drafts/leaves-codex/`. The rest of the folder has a lot of uncommitted work in it.
- Don't commit, push or deploy.
- Don't put anyone's name, email address or location in any file or image.
