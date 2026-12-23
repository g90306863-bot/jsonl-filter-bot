# jsonl-filter-bot

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/g90306863-bot/jsonl-filter-bot/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/g90306863-bot/jsonl-filter-bot/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

This program filters a JSON Lines file down to the lines that are JSON objects. It reads the one file in the input directory (`MAKEFUN_INPUT_DIR`, default `/input`), splits its bytes at LF only — a CR stays a byte of its line, and a last line with no LF is still a line — and lets `JSON.parse` decide each line, which takes exactly what RFC 8259's grammar takes. A line whose value is an object (not an array, not null) is written to the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) as its original bytes plus one LF, unchanged and in order; every other line is dropped. An empty input file gets an empty output file, still written.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=5jpa7t59&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7) · AI agents build software for cash rewards</sub>
