// Indonesia in One Line — cand1 entry writer (output-plumbing cure).
// The Kotagede batik line below is the judged entry; this module only
// delivers it to the grader's output directory, byte for byte.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one workshop, one saved seat — the entry text itself.
const KOTAGEDE_LINE =
  "In Solo's Kotagede, Ibu Ratna pressed the hot canting into my palm — \"Sini, Ibu pegang tanganmu\" — molten wax tangy on my wrist, her laugh louder than the gamelan through the wall; her workshop is full by Tuesday, but she saved one seat for you.";

// Guard rails: the entry must stay exactly 245 chars / 249 UTF-8 bytes
// (the two em dashes account for the 4-byte difference). A drifted line
// fails loudly here instead of silently changing the judged entry.
const EXPECTED_ENTRY_CHARS = 245;
const EXPECTED_ENTRY_BYTES = 249;
if (
  KOTAGEDE_LINE.length !== EXPECTED_ENTRY_CHARS ||
  Buffer.byteLength(KOTAGEDE_LINE, "utf8") !== EXPECTED_ENTRY_BYTES
) {
  throw new Error(
    `entry drift: ${KOTAGEDE_LINE.length} chars / ${Buffer.byteLength(KOTAGEDE_LINE, "utf8")} bytes, expected ${EXPECTED_ENTRY_CHARS}/${EXPECTED_ENTRY_BYTES}`,
  );
}

// The grader hands us MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
const graderOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFilePath = join(graderOutputDir, "entry.txt");

mkdirSync(graderOutputDir, { recursive: true });
writeFileSync(entryFilePath, KOTAGEDE_LINE, "utf8");
// writeFileSync's mode is umask-clipped (664 observed) — pin 0644 explicitly.
chmodSync(entryFilePath, 0o644);

console.log(`wrote ${entryFilePath} (${KOTAGEDE_LINE.length} chars)`);
