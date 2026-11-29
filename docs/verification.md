# Verification notes

The reference checks cover thin-wall movement, blocked direct segments, obstacle detours, segment clearance and separate weapon inventory retention. Run from repository root:

```sh
node reference/checks.mjs
```

The check logic was executed while preparing this snapshot. The included Node entrypoint has not been exercised through GitHub Actions.

Integration acceptance remains separate: validate all mission transitions, collision coverage, enemy behavior, boss attack responsiveness, audio playback, vehicle controls, checkpoint restoration and frame rate on the actual demonstration device. Do not treat these unit checks as a full campaign playthrough.

## Provenance

The reference routines are extracted from or adapted from the existing AI-assisted prototype. These notes and the isolated reference check entrypoint are prepared for the documentation snapshot. The full game uses additional runtime files and media with separate attribution requirements.
