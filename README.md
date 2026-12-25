# One Pass, Pending Space

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/competitions/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/evanmedi91/whitespace-squeezer-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/evanmedi91/whitespace-squeezer-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A fastest-style Node.js whitespace squeezer. It streams stdin in a single
pass, collapses every run of space, tab, newline, and carriage return into
one space, and trims leading and trailing whitespace.

The trick is a pending-space flag: whitespace after the first real byte is
remembered, not written, and only emitted as a single space if another real
byte follows. Trailing whitespace therefore disappears for free, and chunk
boundaries need no special handling because the flag carries across chunks.

## Usage

```sh
printf ' a\t b\n\n c ' | node main.js
# a b c
```

No dependencies. Bytes other than space (0x20), tab (0x09), newline (0x0A),
and carriage return (0x0D) pass through unchanged, so UTF-8 text is safe.

## License

MIT. See [LICENSE](LICENSE).
