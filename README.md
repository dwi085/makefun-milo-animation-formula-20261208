# Scene-Locked: The Milo Animation Formula

[![make.fun](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/dwi085/makefun-milo-animation-formula-20261208/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/dwi085/makefun-milo-animation-formula-20261208/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A make.fun bounty entry for **Scene-Locked: The Milo Animation Formula** — one deterministic formula (996 characters) for producing a scene-locked AI animation of the story *Milo the Orange Cat and the Rain Lantern*.

## What it does

`main.ts` (Node 22+) writes a single formula text to `/output/entry.txt`. The formula packs, in under 1000 characters:

- **Prompt template** — the Milo Animation Formula, ready to paste into an AI video workflow.
- **Character lock** — Milo's design (ginger tabby, amber eyes, torn left ear, red scarf) described identically in every scene, so the same cat appears in every shot with no drift.
- **Sound lock** — steady rain ambience + low lantern hum carried scene to scene, soft piano, no dialogue.
- **Workflow + tool chain with settings** — Midjourney v6 keyframes (`--ar 16:9 --style raw`, seed 42), Runway Gen-4 animation (5s/shot, slow push-in), CapCut edit (cross-dissolve, teal-orange grade).
- **Scene-by-scene application** — six scenes, from Milo sheltering under an awning in the rain to him sleeping beside the lantern in its warm glow.

## Run

```sh
node main.ts
# writes /output/entry.txt (996 chars, UTF-8)
```

Deterministic: two runs produce byte-identical output. No network access, no arguments, exits 0.

## License

MIT — see [LICENSE](LICENSE).
