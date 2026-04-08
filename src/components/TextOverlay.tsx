import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import type { TextOverlay as TextOverlayType, BrandConfig } from "../types";

interface TextOverlayProps {
  overlay: TextOverlayType;
  brand: BrandConfig;
  safeZone: { top: number; bottom: number; left: number; right: number };
}

const getPositionStyle = (
  position: TextOverlayType["position"],
  safeZone: TextOverlayProps["safeZone"]
): React.CSSProperties => {
  const base: React.CSSProperties = {
    left: safeZone.left,
    right: safeZone.right,
    display: "flex",
    justifyContent: "center",
  };
  switch (position) {
    case "top":
      return { ...base, top: safeZone.top };
    case "center":
      return { ...base, top: "50%", transform: "translateY(-50%)" };
    case "bottom":
      return { ...base, bottom: safeZone.bottom };
    case "lower-third":
      return { ...base, bottom: safeZone.bottom + 100 };
  }
};

const getFontStyle = (
  style: TextOverlayType["style"],
  brand: BrandConfig
): React.CSSProperties => {
  const base: React.CSSProperties = {
    color: brand.colors.textOverlay,
    textAlign: "center",
    textShadow: "0 2px 8px rgba(0,0,0,0.6)",
  };
  switch (style) {
    case "heading":
      return { ...base, fontFamily: brand.fonts.heading, fontSize: 64, fontWeight: 800 };
    case "body":
      return { ...base, fontFamily: brand.fonts.body, fontSize: 40, fontWeight: 400 };
    case "accent":
      return { ...base, fontFamily: brand.fonts.accent || brand.fonts.heading, fontSize: 48, fontWeight: 700 };
    case "fact":
      return {
        ...base,
        fontFamily: brand.fonts.body,
        fontSize: 36,
        fontWeight: 600,
        backgroundColor: brand.colors.textOverlayBg,
        padding: "8px 24px",
        borderRadius: 8,
      };
    case "cta":
      return {
        ...base,
        fontFamily: brand.fonts.heading,
        fontSize: 44,
        fontWeight: 700,
        backgroundColor: brand.colors.primary,
        padding: "12px 32px",
        borderRadius: 12,
      };
  }
};

const getAnimationStyle = (
  animation: TextOverlayType["animation"],
  localFrame: number,
  durationInFrames: number
): React.CSSProperties => {
  switch (animation) {
    case "fade-in": {
      const opacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
      const fadeOut = interpolate(
        localFrame,
        [durationInFrames - 15, durationInFrames],
        [1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
      return { opacity: Math.min(opacity, fadeOut) };
    }
    case "slide-up": {
      const y = interpolate(localFrame, [0, 12], [40, 0], { extrapolateRight: "clamp" });
      const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
      return { transform: `translateY(${y}px)`, opacity };
    }
    case "pop": {
      const scale = interpolate(localFrame, [0, 6, 10], [0.5, 1.15, 1], { extrapolateRight: "clamp" });
      const opacity = interpolate(localFrame, [0, 6], [0, 1], { extrapolateRight: "clamp" });
      return { transform: `scale(${scale})`, opacity };
    }
    case "typewriter":
    case "none":
    default:
      return {};
  }
};

export const TextOverlayComponent: React.FC<TextOverlayProps> = ({
  overlay,
  brand,
  safeZone,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - overlay.startFrame;

  // Not visible yet or already gone
  if (localFrame < 0 || localFrame > overlay.durationInFrames) return null;

  const positionStyle = getPositionStyle(overlay.position, safeZone);
  const fontStyle = getFontStyle(overlay.style, brand);
  const animStyle = getAnimationStyle(overlay.animation, localFrame, overlay.durationInFrames);

  // Typewriter: reveal characters progressively
  const displayText =
    overlay.animation === "typewriter"
      ? overlay.text.slice(0, Math.floor(interpolate(localFrame, [0, overlay.durationInFrames * 0.6], [0, overlay.text.length], { extrapolateRight: "clamp" })))
      : overlay.text;

  return (
    <AbsoluteFill style={{ position: "absolute", ...positionStyle, zIndex: 10 }}>
      <div style={{ ...fontStyle, ...animStyle }}>{displayText}</div>
    </AbsoluteFill>
  );
};
