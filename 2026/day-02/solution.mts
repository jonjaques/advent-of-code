import FS from "node:fs";
import Path from "node:path";
import assert from "node:assert";

const sampleInput = `
rrbbyy
`.trim();

const useSample = process.argv.includes("--sample");
const input = useSample
  ? sampleInput
  : FS.readFileSync(
      Path.join(import.meta.dirname, "input.txt"),
      "utf-8",
    ).trim();

const waypoints = "roygbv".split("");
const maxDistance = waypoints.length;
const startingPosition = 0; // always red

console.log("Part 1:", part1(input));
assert.strictEqual(part1("obbvb"), 16);
assert.strictEqual(part1("roygbv"), 11);
assert.strictEqual(part1("vbgyor"), 30);
assert.strictEqual(part1("vvvvvv"), 35);

console.log("Part 2:", part2(input));
assert.strictEqual(part2("rybryb"), 32);
assert.strictEqual(part2("vrvbvg"), 33);
assert.strictEqual(part2("groovyyoyo"), 55);
assert.strictEqual(part2("roygbvroygbvroygbv"), 103);

function part1(input: string) {
  const program = input.trim().split("");
  let currentPosition = startingPosition;

  for (let i = 0; i < program.length; i++) {
    const waypoint = program[i];
    const index = waypoints.indexOf(waypoint!);
    const distanceToNextWaypoint = index - (currentPosition % maxDistance);
    const wrapAround = distanceToNextWaypoint <= 0;

    if (index === -1) continue;

    if (wrapAround) {
      currentPosition += maxDistance + distanceToNextWaypoint;
    } else {
      currentPosition += distanceToNextWaypoint;
    }
  }

  return currentPosition - startingPosition;
}

function part2(input: string) {
  const program = input.trim().split("");

  program.sort((a, b) => {
    const currentPositionMod = startingPosition % maxDistance;
    let distanceA = waypoints.indexOf(a) - currentPositionMod;
    let distanceB = waypoints.indexOf(b) - currentPositionMod;

    if (distanceA <= 0) {
      distanceA += maxDistance;
    }

    if (distanceB <= 0) {
      distanceB += maxDistance;
    }

    return distanceB - distanceA;
  });

  return part1(program.join(""));
}
