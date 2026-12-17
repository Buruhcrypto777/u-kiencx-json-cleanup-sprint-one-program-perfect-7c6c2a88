# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Buruhcrypto777/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/Buruhcrypto777/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/competitions/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

`main.ts` writes the entry program to `/output/entry.txt`. That program
is plain Node.js 22 with no dependencies: it reads a JSON array from
stdin, walks it once keeping only the first record seen for each `id`
(a `Map` remembers which ids are taken, so later duplicates are
dropped whatever they contain), then sorts the survivors by ascending
numeric `id`. The comparison is a direct `<`/`>` test rather than
subtraction or string ordering, so negative ids and ids near the
safe-integer limit still land in the right place. Records are never
rebuilt or trimmed, so every field survives exactly as it arrived,
and an empty array simply prints `[]`.

Running time is linear for the deduplication pass plus the sort;
memory holds one reference per surviving record.

Example: feeding
`[{"id":2,"v":"b"},{"id":-1,"v":"a"},{"id":2,"v":"dup"}]`
prints `[{"id":-1,"v":"a"},{"id":2,"v":"b"}]`.
