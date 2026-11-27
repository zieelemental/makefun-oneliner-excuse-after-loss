// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes one deadpan excuse line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader).
// Node 22+, stdlib only. No trailing newline: the file holds exactly the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Status: lost. I simulated 10,000 ways to win. Reality picked the one timeline I skipped.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
