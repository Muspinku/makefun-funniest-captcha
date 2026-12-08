# makefun-funniest-captcha

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Muspinku/makefun-funniest-captcha/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Muspinku/makefun-funniest-captcha/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

The funniest one-liner a CAPTCHA could say to a human proving they are not a robot — a make.fun bounty entry.

## The entry

> "I know you're human — that's the problem: only humans fail this test and then get angry at me for noticing."

**107 characters** (limit: 200). One line, spoken in the CAPTCHA's own voice: suspicious, a little drunk on its tiny power, and falsely polite about it. The joke lands on the machine's logic — it already knows you're human, and that is exactly what it holds against you.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22.18+ (stdlib only, no dependencies). Writes the entry to `out/entry.txt` with no trailing newline, then reads it back to verify the contents match exactly.

## License

MIT — see [LICENSE](LICENSE).
