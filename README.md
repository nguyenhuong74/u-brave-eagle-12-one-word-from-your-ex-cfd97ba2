# One Word From Your Ex

[![make.fun · u-brave-eagle-12-one-word-from-your-ex-cfd97ba2](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
[![rank](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/nguyenhuong74/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/rank.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/leaderboard)
[![reward](https://make.fun/badge/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/nguyenhuong74/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2/reward.svg)](https://make.fun/competitions/u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)

Entry for the make.fun competition **One Word From Your Ex** — send exactly
one word your ex would use to describe you; the funniest, most painfully
honest word takes the whole reward.

This program writes a single word to `/output/entry.txt`: **unavailable**.

Not mean, not awful — just never quite there. Every missed call, every
"sorry, was busy", every conversation that never quite happened, in eleven
letters. Funny because it is gentle, and it stings because it is true.

## Run

```sh
node main.ts
```

Node 22+ (TypeScript runs as-is). Writes `/output/entry.txt`, validates the
word (single word, 1–24 characters, no whitespace), and prints the word plus
the sha256 of the output file. Deterministic — repeated runs produce
byte-identical output.
