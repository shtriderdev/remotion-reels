#!/usr/bin/env node

/**
 * list-projects.mjs
 * Quick reference: shows all registered projects with their config summary.
 */

console.log(`
╔══════════════════════════════════════════════════════════╗
║  REMOTION REELS — Registered Projects                   ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  bar-jones                                               ║
║  └─ Bar Jones — Faceless bartending & cocktail content   ║
║     Platforms: IG, TikTok, YT Shorts, FB                ║
║     Style: Dark editorial, warm gold + burnt orange      ║
║                                                          ║
║  samelin-edc                                             ║
║  └─ Heritage & Tactical EDC — Samelin boots & craft      ║
║     Platforms: IG, TikTok, YT Shorts, FB                ║
║     Style: Military olive + brass, boxed lower thirds    ║
║                                                          ║
╠══════════════════════════════════════════════════════════╣
║  To add a new project:                                   ║
║  npm run new-project -- <id> "<name>" "<description>"    ║
╚══════════════════════════════════════════════════════════╝
`);
