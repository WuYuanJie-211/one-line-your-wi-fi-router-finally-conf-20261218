# Your Wi-Fi Router Finally Confesses

[![make.fun competition](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/WuYuanJie-211/one-line-your-wi-fi-router-finally-conf-20261218/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68/WuYuanJie-211/one-line-your-wi-fi-router-finally-conf-20261218/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68)

A one-line text entry for the make.fun bounty "Your Wi-Fi Router
Finally Confesses". The router talks in first person and owns up:
the blinking red light is not an error code at all, it is panic.
When the microwave starts humming at the same moment a video
call begins, the router reboots — and quietly hopes the provider
takes the blame.

## How it works

`main.ts` holds the entry line, checks it against the 1..280
character gate and the single-line rule, and writes it to
`entry.txt` in the output directory (first CLI argument, else
`OUTPUT_DIR`, else `/output`) with mode 0644. It then reads the
file back and verifies the bytes and the mode before reporting
success. Any failed check exits non-zero.

## Run

```sh
node main.ts
```

## Output

- Default path: `/output/entry.txt`
- One line, 186 characters, UTF-8, mode 0644

## License

MIT. See `LICENSE`.
