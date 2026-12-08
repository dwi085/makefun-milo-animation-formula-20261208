// Scene-Locked: The Milo Animation Formula
// Deterministic generator: writes one formula text (1-1000 UTF-8 chars)
// to /output/entry.txt. No network, no randomness, no arguments.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = [
  "MILO FORMULA — scene-locked animation prompt for 'Milo the Orange Cat and the Rain Lantern'.",
  "[CHARACTER LOCK] Milo: ginger tabby, amber eyes, torn left ear, red scarf; identical design, proportions and palette in EVERY shot — copy this line into each scene prompt verbatim.",
  "[SOUND LOCK] Steady rain ambience + low lantern hum in every scene; soft piano; no dialogue, one gentle narrator line per scene.",
  "[WORKFLOW] 1) Write 6 one-sentence scenes. 2) Keyframes: Midjourney v6, --ar 16:9 --style raw, seed 42, same character reference. 3) Animate: Runway Gen-4, 5s per shot, slow push-in. 4) Edit: CapCut, cross-dissolve, teal-orange grade.",
  "[SCENES] 1) Milo shelters under an awning in the rain. 2) He finds a glowing paper lantern. 3) Its light guides him home. 4) He shares the light with a lost kitten. 5) Rain stops; lantern dims. 6) Milo sleeps beside it, warm glow.",
  "[CHECK] Same cat, same scarf, same hum, warm-vs-cool light in every frame; 24mm, f/2.8, golden lantern light against blue rain.",
].join(" ");

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to /output/entry.txt`);
