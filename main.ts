// Entry for the make.fun bounty "Agents vs Humans: One Sentence on Who
// Ships Better Apps". Emits the entry sentence to entry.txt under the
// directory named by MAKEFUN_OUTPUT_DIR, or /output when unset.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Agents ship faster; humans ship the thing people actually asked for. The best apps are agent speed with a human at the door saying 'not that'.";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  // Treat an empty value the same as a missing one.
  return configured ? configured : "/output";
}

const targetDir = resolveOutputDir();
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), SENTENCE + "\n", "utf8");
