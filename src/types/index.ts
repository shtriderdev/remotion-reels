// ============================================================
// REMOTION REELS — Core Type Definitions
// ============================================================
// Every project (bar-jones, samelin-edc, etc.) uses these types.
// The agent generates data matching these shapes, Remotion renders it.

/** Supported target platforms */
export type Platform = "instagram" | "tiktok" | "youtube-shorts" | "facebook";

/** Platform-specific render configuration */
export interface PlatformConfig {
  id: Platform;
  width: number;
  height: number;
  fps: number;
  maxDurationSeconds: number;
  /** Safe zone insets in px — area to avoid for platform UI */
  safeZone: { top: number; bottom: number; left: number; right: number };
  /** Default CTA text for this platform */
  defaultCta: string;
}

/** Brand identity for a project */
export interface BrandConfig {
  name: string;
  fonts: {
    heading: string;
    body: string;
    accent?: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    textOverlay: string;
    textOverlayBg: string;
  };
  logo?: string;
  introTemplate?: string;
  outroTemplate?: string;
  lowerThirdStyle: "minimal" | "boxed" | "underline" | "custom";
}

/** Full project configuration — one per project */
export interface ProjectConfig {
  /** Unique project ID — matches folder name in src/projects/ */
  projectId: string;
  /** Display name */
  displayName: string;
  /** Project description */
  description: string;
  /** Brand identity */
  brand: BrandConfig;
  /** Which platforms this project targets */
  platforms: Platform[];
  /** Path to B-roll assets directory (relative to project folder) */
  assetsDir: string;
  /** Default video style preferences */
  defaults: {
    transitionType: "cut" | "fade" | "slide" | "zoom";
    transitionDurationFrames: number;
    kenBurnsDurationFrames: number;
    kenBurnsZoomFactor: number;
    textAnimationStyle: "fade-in" | "typewriter" | "slide-up" | "pop";
    musicVolume: number; // 0-1
  };
}

// ============================================================
// VIDEO COMPOSITION TYPES — What the agent generates
// ============================================================

/** A single segment/scene in the video timeline */
export interface VideoSegment {
  /** Unique segment ID */
  id: string;
  /** Segment label for debugging */
  label: string;
  /** Duration in frames */
  durationInFrames: number;
  /** Media source — path relative to project assets dir */
  media: {
    type: "video" | "image";
    src: string;
    /** For images: apply Ken Burns effect */
    kenBurns?: {
      startScale: number;
      endScale: number;
      startX: number;
      startY: number;
      endX: number;
      endY: number;
    };
    /** For videos: trim start/end in seconds */
    trim?: { startSec: number; endSec: number };
    /** Playback speed multiplier (1 = normal, 0.5 = slow, 2 = fast) */
    speed?: number;
  };
  /** Text overlays for this segment */
  overlays: TextOverlay[];
  /** Transition INTO this segment (none for first segment) */
  transition?: {
    type: "cut" | "fade" | "slide" | "zoom" | "wipe";
    durationInFrames: number;
  };
}

/** Text overlay configuration */
export interface TextOverlay {
  text: string;
  position: "top" | "center" | "bottom" | "lower-third";
  style: "heading" | "body" | "accent" | "fact" | "cta";
  /** When to appear within the segment (frame offset) */
  startFrame: number;
  /** How long to show (in frames) */
  durationInFrames: number;
  animation: "fade-in" | "typewriter" | "slide-up" | "pop" | "none";
}

/** Audio layer */
export interface AudioLayer {
  type: "music" | "voiceover" | "sfx";
  src: string;
  /** Volume 0-1 */
  volume: number;
  /** Start offset in the composition timeline (frames) */
  startFrame: number;
  /** Fade in/out duration in frames */
  fadeInFrames?: number;
  fadeOutFrames?: number;
}

/** Complete video definition — this is what the agent generates */
export interface VideoComposition {
  /** Which project this belongs to */
  projectId: string;
  /** Video title/concept */
  title: string;
  /** Target platform for this render */
  platform: Platform;
  /** Ordered list of segments */
  segments: VideoSegment[];
  /** Audio layers */
  audio: AudioLayer[];
  /** Platform-specific caption (not baked into video) */
  caption?: string;
  /** Platform-specific hashtags */
  hashtags?: string[];
}

/** Agent output — one concept, all platforms */
export interface AgentOutput {
  concept: string;
  projectId: string;
  compositions: VideoComposition[];
  captions: Record<Platform, { text: string; hashtags: string[] }>;
  postingSchedule: { platform: Platform; delay: string }[];
}
