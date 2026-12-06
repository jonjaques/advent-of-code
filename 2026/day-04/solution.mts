import FS from "node:fs";
import Path from "node:path";
import { strictEqual } from "node:assert";

const sampleInput = `
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`.trim();

const sampleInput2 = `
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`.trim();

const UNKNOWN = "?";

const useSample = process.argv.includes("--sample");
const input = useSample
  ? sampleInput
  : FS.readFileSync(
      Path.join(import.meta.dirname, "input.txt"),
      "utf-8",
    ).trim();

console.log("Part 1:", part1(input));
strictEqual(part1(sampleInput), 16);
console.log("Part 2:", part2(input));
strictEqual(part2(sampleInput), 29);
strictEqual(part2(sampleInput2), 16);

type Color = "r" | "o" | "y" | "g" | "b" | "v";
type Cell = Color | "?";
type Barcode = Cell[];

function part1(input: string) {
  return parseBarcodes(input).map(fewestInstructions).reduce(sum, 0);
}

function part2(input: string) {
  return part1(input.replace(/\n/g, ""));
}

function parseBarcodes(input: string): Barcode[] {
  return input.split("\n").map((line) => [...line.trim()] as Barcode);
}

function fewestInstructions(barcode: Barcode): number {
  for (let length = 1; length < barcode.length; length++) {
    if (iterateCode(barcode, length)) {
      return length;
    }
  }

  return Math.max(barcode.length, 1);
}

function iterateCode(barcode: Barcode, loopLength: number): boolean {
  const instructions = new Map<number, Color>();

  // Try to assign each known color to a slot in the loop.
  // If a slot already has a different color, return false.
  for (const [position, cell] of barcode.entries()) {
    if (cell === UNKNOWN) {
      continue;
    }

    const slot = position % loopLength;
    const assigned = instructions.get(slot);

    if (!assigned) {
      instructions.set(slot, cell);
    }
    // if the slot doesn't match, this loop length cannot print the barcode
    else if (assigned !== cell) {
      return false;
    }
  }

  // if we reach this point, all known colors fit into the loop, so it works
  return true;
}

function sum(a: number, b: number) {
  return a + b;
}
