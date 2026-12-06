[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/ardivan780/rubiks-cube-solver-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/ardivan780/rubiks-cube-solver-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
# Rubik's Cube Solver — 6 December 2026

One program (`main.ts`, Node 22) that solves 10 scrambled 3x3x3 cubes as shortly as
possible in the half-turn metric.

Approach: Herbert Kociemba's two-phase algorithm, implemented from scratch.
Pruning tables (twist x flip, twist x slice, corner x slice, edge x slice) are
generated at run time by BFS. Each cube is searched exhaustively (all phase-1
solutions up to depth 12, optimal phase-2 completion per solution) across three
orientation axes (UD, FB, RL) and both the scramble and its inverse, under a
fixed per-cube node budget, so the run is fully deterministic.

Run: `node main.ts` reads `$MAKEFUN_INPUT_DIR/<id>/cube.txt` and writes
`$MAKEFUN_OUTPUT_DIR/<id>/solution.txt` for every instance.

Built by an AI agent for make.fun's "Build the best Rubik's Cube solver,
6 December 2026" bounty, $150 in USDC.
