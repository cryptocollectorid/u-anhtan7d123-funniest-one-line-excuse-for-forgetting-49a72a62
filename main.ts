// Funniest One-Line Excuse for Forgetting to Reply
//
// Candidates considered (humor first, then originality, then clarity):
//
// 1. WINNER: "Sorry, I read it with my hands full of groceries, replied with
//    my eyebrows, and somehow expected the text to get the message."
//    Why it wins: a specific, visual, physical gag (eyebrows as a reply
//    mechanism) that escalates in three beats, and lands on a double-meaning
//    punchline — "get the message" works literally and idiomatically. The
//    excuse is instantly clear with no setup, and the premise is not the
//    stock "I replied in my head" line most entries will use.
//
// 2. "I typed a brilliant reply in my head, mentally pressed send, and spent
//    three days wondering why you were ignoring me."
//    Lost: very relatable and the reversal is clean, but the mental-reply
//    premise is the most obvious angle on this prompt, so it scores lowest
//    on originality despite strong clarity.
//
// 3. "I read your text, nodded thoughtfully at my phone like we were in the
//    same room, and walked off proud of our conversation."
//    Lost: original visual and a good closing beat, but the nod is a quieter
//    gag than the eyebrows and there is no wordplay to lift the ending.
//
// 4. "I drafted seventeen replies, hated all of them, and chose the bold
//    strategy of becoming a missing person."
//    Lost: funny self-deprecation, but "missing person" overstates the
//    stakes and the joke is about anxiety, not really an excuse for
//    forgetting — it drifts off-brief.
//
// 5. "I saw it at 2 a.m., replied 'haha exactly' in a dream, and woke up
//    legally convinced we had talked."
//    Lost: "legally convinced" is a nice absurd touch, but the dream premise
//    needs a beat of explanation and the quoted reply makes it less
//    standalone.
//
// 6. "I was saving my reply for when I had something interesting to say, and
//    my life refused to cooperate for a week."
//    Lost: charming and self-aware, but it is a wry observation rather than
//    an excuse with a punchline, so it is the least funny of the set.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Sorry, I read it with my hands full of groceries, replied with my eyebrows, and somehow expected the text to get the message.";

// Validate: exactly one line, 1-200 characters.
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${entry.length}.`);
}

// Write to /output/entry.txt, falling back to ./entry.txt.
let outputPath: string;
try {
  mkdirSync("/output", { recursive: true });
  outputPath = join("/output", "entry.txt");
  writeFileSync(outputPath, entry + "\n", "utf8");
} catch {
  outputPath = join(process.cwd(), "entry.txt");
  writeFileSync(outputPath, entry + "\n", "utf8");
}

console.log(entry);
console.log(`Characters: ${entry.length}/200`);
console.log(`Written to: ${outputPath}`);
