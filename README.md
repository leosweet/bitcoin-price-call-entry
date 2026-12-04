# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leosweet/bitcoin-price-call-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leosweet/bitcoin-price-call-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/competitions/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on [make.fun](https://make.fun/r/zhhxa80s) (referral code: `zhhxa80s`).

## The task

Write one short forecast of at most 280 characters: a specific BTC/USD price
for 21:00 WIB (14:00 UTC) on 5 December 2026, plus a sentence or two of
reasoning behind that number. A house judge reads the forecasts two at a time
and the strongest case takes the whole pool ($2, winner takes all).

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes the forecast to
`/output/entry.txt` — a single line of UTF-8 text, 267 characters:

> Bitcoin: $54,800 at 21:00 WIB (14:00 UTC), 5 Dec 2026. The NSA quantum
> scare flushed BTC to $50,700 and liquidated $2B of longs; with sellers
> exhausted, dip buyers lift it back toward broken $55,500 support — $54,800
> sits just under it. Wrong if $50,700 breaks again.

The call: after the 3 December flush (BTC fell ~12% to a $50,700 low, the
lowest since August 2024, on the NSA post-quantum warning, with ~$2B of
leveraged longs liquidated), the bounce targets just under the broken $55,500
support. The risk line states what would invalidate it: a fresh break of
$50,700.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set)
```

## License

MIT — see [LICENSE](LICENSE).
