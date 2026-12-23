// Cat crime scene, told without a single word.
// Three silent panels: temptation, contact, and the innocent face
// that has never done anything wrong in its entire life.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const panels: string[][] = [
  [
    "  /\\_/\\        ____",
    " ( 0.0 )      |    |)",
    "  > ^ <       |____|",
    " _______________|_____",
  ],
  [
    "  /\\_/\\     ___",
    " ( 0.0 )---/   \\",
    "  > ^ <    |___|)",
    " _____________|_______",
  ],
  [
    "   ___             *  .  *",
    "  /\\_/\\        __/____",
    " ( -.- )      |______)  ~ ~ ~",
    "  > ^ <    ~ ~ ~ ~ ~ ~ ~",
    " ___________________________",
    "   .  0     0        .   0",
  ],
];

function render(frames: string[][]): string {
  const rule = "+" + "-".repeat(31) + "+";
  return frames
    .map((frame) => [rule, ...frame.map((row) => "| " + row.padEnd(29) + "|"), rule].join("\n"))
    .join("\n");
}

function check(scene: string): string {
  if (/[A-Za-z]/.test(scene)) throw new Error("wordless means wordless: no letters allowed");
  if (!scene.includes("/\\_/\\")) throw new Error("the cat must attend its own crime scene");
  if ((scene.match(/\+-+\+/g) ?? []).length !== 6) throw new Error("three panels, no more, no less");
  if (!scene.includes("___")) throw new Error("the halo of innocence is mandatory");
  if (!scene.includes("~ ~ ~")) throw new Error("show the spill, silently");
  return scene;
}

const scene = check(render(panels));
const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), scene + "\n", "utf8");
console.log(scene);
