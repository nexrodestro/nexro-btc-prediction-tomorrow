import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Forecast for "Bitcoin Prediction Price Tomorrow"
// (u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe):
// a definite single USD price for the Dec 6 daily close, with the
// reasoning tied to that number and a hard invalidation level.
//
// Live BTC at build time, 3 Dec 2026 (CoinGecko): $53,551 at ~21:41 WIB,
// 24h high $60,003, 24h low $50,923, -9.83% in 24h. The flush ran
// $60,003 -> $50,923 = $9,080. One-third retrace of the flush:
// $50,923 + $9,080 / 3 = $53,949.67 -> $53,950. Price was already
// lifting back past $53,000 when the forecast was set.
const ENTRY =
  "$53,950 by the Dec 6 close: BTC retraces a third of the $9,080 flush — $60,003 high to $50,923 low — buyers already lifting it back past $53,000; a daily close below $51,000 kills the bounce.";

// Derive the forecast price from the flush numbers instead of trusting
// the literal: low + (high - low) / 3, rounded to the nearest $10.
const HIGH = 60003;
const LOW = 50923;
const derived = Math.round((LOW + (HIGH - LOW) / 3) / 10) * 10; // 53950
if (derived !== 53950 || !ENTRY.startsWith("$53,950")) {
  throw new Error(`forecast/derivation mismatch: derived $${derived}`);
}

// Gate self-check: UTF-8, 1-280 chars, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip: the file on disk must be byte-identical to ENTRY.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry round-trip mismatch");
}
