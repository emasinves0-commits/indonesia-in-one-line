import { mkdirSync, writeFileSync } from "node:fs";

const line = "In Solo's Kotagede, Ibu Ratna pressed the hot canting into my palm — \"Sini, Ibu pegang tanganmu\" — molten wax tangy on my wrist, her laugh louder than the gamelan through the wall; her workshop is full by Tuesday, but she saved one seat for you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
