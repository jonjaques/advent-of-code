import FS from "node:fs";
import Path from "node:path";

var sampleInput = `
#.#.#
.....
#.#.#
.....
#.#.#
`.trim();

sampleInput = `
.#...
....#
.....
#....
...#.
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

type Matrix = (0 | 1)[][];
type Vec2 = [number, number];
type Square = [Vec2, Vec2, Vec2, Vec2];

function part1(input: string) {
  const map = buildMatrix(input);
  const squares: Square[] = [];

  for (let y = 0; y < map[0]!.length; y++) {
    // every pair of trees on this row is the potential top of a square
    for (const [x1, x2] of findPairs(map, y)) {
      if (isSquare(map, x1, x2, y)) {
        const yBelow = y + (x2 - x1);
        squares.push([
          [x1, y],
          [x2, y],
          [x2, yBelow],
          [x1, yBelow],
        ]);
      }
    }
  }

  return squares.length;
}

function part2(input: string) {
  const map = buildMatrix(input);
  const trees = findTrees(map);
  const squares: Square[] = [];

  // any two trees can be one side of a square, so try every ordered pair
  for (const p1 of trees) {
    for (const p2 of trees) {
      const square = findRotatedSquare(map, p1, p2);
      if (square && isSmallestCorner(p1, square)) {
        squares.push(square);
      }
    }
  }

  return squares.length;
}

function findRotatedSquare(
  matrix: Matrix,
  [x1, y1]: Vec2,
  [x2, y2]: Vec2,
): Square | undefined {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (dx === 0 && dy === 0) {
    return undefined;
  }
  const p3: Vec2 = [x2 - dy, y2 + dx];
  const p4: Vec2 = [x1 - dy, y1 + dx];
  if (isCoordTree(matrix, ...p3) && isCoordTree(matrix, ...p4)) {
    return [[x1, y1], [x2, y2], p3, p4];
  }
  return undefined;
}

function isSmallestCorner([x, y]: Vec2, square: Square) {
  return square.every(([cx, cy]) => x < cx || (x === cx && y <= cy));
}

function findTrees(matrix: Matrix) {
  const trees: Vec2[] = [];
  for (let y = 0; y < matrix[0]!.length; y++) {
    trees.push(...findAdjacent(matrix, y));
  }
  return trees;
}

function isSquare(matrix: Matrix, x1: number, x2: number, y: number) {
  const yBelow = y + (x2 - x1);
  return isPair(matrix, x1, x2, y) && isPair(matrix, x1, x2, yBelow);
}

function isPair(matrix: Matrix, x1: number, x2: number, y: number) {
  return isCoordTree(matrix, x1, y) && isCoordTree(matrix, x2, y);
}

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
