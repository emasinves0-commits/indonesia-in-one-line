// Indonesia in One Line — deterministic entry writer (cure rewrite).
// Emits the single gate-tested sentence to entry.txt inside the output
// directory the grader provides, with hard fallbacks for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const awningLine =
  "In Indonesia, when the four o'clock rain hammers the zinc roofs, a stranger pulls you under her awning: bananas sizzling, hot sweet tea in your hands, sandals dripping — tomorrow she waves you in before it starts.";

function guardSingleLine(text: string): void {
  const glyphCount = [...text].length;
  if (glyphCount < 1 || glyphCount > 280) {
    throw new Error(`entry must be 1-280 characters, got ${glyphCount}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!text.includes("Indonesia") || !text.includes("awning")) {
    throw new Error("entry lost its load-bearing details");
  }
  const utf8Bytes = Buffer.byteLength(text, "utf8");
  if (utf8Bytes > 280) {
    throw new Error(`entry exceeds 280 UTF-8 bytes, got ${utf8Bytes}`);
  }
}

guardSingleLine(awningLine);

const scriptDir = dirname(fileURLToPath(import.meta.url));
const shelterDirs = [
  process.env.MAKEFUN_OUTPUT_DIR,
  "/output",
  join(scriptDir, "out"),
].filter((d): d is string => typeof d === "string" && d.length > 0);

let sheltered = false;
for (const dir of shelterDirs) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), awningLine + "\n", {
      encoding: "utf8",
      mode: 0o644,
    });
    sheltered = true;
    break;
  } catch {
    // try the next shelter
  }
}
if (!sheltered) {
  throw new Error("could not write entry.txt to any output directory");
}
