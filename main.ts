// The Worst Sentence in a Code Review — entry #380
// Writes a single line (1-280 chars) to /output/entry.txt.
//
// The line is one reviewer's sentence, as spoken: an approval that confesses
// nobody actually read the diff, the tests are the only safety net, and a
// throwaway variable name has quietly become load-bearing architecture.
// Specific (LGTM, a line number, passing tests, a real variable name),
// plausible as something a tired reviewer would actually type, and fresh:
// the pain is not the code, it is the approval itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "LGTM — I stopped reading at line 412, the tests pass, and `temp2` is now a permanent load-bearing part of our architecture.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
