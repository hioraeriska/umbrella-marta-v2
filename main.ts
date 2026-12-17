import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I served Marta a 7:15 eviction for shaking me dry over her $4 shoes; now I rent her hallway to her coat for $18 a night. Marta's outside.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error("entry must be a single line of 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
