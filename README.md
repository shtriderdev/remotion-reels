# Remotion Reels — Multi-Project Video Agent

Programmatic short-form video generator. One concept → four platform-ready MP4s.
Each project (brand) is fully isolated — no cross-contamination.

## Architecture

```
remotion-reels/
├── src/
│   ├── components/        # Shared video building blocks
│   │   ├── KenBurns.tsx   # Pan & zoom on still images
│   │   ├── TextOverlay.tsx # Animated text overlays
│   │   ├── Transition.tsx  # Segment transition effects
│   │   └── VideoSegment.tsx # Assembles media + overlays
│   ├── compositions/
│   │   └── ReelComposition.tsx  # Main composition renderer
│   ├── lib/
│   │   ├── platforms.ts   # IG / TikTok / YT Shorts / FB specs
│   │   └── projects.ts    # Project registry & validation
│   ├── projects/          # ⬅ ONE FOLDER PER BRAND/PROJECT
│   │   ├── bar-jones/
│   │   │   ├── config.ts  # Brand identity, defaults
│   │   │   └── assets/    # B-roll, music, images
│   │   ├── samelin-edc/
│   │   │   ├── config.ts
│   │   │   └── assets/
│   │   └── _template/     # Copy this to create new projects
│   ├── types/
│   │   └── index.ts       # All type definitions
│   └── index.tsx          # Remotion root — registers compositions
├── scripts/
│   ├── render-project.mjs # Render all platforms for a project
│   └── new-project.mjs    # Scaffold a new project
├── output/                # Rendered videos land here
│   ├── bar-jones/
│   └── samelin-edc/
└── compositions/          # Agent-generated JSON files
    ├── bar-jones/
    └── samelin-edc/
```

## Quick Start

```bash
# Install
npm install

# Open Remotion Studio (preview in browser)
npm start

# Render a video from an agent-generated JSON
npm run render:project -- --project bar-jones --input compositions/bar-jones/negroni.json

# Create a new project
npm run new-project -- my-project "My Project" "Description"
```

## How It Works

### 1. Agent generates a composition JSON

The Claude agent (using the multiplatform-reels skill) outputs an `AgentOutput` JSON:

```json
{
  "concept": "Samelin Goodyear Welt Construction",
  "projectId": "samelin-edc",
  "compositions": [
    {
      "projectId": "samelin-edc",
      "title": "Goodyear Welt",
      "platform": "instagram",
      "segments": [
        {
          "id": "seg-1",
          "label": "Hook",
          "durationInFrames": 90,
          "media": {
            "type": "image",
            "src": "boot-closeup-sole.jpg",
            "kenBurns": { "startScale": 1.0, "endScale": 1.3, "startX": 40, "startY": 50, "endX": 60, "endY": 50 }
          },
          "overlays": [
            {
              "text": "200+ steps. One boot.",
              "position": "center",
              "style": "heading",
              "startFrame": 10,
              "durationInFrames": 70,
              "animation": "pop"
            }
          ]
        }
      ],
      "audio": [
        { "type": "music", "src": "ambient-cinematic.mp3", "volume": 0.25, "startFrame": 0, "fadeInFrames": 30 }
      ]
    }
  ],
  "captions": {
    "instagram": { "text": "200+ steps to build one boot...", "hashtags": ["#goodyearwelt", "#samelin"] }
  },
  "postingSchedule": [
    { "platform": "tiktok", "delay": "0h" },
    { "platform": "instagram", "delay": "2h" },
    { "platform": "youtube-shorts", "delay": "24h" }
  ]
}
```

### 2. Render

```bash
npm run render:project -- --project samelin-edc --input compositions/samelin-edc/goodyear-welt.json
```

Output:
```
output/samelin-edc/goodyear-welt/
├── goodyear-welt-instagram.mp4
├── goodyear-welt-tiktok.mp4
├── goodyear-welt-youtube-shorts.mp4
├── goodyear-welt-facebook.mp4
└── captions.json
```

### 3. Upload

Videos are ready. Captions and hashtags are in `captions.json`.

## Project Isolation

Every render validates that the composition's `projectId` matches the `--project` flag.
If you accidentally pass a bar-jones composition to samelin-edc, it errors out:

```
❌ PROJECT MISMATCH!
   Requested project: samelin-edc
   Composition declares: bar-jones
```

## Creating a New Project

```bash
npm run new-project -- coffee-shop "Coffee Shop Reels" "Morning brew content"
```

Then:
1. Edit `src/projects/coffee-shop/config.ts` — brand colors, fonts
2. Add assets to `src/projects/coffee-shop/assets/`
3. Register in `src/lib/projects.ts`
4. Done — the agent can now generate compositions for it

## Agent Integration

The Claude agent flow:

1. You say: "Claude: agent — reel about Negroni build, project bar-jones"
2. Claude uses multiplatform-reels skill → generates script
3. Claude maps your B-roll from `src/projects/bar-jones/assets/`
4. Claude outputs the AgentOutput JSON → saves to `compositions/bar-jones/negroni.json`
5. You run: `npm run render:project -- --project bar-jones --input compositions/bar-jones/negroni.json`
6. Four MP4s appear in `output/bar-jones/negroni/`

## Supported Features

- **Ken Burns** on still images (pan + zoom)
- **Video clips** with trim, speed control
- **Text overlays** with 5 animation styles (fade-in, slide-up, pop, typewriter, none)
- **Transitions** between segments (cut, fade, slide, zoom, wipe)
- **Audio layers** (music, voiceover, SFX) with fade in/out
- **Platform-aware safe zones** — text auto-avoids UI overlap areas
- **Multi-platform export** — one concept, four optimized renders

## Deploying to Vercel (Optional)

Remotion Studio can be deployed for browser-based preview:

```bash
npx remotion deploy
```

Or deploy the render pipeline as a Vercel serverless function using @remotion/lambda for cloud rendering.
