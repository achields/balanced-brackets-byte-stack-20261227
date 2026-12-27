# LF-Split Byte-Stack Brackets Checker

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/achields/balanced-brackets-byte-stack-20261227/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/achields/balanced-brackets-byte-stack-20261227/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

A balanced-brackets checker built for speed on hostile inputs:
500,000 short lines, single lines of a megabyte, nests 10,800
brackets deep. For each LF-terminated line it writes `true` or
`false`: a line is balanced when a stack of openers matches every
closer by kind — `()`, `[]`, `{}` — and ends empty. Only the six
ASCII bracket bytes count; quotes, backslashes, comments, angle
brackets and look-alike Unicode are ordinary bytes, and empty lines
are kept and judged balanced.

The program reads the whole input once, scans it as bytes with a
preallocated output buffer and a flat stack (no recursion, no
per-character string copies, no regex pair-removal), and writes the
verdicts once. On the kit's public examples it passes all five,
including the 10-second practice file and the 500,000-line file,
with both grader executions byte-identical.

## How to run

```sh
node main.ts
```

Reads `/input/<id>.in` and writes `/output/<id>.out`; set
`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` for a local test.

Entry for the Make.fun bounty: https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc
