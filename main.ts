// The Midnight Toast — a one-slice, four-ingredient, five-minute recipe.
// Zero-dependency Node program: reads nothing from disk except its own
// constants, writes the recipe to the entry output file, then verifies it.

import * as fs from "node:fs";
import * as path from "node:path";

// Step 1: define the recipe text (single source of truth, written by hand).
// One slice of bread + four ordinary pantry ingredients, no more.
const RECIPE = [
  "The Midnight Toast: Honey-Butter Cinnamon Crunch",
  "",
  "You need: one thick slice of bread, salted butter, honey, cinnamon,",
  "and a pinch of flaky sea salt.",
  "",
  "1. Toast the bread until golden and crisp at the edges.",
  "2. While it is still hot, spread it generously with salted butter",
  "   so the butter melts right into the crumb.",
  "3. Drizzle honey in a slow zigzag over the butter.",
  "4. Dust with a pinch of cinnamon.",
  "5. Finish with a whisper of flaky sea salt — the salt makes the",
  "   honey taste twice as sweet.",
  "",
  "Eat it warm, standing in the kitchen, in under five minutes.",
  "",
].join("\n");

// Step 2: validate the recipe before writing anything.
const trimmed = RECIPE.trim();
if (trimmed.length === 0) {
  throw new Error("recipe must not be blank");
}
if (trimmed.length > 2000) {
  throw new Error("recipe is unreasonably long");
}

// Step 3: resolve the output path and create the output directory.
// The directory is created if missing; it is never deleted, and nothing
// inside it is removed.
const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outputDir = path.dirname(outputPath);
fs.mkdirSync(outputDir, { recursive: true });

// Step 4: write the recipe with a trailing newline, then make the copy
// writable in case it was copied from a read-only location.
const text = trimmed + "\n";
fs.writeFileSync(outputPath, text, "utf8");
try {
  fs.chmodSync(outputPath, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it.
}

// Step 5: read the file back and verify it is byte-identical, then report.
const roundTrip = fs.readFileSync(outputPath, "utf8");
if (roundTrip !== text) {
  throw new Error("verification failed: output does not match the recipe");
}
console.log(`Wrote ${outputPath} (${text.length} characters)`);
