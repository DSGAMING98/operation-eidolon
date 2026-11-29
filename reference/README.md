# Reference code

Small standalone excerpts of the existing game's simulation logic, organized for technical review. This is not the complete game runtime.

- geometry.mjs: horizontal collision, distance and segment clearance.
- navigation.mjs: bounded local A* and line-of-travel smoothing.
- inventory.mjs: per-weapon state preservation.
- checks.mjs: isolated regression checks.

Run `node reference/checks.mjs` (Node.js 20+). No package dependencies. These routines come from the earlier prototype and are included for explanation, not as evidence that the full project was authored during this commit.
