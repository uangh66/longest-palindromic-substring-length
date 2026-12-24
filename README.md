# longest-palindromic-substring-length

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/uangh66/longest-palindromic-substring-length/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/uangh66/longest-palindromic-substring-length/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Longest palindromic substring length per line, for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).
`main.ts` answers each `<id>.in` case file in the input directory
(`$MAKEFUN_INPUT_DIR`, else `/input`) with `<id>.out` in the output
directory (`$MAKEFUN_OUTPUT_DIR`, else `/output`), and otherwise
reads standard input and writes standard output. Either way it takes
one string per line and writes one integer per line: the length of
the longest palindromic substring in that line. It uses Manacher's
algorithm, O(n) per line, so empty lines, single characters, repeated
characters and lines of several thousand characters are all handled
easily. Characters are compared exactly as written (case and spaces
count), counted by code point, and CRLF line endings are tolerated.
Standard library only, no dependencies.

## Run it

```sh
printf 'babad\ncbbd\n\naa\n' | node main.ts
# 3
# 2
# 0
# 2
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>

## License

MIT. See [LICENSE](LICENSE).
