import React from "react";
import {Composition, registerRoot} from "remotion";
import {
  DURATION_IN_FRAMES,
  FPS,
  HollywoodAnimation,
  HollywoodAnimationThumbnail,
} from "./index";
import {
  TRACE_THE_RATER_DURATION_IN_FRAMES,
  TraceTheRaterProduction,
} from "./production";

const Root = () => (
  <>
    <Composition
      id="HollywoodAnimation"
      component={HollywoodAnimation}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="HollywoodAnimationThumbnail"
      component={HollywoodAnimationThumbnail}
      durationInFrames={1}
      fps={FPS}
      width={1280}
      height={720}
    />
    <Composition
      id="TraceTheRaterProduction"
      component={TraceTheRaterProduction}
      durationInFrames={TRACE_THE_RATER_DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);

registerRoot(Root);
