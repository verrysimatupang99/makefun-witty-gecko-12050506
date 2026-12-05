import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { assertValidEntry } from "./gate.ts";

export function outputDirectoryFromEnv(env: NodeJS.ProcessEnv): string {
  return env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function writeEntry(outputDirectory: string, text: string): string {
  assertValidEntry(text);
  mkdirSync(outputDirectory, { recursive: true });

  const path = join(outputDirectory, "entry.txt");
  writeFileSync(path, text, { encoding: "utf8", flag: "w" });
  return path;
}
