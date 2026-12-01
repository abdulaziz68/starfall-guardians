# STARFALL GUARDIANS — Dead Moon Strike

An original action platformer built with Phaser 3.90 + TypeScript + Vite.

Play it: open `starfall-guardians-round2.html` in any modern browser. No server needed.
Progress and settings use browser local storage when available. If storage is blocked, progress falls back to memory for the current page session. For reliable persistence, serve the HTML from a stable HTTP(S) origin; file:// storage behavior varies by browser.

## Controls

- Move: A/D or Left/Right arrows
- Jump: W / Space / Up (coyote time + jump buffer)
- Attack: J / Shift
- Special: K / E
- Ultimate: L / Q
- Switch hero: Tab / 1-3
- Pause: Esc — Mute: M
- Dash: C / V or gamepad LB; one dash per airborne sequence, cooldown varies by hero. Touch DASH button.
- Standard gamepad (gameplay): left stick / D-pad, A jump, X attack, B special, Y ultimate, RB cycle hero. Menus still use keyboard or pointer.
- Touch: joystick, action buttons and SWAP to cycle heroes; landscape recommended.

## Heroes

- **Arc** — Pulse Shot, Flight Mode, Overcharge
- **Tempest** — Storm Maul, Lightning Bolt, Skybreaker
- **Bulwark** — Smash Fist, Ground Pound, Earthsplitter

## Levels

1. Ruined City (Vesper Causeway)
2. Sky Fortress (Starhold Decks)
3. Dead Moon (The Hollow Moon) — boss: The Starless Regent

Enemies: The Starless Host — Ward, Stiletto, Lancer.

## Status

Round 2 re-development, Phases 1–25 verified (typecheck clean, build clean, tests 5/5).
Phase 26 in progress at build time. All art, music, and story are original Starfall IP.

## Maintenance / Enhanced branch

V1: persistence, audio and camera fixes. V2: multi-source controls and standard gamepad support. V3: save validation and legacy migration. See `docs/ENHANCED_V2.md` and `docs/ENHANCED_V3.md` for scope and verification limitations. V4: directional dodge, alternating-hero Relay bonus, combo, respawn and projectile fixes. V5: terrain-aware encounter placement, two new formations, difficulty-based attack coordination and Starhold exit route. V6: final boss arena alignment, finite retries, relic deduplication, checkpoint repair and final mission debrief. V7: accessible mission control deck, independent flash/particle settings, fixed viewport parallax and improved HUD cooldown feedback. V8: unlockable Time Trial mode, per-difficulty records, fixed base loadout, live timer and isolated progression. Interactive browser regression remains pending.

## Verification

Run `node tests/regression.cjs` for dependency-free rule checks. See `docs/ENHANCED_V9.md` for the Chromium smoke procedure. The `package.json` here is for tests only, not the original Vite build.
