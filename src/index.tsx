import { Composition, Still } from "remotion";
import { ReelComposition } from "./compositions/ReelComposition";
import { getAllProjects } from "./lib/projects";
import { PLATFORMS } from "./lib/platforms";
import type { VideoComposition, Platform } from "./types";

/**
 * Remotion Root — registers one composition per project × platform.
 *
 * Composition IDs follow the pattern: {projectId}--{platform}
 * Example: "bar-jones--instagram", "samelin-edc--youtube-shorts"
 *
 * This ensures every render is scoped to a single project + platform.
 * The agent generates a VideoComposition JSON, which is passed as
 * inputProps at render time.
 */
export const RemotionRoot: React.FC = () => {
  const projects = getAllProjects();

  return (
    <>
      {projects.flatMap((project) =>
        project.platforms.map((platformId: Platform) => {
          const platform = PLATFORMS[platformId];
          const compositionId = `${project.projectId}--${platformId}`;

          return (
            <Composition
              key={compositionId}
              id={compositionId}
              component={ReelComposition as any}
              width={platform.width}
              height={platform.height}
              fps={platform.fps}
              // Default 30s — overridden at render time via --props
              durationInFrames={platform.fps * 30}
              defaultProps={{
                composition: {
                  projectId: project.projectId,
                  title: "Untitled",
                  platform: platformId,
                  segments: [],
                  audio: [],
                } as VideoComposition,
                brand: project.brand,
                platform: platform,
                assetsBasePath: `./src/projects/${project.projectId}/${project.assetsDir}`,
              }}
            />
          );
        })
      )}
    </>
  );
};
