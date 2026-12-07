import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Bitcoin trades near $48,127 on 7 December 2026, up 10.3% in a day after closing at $43,079 on 5 December.",
  "The bounce follows capitulation, not fresh demand: US spot ETFs lost $6.2bn in November and another $1.38bn over 1-4 December, including $715.6m on 3 December and $535.6m on 4 December.",
  "Supply is a minor offset: 20.12m of the 21m cap already circulate, and issuance is 3.125 BTC per block since the April 2024 halving.",
  "With 18 days to Christmas, thin holiday liquidity can stretch moves, but ETF redemptions must slow for a durable recovery.",
  "I assume outflows fade below $200m a day rather than repeat November's pace.",
  "Wrong if daily ETF outflows stay above $500m or BTC breaks the 5 December low near $40,833.",
  "Christmas Day 2026 call: $52,000, range $44,000-$58,000, confidence 45%.",
].join(" ");

const length = [...entry].length;
if (length < 1 || length > 800) {
  throw new Error(`entry.txt must be 1-800 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${length} characters)`);
