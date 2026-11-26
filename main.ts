// Invent a Word We Need — one invented word with a
// definition. make.fun entry for
// u-deranalabs-invent-a-word-we-need-17a020e0.
// Writes the word and its definition, one line, to
// /output/entry.txt.
//
// The invented word is "snackcident": the accidental eating of
// an entire packet of biscuits while waiting for the kettle to
// boil. The word is funny because it is a portmanteau of snack
// and accident, and the definition is a crime everyone has
// committed. See also: dinner — because the snackcident was
// the dinner.

import * as fs from "node:fs";

const line =
  "snackcident (n.): the accidental eating of an entire packet of biscuits while the kettle boils. See also: dinner.";

const LIMIT = 140;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
