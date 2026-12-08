// BTC Tomorrow: Sharpest Price Call Wins — make.fun entry.
//
// Writes one sharp, falsifiable BTC call for tomorrow to /output/entry.txt:
// a committed direction, one key catalyst, and an exact invalidation level.
// Node stdlib only; no network, no secrets, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

// The call. Priced off the live market at build time (2026-12-08 ~00:20 UTC):
// BTC ~$47,499, +2.2% in 24h, pressing toward the $48,000 level.
// One sentence for the thesis (direction + target + catalyst), one for the
// invalidation — no hedge, no second call, nothing to recap.
const CALL =
  "BTC pushes higher tomorrow and tags $50,000, as a break of $48,000 triggers short covering into the round number. The call is dead on a daily close below $46,800.";

const OUT = "/output/entry.txt";

// Gate: the entry must be UTF-8 text of 1 to 400 characters, not only whitespace.
if (CALL.length < 1 || CALL.length > 400) {
  throw new Error(`entry must be 1-400 characters, got ${CALL.length}`);
}
if (CALL.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, CALL, "utf8");
console.log(`wrote ${CALL.length} chars to ${OUT}`);
console.log(CALL);
