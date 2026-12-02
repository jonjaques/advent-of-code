import FS from "node:fs";
import Path from "node:path";

const sampleInput = `
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`.trim();

const useSample = process.argv.includes("--sample");
const input = useSample
  ? sampleInput
  : FS.readFileSync(
      Path.join(import.meta.dirname, "input.txt"),
      "utf-8",
    ).trim();

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));

function part1(input: string) {
  const counts = countOccurrences(input);
  const top3 = counts.slice(0, 3);
  const product = top3.reduce((a, b) => a * b, 1);
  return product;
}

function part2(input: string) {
  const counts = countOccurrences(input);
  const bottom3 = counts.slice(-3);
  const product = bottom3.reduce((a, b) => a * b, 1);
  return product;
}

function countOccurrences(input: string) {
  const ids = input.split("\n").map((x) => Number(x.trim()));
  const uniqueIds = new Set(ids);

  const counts = Array.from(uniqueIds).reduce(
    (acc, id) => {
      acc[id] = ids.filter((x) => x === id).length;
      return acc;
    },
    {} as Record<number, number>,
  );

  return Array.from(uniqueIds).sort((a, b) => {
    return (counts[b] ?? 0) - (counts[a] ?? 0);
  });
}
