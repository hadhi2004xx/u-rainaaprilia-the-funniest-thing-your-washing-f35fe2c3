import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one short line in a washing machine's voice, at most
// 280 characters. Unmistakably the machine's own view of the laundry:
// the drum, the spin, the cycle. Eleven years it has spun for this
// family, and the turn is pure laundry room: the left sock still
// leaves with someone else, every single cycle.
const service = "Eleven years I have spun for this family,";
const grievance = "and still the left sock leaves with someone else every single cycle.";
const line = `${service} ${grievance}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 280 characters on a single line, never blank.
if (line.length < 1 || line.length > 280 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
