import React from "react";
import {Composition, registerRoot} from "remotion";
import {WeigelBroadcasting, DURATION_IN_FRAMES, FPS} from "./index";

const Root = () => (
  <Composition
    id="WeigelBroadcasting"
    component={WeigelBroadcasting}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={1280}
    height={720}
  />
);

registerRoot(Root);
