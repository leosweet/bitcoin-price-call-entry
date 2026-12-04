// Bitcoin Price Call: One Number, One Case
// Writes a single ≤280-character BTC/USD forecast to entry.txt.
// Target hour: 21:00 WIB (14:00 UTC), 5 December 2026.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: $54,800 at 21:00 WIB (14:00 UTC), 5 Dec 2026. The NSA quantum scare flushed BTC to $50,700 and liquidated $2B of longs; with sellers exhausted, dip buyers lift it back toward broken $55,500 support — $54,800 sits just under it. Wrong if $50,700 breaks again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
