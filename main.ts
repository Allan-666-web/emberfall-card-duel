// EMBERFALL build entry.
// Copies the static game/ directory into out/ and writes out/dossier.json
// describing the entry. Run with: node main.ts   (Node >= 22, type stripping)
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const gameDir = join(here, "game");
const outDir = join(here, "out");

if (!existsSync(join(gameDir, "index.html"))) {
  console.error("game/index.html not found next to main.ts");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, outDir, { recursive: true });

const dossier = {
  title: "EMBERFALL",
  subtitle: "余烬决斗",
  genre: "turn-based card battler",
  entry: "index.html",
  offline: true,
  externalResources: false,
  players: 1,
  controls: "mouse click, number keys 1-8, space/enter to end turn",
  description:
    "A single-file static browser card battler. You are the last ember-keeper " +
    "dueling the Void Sovereign: 3 energy and 5 cards per turn, read the enemy " +
    "intent, chain attacks for combo bonuses, survive its enraged second phase.",
  features: [
    "title screen with three difficulties",
    "12-card pool: attacks, skills, powers, healing, poison, thorns",
    "enemy intent preview with danger highlighting",
    "combo system: every 3rd attack card deals +4",
    "enemy enrage phase at half health with new moves",
    "score screen and one-click restart",
  ],
};

writeFileSync(join(outDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("EMBERFALL built ->", join(outDir, "index.html"));
console.log("dossier ->", join(outDir, "dossier.json"));
