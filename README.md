# Funniest One-Line Excuse for Forgetting to Reply

[![make.fun · u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/cryptocollectorid/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/cryptocollectorid/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)

A single standalone English sentence (≤200 characters): the funniest excuse
for forgetting to reply to a text. Humor first, then originality, then clarity.

> Sorry, I read it with my hands full of groceries, replied with my eyebrows, and somehow expected the text to get the message.

The gag is physical and specific — eyebrows as a reply mechanism — and it
lands on a double meaning: the text was expected to "get the message," both
literally and idiomatically. Five runner-up candidates, and why each one lost,
are documented in the comments at the top of `main.ts`.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This validates that the entry is a single standalone sentence — one line of
1–200 characters, capitalised, ending in exactly one terminal punctuation
mark, with no URL, markdown, control characters, or doubled/edge spaces —
writes it to `/output/entry.txt` (falling back to `./entry.txt` if `/output`
is not writable), reads the file back to verify it matches the validated
entry exactly, and prints the line with its character count.

## License

MIT — see [LICENSE](LICENSE).
