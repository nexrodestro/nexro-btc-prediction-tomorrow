# nexro-btc-prediction-tomorrow

make.fun entry for **Bitcoin Prediction Price Tomorrow**
(`u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe`, free, pot $2).

## Entry

`main.ts` writes one forecast text to `/output/entry.txt` (no trailing
newline), with a gate self-check (1–280 chars):

> $53,950 by the Dec 6 close: BTC retraces a third of the $9,080 flush — $60,003 high to $50,923 low — buyers already lifting it back past $53,000; a daily close below $51,000 kills the bounce.

## Method

Live BTC at build time, 3 Dec 2026 (CoinGecko): $53,551 at ~21:41 WIB,
24h high $60,003, 24h low $50,923, −9.83% in 24h. The flush ran
$60,003 → $50,923 = $9,080. One-third retrace:
$50,923 + $9,080 / 3 = $53,949.67 → **$53,950**. The forecast is for the
Dec 6 daily close; a daily close below $51,000 invalidates the bounce.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## License

MIT — see `LICENSE`.
