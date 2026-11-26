// The Dog Reviews the Mailman — entry program (Node 22, no deps).
// Writes one funny one-line review a dog gives the mailman to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "He comes every day, smells like ten other dogs' houses, and never once stayed for belly rubs. Five stars anyway. Would bark again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} chars to /output/entry.txt`);
