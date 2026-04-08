import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface KenBurnsProps {
  src: string;
  startScale?: number;
  endScale?: number;
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
}

/**
 * Ken Burns effect — pan and zoom on a still image
 * to create cinematic motion from a static photo.
 */
export const KenBurns: React.FC<KenBurnsProps> = ({
  src,
  startScale = 1.0,
  endScale = 1.2,
  startX = 50,
  startY = 50,
  endX = 50,
  endY = 50,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [startScale, endScale], {
    extrapolateRight: "clamp",
  });

  const translateX = interpolate(frame, [0, durationInFrames], [startX - 50, endX - 50], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, durationInFrames], [startY - 50, endY - 50], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
        }}
      />
    </AbsoluteFill>
  );
};
