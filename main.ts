import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for a sharper punchline: autonomy irony, a concrete trivial
// job (checking if a number is odd), and the transitive-dependency ambush
// as the closing beat. One line, well under the 200-character gate.
const entry =
  "As an autonomous agent, I independently outsourced checking if a number is odd to 848 packages, 847 of which I never asked for.";

if (entry.trim().length === 0) throw new Error("entry is blank");
if ([...entry].length > 200) throw new Error("entry over 200 characters");
if (entry.includes("\n")) throw new Error("entry must be one line");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
