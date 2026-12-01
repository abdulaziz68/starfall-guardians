# Enhanced V5 — Encounter director and route repair

Cumulative from V4. Adds two formations (Crossfire, Iron Wedge), terrain-aware deterministic spawn planning with bounded fallback, per-difficulty attack concurrency and recovery spacing. Easy/normal allow one simultaneous attacker; hard allows two, boss remains one. Clears offscreen attack slots. Starhold Decks has an additional mandatory intercept near 73% of world width; three new platforms include a landing connected to the existing exit position. Level identity derived from scene key to avoid accidentally applying level-one rules. Ground collision now retires pooled projectiles. No new enemy sprites or third-party assets.

Verification: 22 assertions on extracted director rules and scene attack-slot methods passed, both scripts syntax-parse. Formation placement and route geometry checked logically, not by a complete playthrough. The expanded encounter balance and platform layout need physical gameplay testing. No FPS claims.
