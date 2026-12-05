import { prediction } from "./src/prediction.ts";
import { outputDirectoryFromEnv, writeEntry } from "./src/output.ts";

writeEntry(outputDirectoryFromEnv(process.env), prediction);
