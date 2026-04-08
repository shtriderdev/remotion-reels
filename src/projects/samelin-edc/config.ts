import type { ProjectConfig } from "../../types";

const config: ProjectConfig = {
  projectId: "samelin-edc",
  displayName: "Heritage & Tactical EDC",
  description: "Samelin Estonian boots & heritage craftsmanship — factual storytelling, manufacturing focus",
  brand: {
    name: "Heritage EDC",
    fonts: {
      heading: "Bebas Neue",
      body: "Inter",
      accent: "Oswald",
    },
    colors: {
      primary: "#4A6741",       // military olive
      secondary: "#2C2C2C",     // charcoal
      accent: "#C9A84C",        // brass/gold
      background: "#1A1A1A",    // dark
      text: "#E8E4DF",          // off-white
      textOverlay: "#FFFFFF",
      textOverlayBg: "rgba(26,26,26,0.75)",
    },
    lowerThirdStyle: "boxed",
  },
  platforms: ["instagram", "tiktok", "youtube-shorts", "facebook"],
  assetsDir: "assets",
  defaults: {
    transitionType: "fade",
    transitionDurationFrames: 10,
    kenBurnsDurationFrames: 150,
    kenBurnsZoomFactor: 1.2,
    textAnimationStyle: "slide-up",
    musicVolume: 0.25,
  },
};

export default config;
