import type { Platform, PlatformConfig } from "../types";

export const PLATFORMS: Record<Platform, PlatformConfig> = {
  instagram: {
    id: "instagram",
    width: 1080,
    height: 1920,
    fps: 30,
    maxDurationSeconds: 90,
    safeZone: { top: 120, bottom: 280, left: 40, right: 40 },
    defaultCta: "Follow @bar_jones for more",
  },
  tiktok: {
    id: "tiktok",
    width: 1080,
    height: 1920,
    fps: 30,
    maxDurationSeconds: 180,
    safeZone: { top: 150, bottom: 270, left: 40, right: 40 },
    defaultCta: "Follow for more",
  },
  "youtube-shorts": {
    id: "youtube-shorts",
    width: 1080,
    height: 1920,
    fps: 30,
    maxDurationSeconds: 60,
    safeZone: { top: 100, bottom: 200, left: 40, right: 40 },
    defaultCta: "Subscribe for more",
  },
  facebook: {
    id: "facebook",
    width: 1080,
    height: 1920,
    fps: 30,
    maxDurationSeconds: 90,
    safeZone: { top: 100, bottom: 260, left: 40, right: 40 },
    defaultCta: "Follow for more",
  },
};

/** Get total frames for a platform at max duration */
export const getMaxFrames = (platform: Platform): number => {
  const config = PLATFORMS[platform];
  return config.fps * config.maxDurationSeconds;
};
