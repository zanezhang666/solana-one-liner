// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
// The entry is one line of copy pitching Solana to someone who has never
// used the network. This program writes that line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
// The gate: UTF-8 text, 1 to 200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. What it has to do, in the judge's own order:
//  1. Name something real Solana does well: sub-second settlement for
//     less than a penny a transfer.
//  2. Be specific and a little surprising, not a slogan any chain could use.
//  3. Land in few words with a rhythm you could repeat to a friend.
//  4. Pitch the network itself — never the coin, a price, or a return.
//  5. Read cleanly to someone outside crypto: no jargon at all.
const LINE =
  "Solana sends money to anyone on Earth in under a second, for less than a penny — like texting, except the message is money.";

// The gate refuses anything outside 1–200 characters, so fail loudly
// here rather than shipping a line the judge never sees.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to ${outPath}`);
console.log(LINE);
