// The Excuse You Blurt Out After Wiping Production — entry program.
//
// Writes ONE line (<=140 chars) to /output/entry.txt: the excuse a
// developer blurts out in the first second after deleting the
// production database. The line is fixed and deterministic: no network,
// no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const EXCUSE =
  "Good news: the replica is still replicating. Bad news: it's now faithfully replicating an empty database.";

// Gate guard: the sealed scorer requires 1-140 UTF-8 chars, not only
// whitespace. Fail loudly here rather than ship an invalid entry.
// The file holds exactly the line (no trailing newline) so the byte
// count the gate sees is the line's own character count.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, must be 1-${MAX_CHARS}`);
if (!EXCUSE.trim()) throw new Error("entry must not be only whitespace");
if (EXCUSE.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
