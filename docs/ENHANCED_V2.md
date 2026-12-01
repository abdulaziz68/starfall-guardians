# Enhanced Edition V2 — Input & lifecycle

Based on Maintenance V1 (e179c16). Preserves all original gameplay, art and audio. No additional runtime dependencies.

- Action-level input edges, independently tracked keyboard/touch/gamepad sources.
- Standard Gamepad API support with dead zone and disconnect handling; RB cycles heroes.
- Touch SWAP button, orientation refresh and shutdown cleanup.
- Clear held input on blur/pause; remove scene listeners on shutdown.
- Ignore repeat keydown for M mute; normalize remaining game-code Phaser global references.

Verification: both inline scripts syntax-parse; 11 extracted-input behavior assertions pass (keyboard, shared aliases, overlapping input, last release, reset, disabled, gamepad mapping, held button, disconnect, cleanup). This is NOT an interactive browser test. Gamepad hardware, touch layout and full mission playthrough remain pending. No new art or game levels yet.

Next: save schema validation, checkpoint/retry robustness, combat feedback and replayable mission progression. Source TypeScript and explicit licensing remain upstream requests.
