import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence } from "remotion";
import type { VideoSegment as SegmentType, BrandConfig, PlatformConfig } from "../types";
import { KenBurns } from "./KenBurns";
import { TextOverlayComponent } from "./TextOverlay";
import { Transition } from "./Transition";

interface VideoSegmentProps {
  segment: SegmentType;
  brand: BrandConfig;
  platform: PlatformConfig;
  assetsBasePath: string;
}

export const VideoSegmentComponent: React.FC<VideoSegmentProps> = ({
  segment,
  brand,
  platform,
  assetsBasePath,
}) => {
  const mediaSrc = `${assetsBasePath}/${segment.media.src}`;

  const mediaElement =
    segment.media.type === "image" ? (
      <KenBurns
        src={mediaSrc}
        startScale={segment.media.kenBurns?.startScale ?? 1.0}
        endScale={segment.media.kenBurns?.endScale ?? 1.2}
        startX={segment.media.kenBurns?.startX ?? 50}
        startY={segment.media.kenBurns?.startY ?? 50}
        endX={segment.media.kenBurns?.endX ?? 50}
        endY={segment.media.kenBurns?.endY ?? 50}
      />
    ) : (
      <AbsoluteFill>
        <OffthreadVideo
          src={mediaSrc}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          playbackRate={segment.media.speed ?? 1}
          startFrom={(segment.media.trim?.startSec ?? 0) * 30}
        />
      </AbsoluteFill>
    );

  const content = (
    <AbsoluteFill>
      {mediaElement}
      {segment.overlays.map((overlay, i) => (
        <Sequence
          key={`${segment.id}-overlay-${i}`}
          from={overlay.startFrame}
          durationInFrames={overlay.durationInFrames}
        >
          <TextOverlayComponent
            overlay={{ ...overlay, startFrame: 0 }}
            brand={brand}
            safeZone={platform.safeZone}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );

  if (segment.transition) {
    return (
      <Transition
        type={segment.transition.type}
        durationInFrames={segment.transition.durationInFrames}
      >
        {content}
      </Transition>
    );
  }

  return content;
};
