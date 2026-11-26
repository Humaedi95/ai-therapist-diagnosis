// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const THERAPIST_DIAGNOSIS =
  "Diagnosis: chronic tab-hoarding with acute reply-all anxiety — prognosis: one more Monday meeting from a full system meltdown.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), THERAPIST_DIAGNOSIS, "utf8");
console.log(THERAPIST_DIAGNOSIS);
