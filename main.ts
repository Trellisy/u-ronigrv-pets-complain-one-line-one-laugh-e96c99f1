import { mkdirSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — one line, 1–140 characters.
// A dog's grievance, in the dog's voice. Fresh angle: not walks, dinner or
// the vacuum — the human comes home smelling of other dogs, and the dog
// gets the bath. The twist lands on the last clause.
const LINE =
  "You leave for eight hours, come home smelling of other dogs, and somehow I'm the one who needs a bath.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
