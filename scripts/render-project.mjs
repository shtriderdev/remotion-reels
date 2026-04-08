#!/usr/bin/env node

/**
 * render-project.mjs
 *
 * Renders all platform variants for a single project from a composition JSON.
 *
 * Usage:
 *   node scripts/render-project.mjs --project bar-jones --input compositions/negroni.json
 *   node scripts/render-project.mjs --project samelin-edc --input compositions/goodyear-welt.json
 *
 * The input JSON must match the AgentOutput type — containing compositions
 * for each platform. This script validates the project ID matches before rendering.
 */

import { execSync } from "child_process";
import { readFileSync, mkdirSync, existsSync } from "fs";
import { join, basename } from "path";

const args = process.argv.slice(2);
const projectIdx = args.indexOf("--project");
const inputIdx = args.indexOf("--input");

if (projectIdx === -1 || inputIdx === -1) {
  console.error("Usage: node scripts/render-project.mjs --project <id> --input <path>");
  process.exit(1);
}

const projectId = args[projectIdx + 1];
const inputPath = args[inputIdx + 1];

// Load the agent output
const agentOutput = JSON.parse(readFileSync(inputPath, "utf-8"));

// Validate project match
if (agentOutput.projectId !== projectId) {
  console.error(
    `\n❌ PROJECT MISMATCH!\n` +
    `   Requested project: ${projectId}\n` +
    `   Composition declares: ${agentOutput.projectId}\n` +
    `   This prevents rendering the wrong project's content.\n`
  );
  process.exit(1);
}

console.log(`\n🎬 Rendering project: ${agentOutput.projectId}`);
console.log(`   Concept: ${agentOutput.concept}`);
console.log(`   Platforms: ${agentOutput.compositions.map((c) => c.platform).join(", ")}\n`);

// Create output directory
const slug = basename(inputPath, ".json");
const outDir = join("output", projectId, slug);
mkdirSync(outDir, { recursive: true });

// Render each platform
for (const composition of agentOutput.compositions) {
  const compositionId = `${projectId}--${composition.platform}`;
  const totalFrames = composition.segments.reduce((sum, s) => sum + s.durationInFrames, 0);
  const outFile = join(outDir, `${slug}-${composition.platform}.mp4`);

  console.log(`🔄 Rendering ${compositionId} (${totalFrames} frames)...`);

  const propsJson = JSON.stringify({
    composition,
    brand: undefined,    // uses default from composition registration
    platform: undefined, // uses default from composition registration
    assetsBasePath: `./src/projects/${projectId}/assets`,
  });

  try {
    execSync(
      `npx remotion render src/index.tsx ${compositionId} ${outFile} ` +
      `--props='${propsJson.replace(/'/g, "\\'")}' ` +
      `--frames=0-${totalFrames - 1}`,
      { stdio: "inherit" }
    );
    console.log(`✅ ${outFile}\n`);
  } catch (err) {
    console.error(`❌ Failed to render ${compositionId}\n`);
  }
}

// Save captions alongside videos
if (agentOutput.captions) {
  const captionsPath = join(outDir, "captions.json");
  const { writeFileSync } = await import("fs");
  writeFileSync(captionsPath, JSON.stringify(agentOutput.captions, null, 2));
  console.log(`📝 Captions saved: ${captionsPath}`);
}

if (agentOutput.postingSchedule) {
  console.log(`\n📅 Posting schedule:`);
  for (const entry of agentOutput.postingSchedule) {
    console.log(`   ${entry.platform}: ${entry.delay}`);
  }
}

console.log(`\n✨ Done! All renders in: ${outDir}/`);
