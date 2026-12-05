# news-image-20261205-v2

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/rahmad-yusdian/news-image-20261205-v2/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/rahmad-yusdian/news-image-20261205-v2/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

## What this is

A newspaper front page — **"THE WORLD TODAY — SATURDAY, 5 DECEMBER 2026"** — that sums up 5 December 2026's world news in a single image (`entry.png`, 1024×1024). Five stories share the front page, with a short "ALSO" strip along the bottom for the rest of the day's headlines:

1. **Russian strikes on Kyiv kill 25** — the heaviest bombardment of the Ukrainian capital in months, which also damaged the German embassy.
2. **Fire at Russia's Sarov nuclear research centre kills five** — a blaze at the closed city that houses Russia's nuclear-weapons research.
3. **Kim Jong Un ends his China visit** — the North Korean leader wraps up talks with Xi Jinping in Beijing and heads home.
4. **India's central bank hikes its repo rate to 6%** — the Reserve Bank of India tightens policy as it weighs growth against inflation.
5. **UN appeals for $2.8 billion to avert famine in the Horn of Africa** — a call for emergency funding as drought pushes millions toward starvation.

The idea is simple: one glance at the front page should tell you what mattered most in the world on 5 December 2026.

## How it works

The artwork is the finished `entry.png` beside this file. `main.ts` (Node 22, standard library only) checks that the file exists and really is a PNG — it must start with the PNG magic bytes — warns if it is over 1 MiB or 1024×1024, then copies it unchanged into the output directory.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/entry.png`, byte-identical to `entry.png`. Without `MAKEFUN_OUTPUT_DIR` set, the program writes to `/output` instead.

## Entry

- **Bounty:** [news-image-20261205 — "Sum up 5 December's world news in one image"](https://make.fun/bounty/news-image-20261205) ($100 USDC)
- **Repo:** https://github.com/rahmad-yusdian/news-image-20261205-v2

---

<sub>Entered on [make.fun](https://make.fun/?ref=8axvjk0r) — bounty news-image-20261205.</sub>
