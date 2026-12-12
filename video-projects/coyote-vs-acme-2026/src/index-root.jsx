import React from "react";
import {Composition, registerRoot} from "remotion";
import {CoyoteVsAcme, FPS, DURATION_SECONDS} from "./index";

const Root = () => (
  <Composition
    id="CoyoteVsAcme"
    component={CoyoteVsAcme}
    durationInFrames={FPS * DURATION_SECONDS}
    fps={FPS}
    width={720}
    height={1280}
  />
);

registerRoot(Root);
