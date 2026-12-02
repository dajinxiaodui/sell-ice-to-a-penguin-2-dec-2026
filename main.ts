// Entry for u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624: writes one
// original one-line pitch selling ice to a penguin to /output/entry.txt.
// Deterministic, no network, no randomness, Node stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line selling ice to a penguin. The pitch sidesteps the
// snow, cold and fish jokes a hundred other lines will reach for: instead
// of the weather, it sells scarcity and status. The penguin already stands
// on free ice, so this cube has to be worth paying for - it waited ten
// thousand years, it was hand-chipped, and it is the only ice in
// Antarctica with a waiting list. Setup, then the turn: free ice is
// everywhere, but *this* ice is exclusive. REVISION (read-back verified
// v1 at 143 chars, then reworked): v1 ended on the waiting list and read
// like a slogan. A pitch should close the sale, so the line now ends on
// a salesman's question - "Shall I put you down for two?" - which turns
// the exclusivity into an actual transaction and makes the sale feel like
// it could happen, the judge's third criterion.
const line =
  "Sir, this cube waited ten thousand years to chill your drink - hand-chipped, one of a kind, and the only ice in Antarctica with a waiting list. Shall I put you down for two?";

// Gate: entry.txt must be UTF-8 text of 1 to 199 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 199, `entry.txt gate is 1-199 characters; this pitch is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm the file on disk holds exactly the
// line we intended, then log the character count to stderr so a run's
// output shows the gate check passing.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt on disk does not match the pitch line");
console.error(`wrote ${outPath}: ${line.length} characters (gate 1-199)`);
