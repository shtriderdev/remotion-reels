import type { ProjectConfig } from "../../types";

/**
 * TEMPLATE — Copy this folder to create a new project.
 * 1. Duplicate _template/ → your-project-name/
 * 2. Update all fields below
 * 3. Add your assets to your-project-name/assets/
 * 4. Register in src/lib/projects.ts
 */
const config: ProjectConfig = {
  projectId: "_template",
  displayName: "New Project",
  description: "Describe your project here",
  brand: {
    name: "Brand Name",
    fonts: {
      heading: "Bebas Neue",
      body: "Inter",
    },
    colors: {
      primary: "#3B82F6",
      secondary: "#1E293B",
      accent: "#F59E0B",
      background: "#0F172A",
      text: "#F1F5F9",
      textOverlay: "#FFFFFF",
      textOverlayBg: "rgba(0,0,0,0.6)",
    },
    lowerThirdStyle: "minimal",
  },
  platforms: ["instagram", "tiktok", "youtube-shorts", "facebook"],
  assetsDir: "assets",
  defaults: {
    transitionType: "fade",
    transitionDurationFrames: 8,
    kenBurnsDurationFrames: 120,
    kenBurnsZoomFactor: 1.15,
    textAnimationStyle: "fade-in",
    musicVolume: 0.3,
  },
};

export default config;
