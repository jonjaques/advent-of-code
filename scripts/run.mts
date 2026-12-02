// Run a day: `bun day [year] [day] [--sample]` (defaults to today's date).
import { spawnSync } from "node:child_process";
import FS from "node:fs";
import Path from "node:path";

const now = new Date();
const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith("--"));
const flags = args.filter((a) => a.startsWith("--"));
const year = positional[0] ?? String(now.getFullYear());
const day = String(positional[1] ?? now.getDate()).padStart(2, "0");
const file = Path.join(import.meta.dirname, "..", year, `day-${day}`, "solution.mts");

if (!FS.existsSync(file)) {
  console.error(`No solution at ${Path.relative(process.cwd(), file)}. Try: bun new ${year} ${Number(day)}`);
  process.exit(1);
}

const result = spawnSync(process.execPath, [file, ...flags], { stdio: "inherit" });
process.exit(result.status ?? 1);
