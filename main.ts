import { mkdirSync, writeFileSync } from "node:fs";

const line = "In Indonesia, when the four o'clock rain hammers the zinc roofs, a stranger pulls you under her awning: bananas sizzling, hot sweet tea in your hands, sandals dripping — tomorrow she waves you in before it starts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
