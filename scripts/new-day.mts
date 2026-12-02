// Scaffold a day: `bun new [year] [day]` (defaults to today's date).
import FS from "node:fs";
import Path from "node:path";

const now = new Date();
const year = Number(process.argv[2] ?? now.getFullYear());
const day = Number(process.argv[3] ?? now.getDate());
const dir = Path.join(import.meta.dirname, "..", String(year), `day-${String(day).padStart(2, "0")}`);
const file = Path.join(dir, "solution.mts");

if (FS.existsSync(file)) {
  console.log(`Already exists: ${Path.relative(process.cwd(), file)}`);
  process.exit(0);
}

const template = `import FS from "node:fs";
import Path from "node:path";

const sampleInput = \`
\`.trim();

const useSample = process.argv.includes("--sample");
const input = useSample
  ? sampleInput
  : FS.readFileSync(Path.join(import.meta.dirname, "input.txt"), "utf-8").trim();

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));

function part1(input: string) {
  const lines = input.split("\\n");
  return lines.length;
}

function part2(input: string) {
  return 0;
}
`;

FS.mkdirSync(dir, { recursive: true });
FS.writeFileSync(file, template);
FS.writeFileSync(Path.join(dir, "input.txt"), "");
console.log(`Created ${Path.relative(process.cwd(), dir)}/ (solution.mts, input.txt)`);
