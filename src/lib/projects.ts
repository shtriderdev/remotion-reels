import type { ProjectConfig } from "../types";
import barJonesConfig from "../projects/bar-jones/config";
import samelinEdcConfig from "../projects/samelin-edc/config";

// ============================================================
// PROJECT REGISTRY
// ============================================================
// Add new projects here after creating their config.ts
// The agent checks this registry to ensure it's working in
// the correct project — no mixups.

const PROJECTS: Record<string, ProjectConfig> = {
  "bar-jones": barJonesConfig,
  "samelin-edc": samelinEdcConfig,
};

/** Get a project config by ID. Throws if not found. */
export const getProject = (projectId: string): ProjectConfig => {
  const project = PROJECTS[projectId];
  if (!project) {
    const available = Object.keys(PROJECTS).join(", ");
    throw new Error(
      `Unknown project "${projectId}". Available projects: ${available}`
    );
  }
  return project;
};

/** List all registered project IDs */
export const listProjects = (): string[] => Object.keys(PROJECTS);

/** Get all project configs */
export const getAllProjects = (): ProjectConfig[] => Object.values(PROJECTS);

/** Validate that a composition matches its declared project */
export const validateProjectMatch = (
  compositionProjectId: string,
  expectedProjectId: string
): void => {
  if (compositionProjectId !== expectedProjectId) {
    throw new Error(
      `Project mismatch! Composition declares project "${compositionProjectId}" ` +
      `but is being rendered under project "${expectedProjectId}". ` +
      `This prevents cross-project mixups.`
    );
  }
};
