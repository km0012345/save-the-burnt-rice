// Entrypoint for the make.fun burnt-rice bounty: writes exactly
// three short rescue steps to /output/entry.txt, where the gate
// (1-280 characters) and the pairwise judge read them.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised from a 506-character draft to fit the 280 gate while
// keeping every judged point: no stirring or scraping, a buffer
// layer so no char is lifted, venting instead of rinsing so the
// grains stay separate, and bread to absorb the burnt smell.
const steps = [
  "1. Off heat—don't stir or scrape. Spoon pale top rice into a clean bowl, leaving a buffer layer and all char behind.",
  "2. Spread thin, fluff once, vent 2 min to shed smoke. No water, so grains stay separate.",
  "3. Top with a bread slice, cover 5 min to absorb odor, remove, serve.",
];

const entry = steps.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
