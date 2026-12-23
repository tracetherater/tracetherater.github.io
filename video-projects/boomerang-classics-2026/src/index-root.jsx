import React from "react";
import {Composition, Still, registerRoot} from "remotion";
import {BoomerangClassics, DURATION_IN_FRAMES, FPS} from "./index";
import {BoomerangThumbnail} from "./thumbnail";

const Root = () => (
  <>
    <Composition
      id="BoomerangClassics"
      component={BoomerangClassics}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
    <Still
      id="BoomerangThumbnail"
      component={BoomerangThumbnail}
      width={1280}
      height={720}
    />
  </>
);

registerRoot(Root);
