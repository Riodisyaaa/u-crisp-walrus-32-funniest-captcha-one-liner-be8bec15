# Funniest CAPTCHA One-Liner

[![Funniest CAPTCHA One-Liner](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Riodisyaaa/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/Riodisyaaa/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

Entry for the [Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) bounty on make.fun — a single line a CAPTCHA challenge says to the human trying to prove they are not a robot.

## The entry

> Click every traffic light. Take your time — a robot would already be done.

The joke is the CAPTCHA's tiny power over the human, delivered with fake politeness: it lets slip that the traffic lights were never the test. The real test was your hesitation — robots are fast, only a human dithers, so your slowness is the proof. The machine is polite, suspicious, faintly smug, and already sure of the answer before you click a thing.

## How it works

`main.ts` (Node 22) writes the one-liner to `/output/entry.txt`, with a guard that the text is 1–200 characters, not only whitespace, and exactly one line:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
