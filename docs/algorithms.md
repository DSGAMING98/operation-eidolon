# Algorithms

## Collision-safe movement

Objects are represented by axis-aligned footprints in the horizontal XZ plane. Movement is subdivided into short steps; each axis is tested separately against expanded obstacle bounds. This avoids tunneling through thin walls and permits sliding along surfaces. It is a conservative 2D approximation, not a general 3D rigid-body solver.

## Enemy navigation

A local A* search runs on a bounded grid. Blocked cells are excluded with an agent clearance radius; diagonal moves are rejected when either adjacent orthogonal cell is blocked. The cost combines accumulated path length and a Euclidean heuristic. A segment-clearance test removes unnecessary waypoints after search.

The runtime combines navigation with line-of-sight checks, last-seen positions, nearby actor awareness, cover selection and movement separation. A bounded search budget prevents an unbounded search in a frame; a failed search does not prove the goal is unreachable globally.

## Campaign progression

A finite-state machine associates an objective with its completion predicate. Reach, interaction, combat, defense, escort and vehicle states use different conditions. An objective advances only once its predicate is satisfied. Checkpoints store a versioned stage index and relevant gameplay values.

## Combat and animation

Weapon selection maintains separate magazine and reserve counts. Ray intersection resolves hits against world obstacles and actor hitboxes. The first-person view model uses time-dependent interpolation, recoil decay, reload progress and movement sway. Encounter logic is distinct from the rendering rig.

## Encounter behavior

Special encounters use explicit timed attack, recovery and vulnerability states. Damage is constrained by the active state and a bounded per-window budget, avoiding immediate defeat from multiple simultaneous hit events. This is a scripted gameplay state machine, not a learned model.

## Complexity notes

For a grid with V cells and E edges, a heap-based A* implementation has typical worst-case O((V+E) log V) queue operations. The reference uses a simple linear minimum scan, so its worst-case queue cost is higher (up to quadratic in explored entries); runtime bounds and obstacle checks also affect cost. No benchmark claims are made here.
