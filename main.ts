import { mkdirSync, writeFileSync } from "node:fs";

const line = "In Indonesia, by your third night the satay smoke reaches you before the corner does: your stool is already out, the charcoal crackling, extra peanut sauce, no chili — no need to ask.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
