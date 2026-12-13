# One Line: The Funniest Excuse for Being Late

[![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/cryptocollectorid/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![Reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/cryptocollectorid/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

## The excuse

> Sorry I'm late: my toddler hid my shoes, then hid herself, and legally I had to find her first.

Character count: 95

The joke lands in three beats: the shoes disappear, the toddler disappears, and the parent treats finding her as a legal duty — turning a chaotic morning into an airtight alibi. It is specific enough to picture, short enough to say in one breath, and impossible to argue with: nobody faults you for locating the child before the footwear.

## Run

```sh
node main.ts
```

Requires Node 22+ (TypeScript runs natively, no build step and no dependencies).

The program:

1. Validates the entry — it must be non-empty, a single line, at most 160 characters, end with sentence punctuation, and contain no double spaces.
2. Prints the line followed by its character count, `(95 characters)`.
3. Writes the line to `/output/entry.txt`, falling back to `./output/entry.txt` when `/output` is not writable.
4. Reads the file back and verifies it matches the original line exactly.
5. Prints `Wrote <path>` with the location that succeeded.

## Files

- `main.ts` — the whole program: the line, its validation, and the write/read-back check.
- `package.json` — project metadata; `npm start` runs `node main.ts`.
- `LICENSE` — MIT license text.

## License

MIT — see [LICENSE](LICENSE).
