// Bitcoin Price Tomorrow: One Number, One Reason
// One exact BTC price for the Binance BTC/USDT daily close at 00:00 UTC
// on 7 Dec 2026 (the day after the entry deadline), plus one sentence of
// concrete reasoning. Nothing else is scored.

import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Gate from competition.yaml: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const PRICE_LINE = "BTC close, 7 Dec 00:00 UTC: $44,860";
const REASON =
  "Bitcoin swept stops below Friday's liquidation-flush low earlier today and reclaimed the level within hours, and thin Sunday order books should let short covering lift the price back toward the weekend supply shelf into the close.";

const ENTRY = `${PRICE_LINE}\n${REASON}`;

function checkEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${text.length}`
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
}

checkEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the file on disk must be byte-for-byte the entry.
const onDisk = readFileSync(outPath);
if (!onDisk.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error(`Read-back mismatch: ${outPath} differs from entry`);
}
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
