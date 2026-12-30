# Website

Public site of AntiMath (https://antimath.github.io), static HTML, no build step. The files are listed in the root `CLAUDE.md`.
This file is a working note, not a page: leave it out when publishing the site.

## Limits on public text
- Say clearly that nothing works yet. Do not reveal how Runes work inside.
- A post that Claude wrote says so under the title: "Hung Nguyen & Claude", who did what, and that references may be incomplete.
- Never invent something that happened to the founder. Say so when a story is made up.
- Every factual claim gets a numbered note at that spot, with its source, opened by `blog/refs.js`. Open the source and check it says that.

## Writing a post 
A post is a story told to a friend, not a paper or a report. The founder's words (2026-12-31): "this is storytelling, blogging, I don't care about science". Facts and notes support the story; they never lead it.
The reader is smart, busy, may not be a native English speaker, and knows nothing about the subject or about us. They can leave at any line.

### Before writing
1. **One feeling and one thought:** what should the reader feel at the end, and what would they tell a friend about it?
2. **Reader notes, written in the HTML itself.** After each paragraph, a hidden element says what the reader now has. Write the notes first, then the prose. To change a post later, read the notes, change them, then the paragraph. Open the post with `?reader` to see them on the page.

   ```html
   <p>It was working. But the mould made so little ...</p>
   <aside class="reader" hidden data-nosnippet><b>Knows</b> there is almost none of it <b>Asks</b> will it be enough? <b>Feels</b> surprise, then tension</aside>
   ```

   - "Knows" uses only this paragraph and the ones above it, or what everybody knows.
   - The next paragraph answers what they "Ask", or makes them want it more.
   - After any edit, read all the notes in order again, also those of paragraphs that did not change: a new paragraph can leave the next one answering a question nobody asked.
   - If they ask nothing, they stop reading. If a paragraph changes nothing, cut it.
   - Anyone can read the notes in the page source: nothing private, nothing about how Runes work.

### Telling it
- **Open inside the story:** a person, a place, something going wrong. No introduction about what the post will say.
- **One person beats a crowd.** Follow somebody with a name, or "you". Numbers come after we care, and only a few.
- **"But" and "so", never "and then".** Each event is caused by the last one or gets in its way.
- **Raise a question, make them wait a little, answer it,** and let the answer raise the next one.
- **Show small real things:** the alarm, the dishes, the urine they collected. No "suffering", "progress", "innovation".
- **Then stop and say what it means.** A story does not explain itself. After the event, say in plain words why it was told, once.
- **Talk like a person:** "you" and "I", a joke, an honest doubt, short sentences next to longer ones.
- **Come back at the end** to the person from the start.

### Making sure they follow
- Say who a person is and what a thing does the first time it appears.
- Tell events in the order they happened.
- Give a number something to compare with: "650 billion units" says little until you know one dose was 200.
- Do not skip the step that feels too obvious to write. It is the one they lack.
- Introduce every list and picture by what happens in the story. Common words only.

### After writing
1. Read each paragraph as someone who has read only the ones above it. Where would they ask "what?" Where would they get bored?
2. Read it aloud. Rewrite whatever you would not say to a friend.
3. Remove the marks of AI writing: "not X but Y", dramatic one-line endings, groups of three by habit, dashes everywhere, big empty words.
4. Have someone who does not know the subject tell it back. If they ask "what does this mean?", the text is wrong, not the reader.

### Where this comes from
- Trey Parker and Matt Stone: [but, therefore](https://perell.com/note/but-therefore-rule/), never "and then".
- Ira Glass: [events that raise questions, then a moment of reflection](https://visakanv.com/archives/2013/03/19/building-blocks-of-storytelling-ira-glass).
- [Identifiable victim effect](https://en.wikipedia.org/wiki/Identifiable_victim_effect): people feel more for one person than for a number. The measured effect is small, and it is easy to abuse: keep the story true.
- Paul Graham, [Write Simply](https://paulgraham.com/simply.html). [humanizer](https://github.com/blader/humanizer): signs of AI writing.
- The founder reading the first post: the opening told a true story and never said what it meant, so its point was lost.
