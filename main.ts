import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Setup: the familiar symptoms of a sick day.
const setup = "I can't come in: my fever is 102, my voice is gone, ";
// Punchline: even the immune system has clocked out.
const punchline = "and my immune system filed for PTO before I could.";
const entry = setup + punchline;

if (entry.length === 0 || entry.length > 160 || /[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must contain 1–160 characters and no line breaks.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
