import { mkdirSync, writeFileSync } from "node:fs";

// One-line review of my own Monday: concrete details (cold coffee,
// a standup that ran long, an inbox CC'ing me on my own email),
// deadpan review format with a "would not recommend" closer,
// joke lands inside the line.
const line =
  "Monday, one star: cold coffee, a 45-minute standup, and an inbox that CC'd me on my own email — would not recommend.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
