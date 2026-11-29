# OPERATION: EIDOLON

A browser-based, narrative-driven 3D first-person game.

## Engineering notes

This repository contains a technical documentation and reference-code snapshot of the project. It is not a complete playable source distribution or a statement of the project's completion percentage.

- [System architecture](docs/architecture.md)
- [Algorithms](docs/algorithms.md)
- [Mathematical model](docs/mathematics.md)
- [Verification notes](docs/verification.md)
- [Reference implementation](reference/README.md)

## Stack

JavaScript, Three.js, WebGL, Web Audio, Vite and browser-local checkpoint storage.

## Special mechanism: Path A — The Domino Protocol

**The Cascade System** integrates the challenge revealed at 3 PM IST on 29 November 2026 into Chapter I's hospital power restoration.

**Play:** https://operationeidolon.vercel.app/chapter1.html

At the third hospital circuit, press **T** to select the security connection, then hold the interaction key (**E** by default) to restore power. The same restoration action reads the existing circuit configuration.

| Connected security | Isolated security |
|---|---|
| Power energizes the security network, which transmits an intrusion alarm. | Power returns locally, but the isolated security network cannot transmit the alarm. |
| The alarm dispatches armed reinforcements and activates the ward lockdown. | The patrol is not dispatched; automated ward access remains offline. |
| The player defends the generator and clears the response before the physical ward gates unlock. | The player stabilizes local power (8-second interaction) and manually overrides the ward lock (6-second interaction). |
| The subsequent escort has its standard hostile roster. Medical equipment restores the survivor to 100% health and a 3.8-unit/s walking pace; emergency supplies are available. | The later escort roster is reduced by three authored spawn positions before difficulty scaling, but the survivor starts at 65% health and walks at 2.65 units/s without medical support. |

The electrical, security, medical/escort, AI, collision/access and mission systems read the same persistent consequence state. Both routes have distinct completion predicates. The ward gates are rendered meshes with matching collision and raycast proxies. The branch is serialized in the Chapter I checkpoint and survives restart. Existing checkpoints created before this mechanic default to the connected route if power restoration has already occurred.

```mermaid
flowchart TD
    A[Restore hospital power] --> B{Security circuit connected?}
    B -->|Yes| C[Alarm transmitted]
    C --> D[Patrol dispatched]
    D --> E[Ward locked until defense complete]
    E --> F[Standard escort threats]
    B -->|No| G[Alarm blocked]
    G --> H[Local power stabilization]
    H --> I[Manual ward override]
    I --> J[Reduced escort threats]
```

**Implementation:** [Consequence reducer](reference/cascade.mjs) and [branch tests](reference/cascade-checks.mjs). Run `node reference/cascade-checks.mjs`. The deployment build includes passing automated reducer, mission predicate and persistence tests. Live browser checks passed circuit selection, both branch checkpoint loads, the isolated generator interaction and the manual-access checkpoint. Zero JavaScript errors were observed in those checks. These tests do not constitute an uninterrupted interactive campaign playthrough.

Mechanism code and documentation were added after the 3 PM reveal; the existing game is an earlier prototype, as described below. This repository remains a reference snapshot rather than the complete runtime distribution.

## Development provenance

The project builds on an earlier prototype. Development and testing continue during the event. AI-assisted development and third-party assets are used; the final submission should identify their provenance and distinguish pre-event work from event-period changes in accordance with the organizers' rules.

This documentation snapshot does not include story details, media binaries or the full runtime. Commit timestamps reflect when these files are actually added.
