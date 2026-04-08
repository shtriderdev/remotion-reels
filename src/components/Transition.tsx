import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface TransitionProps {
  type: "cut" | "fade" | "slide" | "zoom" | "wipe";
  durationInFrames: number;
  children: React.ReactNode;
}

/**
 * Wraps a segment and applies an entrance transition.
 * The transition occupies the first N frames of the segment.
 */
export const Transition: React.FC<TransitionProps> = ({
  type,
  durationInFrames,
  children,
}) => {
  const frame = useCurrentFrame();

  if (type === "cut" || durationInFrames === 0) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateRight: "clamp",
  });

  const style: React.CSSProperties = (() => {
    switch (type) {
      case "fade":
        return { opacity: progress };
      case "slide":
        return { transform: `translateX(${(1 - progress) * 100}%)` };
      case "zoom":
        return {
          transform: `scale(${interpolate(progress, [0, 1], [1.3, 1])})`,
          opacity: progress,
        };
      case "wipe":
        return { clipPath: `inset(0 ${(1 - progress) * 100}% 0 0)` };
      default:
        return {};
    }
  })();

  return <AbsoluteFill style={style}>{children}</AbsoluteFill>;
};
