<div align="center">

<img src="public/branding/eidolon.svg" alt="OPERATION: EIDOLON — A psychological military thriller" width="100%"/>

# OPERATION: EIDOLON

**V2.0 FINAL RELEASE | THE SIGNAL WAS NEVER MEANT TO REACH YOU.**

A cinematic, narrative-driven, browser-native 3D first-person action thriller.

[![Play now](https://img.shields.io/badge/PLAY_NOW-ENTER_VESPER_CITY-bb9a60?style=for-the-badge)](https://operationeidolon.vercel.app/)
[![Release](https://img.shields.io/badge/RELEASE-v2.2.0-252d37?style=for-the-badge)](https://operationeidolon.vercel.app/)
[![Three.js](https://img.shields.io/badge/THREE.JS-r174-111827?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/VITE-6.4.6-252d37?style=for-the-badge&logo=vite)](https://vite.dev/)

**No installation to play. No engine download. Just your browser.**

**Created by Team MONOLIMO**

<table align="center">
  <tr>
    <td align="center" width="33%"><a href="https://github.com/DSGAMING98"><img src="https://github.com/DSGAMING98.png?size=120" width="80" alt="Prajwal C Pradhan"/></a><br/><b>Prajwal C Pradhan</b><br/><sub><a href="https://github.com/DSGAMING98">@DSGAMING98</a></sub></td>
    <td align="center" width="33%"><a href="https://github.com/namgaydw-tech"><img src="https://github.com/namgaydw-tech.png?size=120" width="80" alt="Namgay D Wangchuk"/></a><br/><b>Namgay D Wangchuk</b><br/><sub><a href="https://github.com/namgaydw-tech">@namgaydw-tech</a></sub></td>
    <td align="center" width="33%"><a href="https://github.com/jagannath1473-ops"><img src="https://github.com/jagannath1473-ops.png?size=120" width="80" alt="MM Jagannath"/></a><br/><b>MM Jagannath</b><br/><sub><a href="https://github.com/jagannath1473-ops">@jagannath1473-ops</a></sub></td>
  </tr>
</table>

[![Repository ID](https://img.shields.io/badge/REPOSITORY_ID-1476219414-252d37?style=flat-square&logo=github)](https://github.com/DSGAMING98/operation-eidolon)

<sub>Story · Game Design · Development · Creative Direction</sub>

</div>

---

## 01 / THE BRIEFING

**Vesper City. 2031.** A lost transmission draws Raven-1 into a city torn apart by an occupation, missing civilians and a classified experiment. The deeper he goes, the less certain he becomes about the orders he has been following.

EIDOLON combines tactical gunplay, cinematic storytelling, environmental exploration and a persistent mission-consequence system in a real-time WebGL world.

> *Every order has a consequence. Every signal has a source.*

## 02 / ENTER THE CAMPAIGN

<div align="center">

[**PLAY OPERATION: EIDOLON**](https://operationeidolon.vercel.app/)

Launch the game directly in a WebGL-capable desktop browser. Choose your difficulty, enter the campaign and follow the in-game mission briefings.

</div>

## 03 / THE EXPERIENCE

- Real-time 3D environments with dynamic lighting, weather and environmental effects.
- First-person gunplay with weapon-specific optics, recoil, reloads, ammunition pickups and melee.
- Tactical enemy awareness, pathfinding, squad alerts and obstacle-aware movement.
- Distinct multi-phase boss encounters with readable attack warnings and vulnerability windows.
- Driveable vehicles, moving street traffic, civilian evacuation and collision-backed interiors.
- Voice-led narrative sequences, subtitles, radio dialogue and mission scoring.
- Persistent checkpoints, linear campaign progression, difficulty selection, remappable controls and tactical minimap navigation.
- An extended playable final chapter with 19 stages, recorded ElevenLabs cinematics, multi-wave combat, archive battle, three final-boss forms, an escape sequence, interactive decision, cinematic epilogue and credits.
- Adaptive rendering resolution and instanced geometry for browser performance.

## 04 / THE DOMINO PROTOCOL

The Cascade System turns a single electrical decision into a persistent chain of consequences. At the hospital's third power circuit, the player chooses whether to connect or isolate the security network.

| Connected | Isolated |
| :-- | :-- |
| Security alarm dispatched | Alarm transmission prevented |
| Reinforcement and lockdown response | Local stabilization and manual override |
| Full medical support | Reduced survivor health and movement speed |
| Standard escort threats | Reduced escort threat roster |

```mermaid
flowchart TD
    P[Restore hospital power] --> Q{Security circuit connected?}
    Q -->|Yes| A[Alarm transmitted]
    A --> B[Reinforcements and ward lockdown]
    B --> C[Defense and medical support]
    Q -->|No| D[Alarm blocked]
    D --> E[Stabilize power and manually unlock ward]
    E --> F[Reduced escort threats and medical support]
    C --> G[Persistent mission consequences]
    F --> G
```

The shared consequence state is consumed by mission progression, security, physical access, medical support and checkpoint persistence. See [the implementation](src/cascade.js), [branch tests](test-cascade.mjs) and [engineering notes](docs/architecture.md).

## 05 / UNDER THE HOOD

| Layer | Technology |
| :-- | :-- |
| Renderer | Three.js r174 / WebGL |
| Runtime | JavaScript ES modules |
| Audio | Web Audio API and authored media |
| Navigation | Bounded A*, obstacle checks and route polylines |
| Physics | Swept collision, collision proxies and raycast queries |
| Persistence | Browser-local checkpoint storage |
| Build | Node.js, Vite 6.4.6 |
| Hosting | Vercel |

```mermaid
flowchart LR
    I[Keyboard / mouse / controller] --> G[Game loop]
    G --> M[Mission director]
    G --> C[Combat and collision]
    G --> N[Navigation and AI]
    M --> P[Persistent consequences]
    P --> S[Local checkpoints]
    C --> R[Three.js renderer]
    N --> R
    M --> A[Audio and cinematics]
```

## 06 / RUN THE SOURCE

Requirements: Node.js 22+ (recommended), npm, an internet connection for dependency and media preparation, and a WebGL-capable desktop browser.

```bash
git clone https://github.com/DSGAMING98/operation-eidolon.git
cd operation-eidolon
npm install
npm run build
npm run preview
```

Open the URL printed by Vite. For development after the preparation/build step, use `npm run dev`.

The repository preserves the production build inputs, including the ordered preparation scripts. The build generates the final chapter modules, stages required media, runs the regression suite and creates `dist/`. Use a fresh checkout before rerunning the preparation pipeline, because it transforms source files in place. Some media is fetched from its configured sources at build time; the live deployment is the quickest way to play.

### Controls

| Input | Action |
| :-- | :-- |
| W / A / S / D | Move / steer |
| Mouse | Look |
| Left mouse | Fire |
| Right mouse | Aim |
| R | Reload |
| E | Interact |
| Shift | Sprint |
| Space | Jump |
| H | Bandage |
| Q | Take cover |
| T | Circuit selection where available |
| M | Mission briefing in campaign chapters |
| Esc | Pause / release pointer |

Check the in-game controls menu for chapter-specific actions and bindings.

## 07 / ENGINEERING AND VERIFICATION

The v2.0 production build completed successfully, including all 18 configured regression test scripts. The checks cover checkpoint schemas, mission predicates, navigation, collision, vehicle movement, weapon handling, boss phases, the Domino consequence state and other gameplay rules.

```bash
# Run after the preparation step
npm test
```

| Document | Contents |
| :-- | :-- |
| [Architecture](docs/architecture.md) | Game systems and data flow |
| [Algorithms](docs/algorithms.md) | Navigation, collision and combat |
| [Mathematics](docs/mathematics.md) | Underlying models |
| [Verification](docs/verification.md) | Test evidence and scope |
| [Reference implementation](reference/README.md) | Isolated engineering examples |

The live release is deployed at the official game website and its entry point has been verified to return HTTP 200. Automated rule checks are not a substitute for an uninterrupted interactive playthrough.

## 08 / SOURCE MAP

```text
operation-eidolon/
├── index.html                 # Prologue entry
├── chapter1.html              # Campaign entry template
├── src/                       # Game runtime and shared systems
├── *-build.mjs                # Ordered production preparation
├── test*.mjs                  # Regression suite
├── docs/                      # Engineering documentation
├── reference/                 # Isolated algorithm examples
├── package.json                # Dependencies and commands
└── vite.config.js              # Build configuration
```

## 09 / CREDITS & COPYRIGHT

The EIDOLON project team: **Prajwal C Pradhan · Namgay D Wangchuk · MM Jagannath**.

Original story, screenplay, narrative, characters, game design, development and creative direction are credited to the project team. GitHub's [contribution history](https://github.com/DSGAMING98/operation-eidolon/graphs/contributors) records individual repository contributions.

**© 2026 EIDOLON creators. All rights reserved in original contributions.** See [rights notice](LICENSE) and [third-party notices](THIRD-PARTY-NOTICES.txt). Third-party software and media retain their respective licenses.

Built with Three.js, Vite, AI-assisted development and third-party media. This project incorporates an earlier prototype; event-period engineering changes and prior work should be identified according to the event's submission rules.

### Repository details

| Field | Value |
| :-- | :-- |
| Repository | [DSGAMING98/operation-eidolon](https://github.com/DSGAMING98/operation-eidolon) |
| Repository ID | `1476219414` |
| Default branch | `main` |
| Live game | [operationeidolon.vercel.app](https://operationeidolon.vercel.app/) |

---

<div align="center">

**END OF TRANSMISSION.**

[**ENTER VESPER CITY →**](https://operationeidolon.vercel.app/)

</div>
