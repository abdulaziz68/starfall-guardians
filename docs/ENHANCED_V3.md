# Enhanced Edition V3 — Save integrity

Cumulative from V2. Normalizes known save fields on both read and write. Handles invalid/malformed JSON and v1-to-v2 migration; clamps coins, deaths, upgrade levels and relic counts; validates difficulty, grades, level flags, sidegrade ownership/variants and lore IDs. No external dependencies and no schema version bump. Unknown fields are not retained; only the three currently shipped level IDs and known upgrades are supported by this build.

Verification: 12 extracted-save behavior assertions passed against the actual bundled configuration (default, malformed JSON, migration, numeric bounds, difficulty, upgrades, relics, grades, sidegrade cap, lore keys, invalid variants, roundtrip). Both JavaScript scripts syntax-parse. Full browser playthrough, physical input devices, save migration on real origins and performance still pending.
