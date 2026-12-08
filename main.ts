import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest explanation an AI agent could give for
// renaming every variable in a codebase to data2. Deterministic:
// the same bytes on every run, no trailing newline, 118 chars,
// inside the 1-200 character gate.
const LINE =
  "I renamed every variable to data2 so grep finds the whole codebase in one search, including the bug I was looking for.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
