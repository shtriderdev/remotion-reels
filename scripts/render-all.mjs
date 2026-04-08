#!/usr/bin/env node

/**
 * render-all.mjs
 *
 * Renders ALL composition JSONs found in a project's compositions folder.
 *
 * Usage:
 *   node scripts/render-all.mjs --project bar-jones
 *   node scripts/render-all.mjs --project samelin-edc
 */

import { readdirSync } from "fs";
import { join } from "path";
import { execSync } from "child_process";

const args = process.argv.slice(2);
const projectIdx = args.indexOf("--project");

if (projectIdx === -1) {
  console.error("Usage: node scripts/render-all.mjs --project <id>");
  process.exit(1);
}

const projectId = args[projectIdx + 1];
const compositionsDir = join("compositions", projectId);

let files;
try {
  files = readdirSync(compositionsDir).filter((f) => f.endsWith(".json"));
} catch {
  console.error(`No compositions directory found at ${compositionsDir}`);
  process.exit(1);
}

if (files.length === 0) {
  console.error(`No composition JSON files found in ${compositionsDir}`);
  process.exit(1);
}

console.log(`\n🎬 Rendering ${files.length} composition(s) for project: ${projectId}\n`);

for (const file of files) {
  const inputPath = join(compositionsDir, file);
  console.log(`━━━ ${file} ━━━`);
  try {
    execSync(
      `node scripts/render-project.mjs --project ${projectId} --input ${inputPath}`,
      { stdio: "inherit" }
    );
  } catch {
    console.error(`Failed on ${file}, continuing...\n`);
  }
}

console.log(`\n✨ All done! Check output/${projectId}/`);
