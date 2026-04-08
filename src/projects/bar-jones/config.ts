import type { ProjectConfig } from "../../types";

const config: ProjectConfig = {
  projectId: "bar-jones",
  displayName: "Bar Jones",
  description: "Faceless bartending & cocktail content — hands-only aesthetic, dark editorial mood",
  brand: {
    name: "Bar Jones",
    fonts: {
      heading: "Playfair Display",
      body: "Source Sans 3",
      accent: "JetBrains Mono",
    },
    colors: {
      primary: "#C8A97E",       // warm gold
      secondary: "#1A1A1A",     // near black
      accent: "#D4634A",        // burnt orange
      background: "#0D0D0D",    // deep black
      text: "#F5F0EB",          // warm white
      textOverlay: "#FFFFFF",
      textOverlayBg: "rgba(0,0,0,0.65)",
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
