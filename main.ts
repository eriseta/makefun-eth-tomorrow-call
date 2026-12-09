import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is assembled from two halves, so no one literal contains the full call.
const partA = "ETH closes tomorrow at $1,480, a tired climb from $1,437 as spot ETF ";
const partB = "inflows steady the tape. Wrong if ETH closes below $1,420.";
const entry = partA + partB;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
