import FS from "node:fs";
import Path from "node:path";

const sampleInput = `
#.#.#
.....
#.#.#
.....
#.#.#
`.trim();

// const sampleInput = `
// .#...
// ....#
// .....
// #....
// ...#.
// `.trim();

const useSample = process.argv.includes("--sample");
const input = useSample
  ? sampleInput
  : FS.readFileSync(
      Path.join(import.meta.dirname, "input.txt"),
      "utf-8",
    ).trim();

console.log("Part 1:", part1(input));
console.log("Part 2:", part2(input));

type Matrix = (0 | 1)[][];
type Vec2 = [number, number];
type Square = [number, number, number, number];

function part1(input: string) {
  const map = buildMatrix(input);
  const squares: Square[] = [];
  for (let y = 0; y < map[0]!.length; y++) {
    // every pair of trees on this row is the potential top of a square
    for (const [x1, x2] of findPairs(map, y)) {
      if (isSquare(map, x1, x2, y)) {
        squares.push([x1, y, x2, y + (x2 - x1)]);
      }
    }
  }
  return squares.length;
}

function part2(input: string) {
  return 0;
}

function isSquare(matrix: Matrix, x1: number, x2: number, y: number) {
  const yBelow = y + (x2 - x1);
  return isPair(matrix, x1, x2, y) && isPair(matrix, x1, x2, yBelow);
}

// a pair is two trees on the same row at x1 and x2
function isPair(matrix: Matrix, x1: number, x2: number, y: number) {
  return isCoordTree(matrix, x1, y) && isCoordTree(matrix, x2, y);
}

// every combination of two trees on row y, left to right
// e.g. trees at x=0, 2, 4 give [0, 2], [0, 4], [2, 4]
function findPairs(matrix: Matrix, y: number) {
  const trees = findAdjacent(matrix, y);
  const pairs: Vec2[] = [];
  for (let i = 0; i < trees.length - 1; i++) {
    for (let j = i + 1; j < trees.length; j++) {
      let x1 = trees[i]![0];
      let x2 = trees[j]![0];
      pairs.push([x1, x2]);
    }
  }
  return pairs;
}

function findAdjacent(matrix: Matrix, y: number) {
  const adjacent: Vec2[] = [];
  for (let x = 0; x < matrix.length; x++) {
    if (isCoordTree(matrix, x, y)) {
      adjacent.push([x, y]);
    }
  }
  return adjacent;
}

function isCoordTree(matrix: Matrix, x: number, y: number) {
  if (x < 0 || y < 0 || x >= matrix.length || y >= matrix[x]!.length) {
    return false;
  }
  return matrix[x]![y] === 1;
}

function buildMatrix(input: string): Matrix {
  return input
    .trim()
    .split("\n")
    .map((line) =>
      line
        .trim()
        .split("")
        .map((char) => (char === "#" ? 1 : 0)),
    );
}
