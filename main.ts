// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const DIAGNOSIS =
  "Diagnosis: chronic tab-hoarding with acute reply-all anxiety — prognosis: one more Monday meeting from a full system meltdown.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), DIAGNOSIS, "utf8");
console.log(DIAGNOSIS);
