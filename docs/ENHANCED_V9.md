# V9 — Reproducible verification

Run `node tests/regression.cjs` (Node 20+, no dependencies) to extract and test the actual inline game logic. The current build passed 50 assertions in an isolated JavaScript environment, including both inline scripts parsing. These tests do not execute the Phaser game loop.

For interactive Chromium smoke tests, use `npm install --ignore-scripts --no-audit --no-fund`, then `npx playwright install chromium`, then `npm run test:browser`. Linux may require `npx playwright install --with-deps chromium`. The test-only HTTP server binds to loopback and injects a game reference into its response only; the distributed HTML does not expose a test interface. The smoke script checks boot, title settings and reload, character selection, movement, dash, hero swap, pause/resume, and independent Level 2/3/trial boots. It is not a complete playthrough or performance benchmark.

Playwright 1.65.1 (Apache-2.0; official release https://github.com/microsoft/playwright/releases/tag/v1.65.1) is a test-only dependency; no runtime dependencies or external assets were added. The original TypeScript/Vite source and project license are still unavailable. Browser smoke execution is pending until a runner is available.
