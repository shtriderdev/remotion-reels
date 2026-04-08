#!/usr/bin/env node

/**
 * new-project.mjs
 *
 * Scaffolds a new project from the _template.
 *
 * Usage:
 *   node scripts/new-project.mjs my-new-project "My New Project" "Description here"
 */

import { cpSync, readFileSync, writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const [projectId, displayName, description] = process.argv.slice(2);

if (!projectId || !displayName) {
  console.error("Usage: node scripts/new-project.mjs <project-id> <display-name> [description]");
  process.exit(1);
}

const templateDir = join("src", "projects", "_template");
const newDir = join("src", "projects", projectId);

// Copy template
cpSync(templateDir, newDir, { recursive: true });

// Create assets directory
mkdirSync(join(newDir, "assets"), { recursive: true });

// Update config
let config = readFileSync(join(newDir, "config.ts"), "utf-8");
config = config.replace('projectId: "_template"', `projectId: "${projectId}"`);
config = config.replace('displayName: "New Project"', `displayName: "${displayName}"`);
if (description) {
  config = config.replace('description: "Describe your project here"', `description: "${description}"`);
}
writeFileSync(join(newDir, "config.ts"), config);

console.log(`
✅ Project "${projectId}" created at ${newDir}/

Next steps:
  1. Edit ${newDir}/config.ts — set your brand colors, fonts, style
  2. Add B-roll to ${newDir}/assets/
  3. Register in src/lib/projects.ts:
     import ${projectId.replace(/-/g, "")}Config from "../projects/${projectId}/config";
     Add to PROJECTS: "${projectId}": ${projectId.replace(/-/g, "")}Config
  4. Run: npx remotion studio — your project will appear
`);
