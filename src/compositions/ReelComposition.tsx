import React from "react";
import { AbsoluteFill, Audio, Sequence } from "remotion";
import type { VideoComposition, BrandConfig, PlatformConfig, AudioLayer } from "../types";
import { VideoSegmentComponent } from "../components/VideoSegment";

interface ReelCompositionProps {
  composition: VideoComposition;
  brand: BrandConfig;
  platform: PlatformConfig;
  assetsBasePath: string;
}

/**
 * The core composition — takes a VideoComposition definition
 * and renders it as a Remotion video. This is what the agent generates
 * and Remotion renders to MP4.
 */
export const ReelComposition: React.FC<ReelCompositionProps> = ({
  composition,
  brand,
  platform,
  assetsBasePath,
}) => {
  // Calculate frame offsets for each segment
  let currentFrame = 0;
  const segmentTimeline = composition.segments.map((segment) => {
    const entry = { segment, startFrame: currentFrame };
    currentFrame += segment.durationInFrames;
    return entry;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.background }}>
      {/* Video segments */}
      {segmentTimeline.map(({ segment, startFrame }) => (
        <Sequence
          key={segment.id}
          from={startFrame}
          durationInFrames={segment.durationInFrames}
        >
          <VideoSegmentComponent
            segment={segment}
            brand={brand}
            platform={platform}
            assetsBasePath={assetsBasePath}
          />
        </Sequence>
      ))}

      {/* Audio layers */}
      {composition.audio.map((audio: AudioLayer, i: number) => (
        <Sequence key={`audio-${i}`} from={audio.startFrame}>
          <Audio
            src={`${assetsBasePath}/${audio.src}`}
            volume={(f) => {
              if (audio.fadeInFrames && f < audio.fadeInFrames) {
                return (f / audio.fadeInFrames) * audio.volume;
              }
              return audio.volume;
            }}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
