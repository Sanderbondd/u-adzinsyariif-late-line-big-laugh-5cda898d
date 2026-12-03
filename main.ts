// Entry for "Late Line, Big Laugh"
// (make.fun bounty u-adzinsyariif-late-line-big-laugh-5cda898d)
//
// Writes one short line — the funniest excuse for being late to work —
// to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when the
// variable is unset. Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I spent an hour rehearsing an excuse for being late, which is why I'm late.";

// Usage: node main.ts [--help]
// Writes the one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line late-for-work excuse to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-140 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  console.error(
    `error: entry line must be 1-140 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
