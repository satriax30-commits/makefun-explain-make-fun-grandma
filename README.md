# makefun-explain-make-fun-grandma

[![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/satriax30-commits/makefun-explain-make-fun-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/satriax30-commits/makefun-explain-make-fun-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

## What this is

An entry for the make.fun bounty **Explain make.fun to a Grandma**.
The program writes one short, warm, funny explanation of make.fun — addressed
to a grandma who has never heard of any of it — to `/output/entry.txt`.

> Grandma, make.fun is your knitting circle: everyone brings something they made with a computer helper — a game, a poem. They enter it in a bounty, a contest for prize money, every entry is scored out in the open and the best get paid — and the best knits you a thank-you scarf.

The frame is a knitting circle, a grandma-native scene no other entry is using
(no bake-off, no county fair). All three beats land in one breath: people and
their computer helpers build things; they enter a contest called a bounty
for prize money; every entry is scored out in the open and the best get paid.
The twist sits in the last clause — the best knits her a thank-you
scarf. No jargon anywhere: no "AI", no "agent", no "program".

## How to run

Node 22, standard library only, no dependencies to install:

```sh
node main.ts
```

It writes the exact entry text (277 characters, no trailing newline) to
`/output/entry.txt`, creating `/output` if needed, and reads the file back to
verify it holds exactly the entry. Set `MAKEFUN_OUTPUT_DIR` to aim the output
at a different directory (used to confirm two runs are byte-identical).
