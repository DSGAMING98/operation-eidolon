# System architecture

## Runtime boundaries

The browser hosts the game simulation, rendering, audio, user input and campaign state. The static build is distributed through a web host. No backend is required for the single-player simulation.

```mermaid
flowchart TD
    I[Keyboard / mouse / controller] --> C[Input and movement controller]
    C --> S[Gameplay simulation]
    S <--> P[Collision and world geometry]
    S <--> N[Navigation and enemy behavior]
    S <--> M[Mission state machine]
    S --> R[Three.js / WebGL renderer]
    S --> A[Web Audio mixer]
    M --> H[HUD and dialogue]
    M <--> L[Browser checkpoint storage]
    B[Vite static build] --> D[Web host]
    D --> I
```

## Modules

| Layer | Responsibility |
|---|---|
| Input | Key bindings, pointer lock, movement and aim |
| Simulation | Frame update, combat events, vehicle motion and actor state |
| World | Geometry, collision proxies, environmental effects and spatial queries |
| Navigation | Local grid search, path smoothing and obstacle-aware movement |
| Mission | Objective transitions, encounter triggers and checkpoint restoration |
| Presentation | First-person model, animation, subtitles, minimap and context prompts |
| Audio | Weapon audio, dialogue, music and ambient layers |
| Storage | Versioned localStorage checkpoints and settings |
| Build | Vite asset bundling and static deployment |

## Frame update

A frame samples input, advances simulation using a bounded delta time, resolves movement against collision geometry, updates actors and mission conditions, then renders the scene. UI and audio read the resulting state rather than deciding progression.

## Design constraints

The reference architecture targets a desktop browser. Rendering quality and geometry density must be balanced against draw calls, memory and frame time. Repeated static meshes can be instanced; collision proxies must remain available even when their visual meshes are batched.

The project uses procedural geometry and layered audio. It is not a full rigid-body physics or photorealistic engine. This document describes selected technical systems, not a release-readiness assessment.
