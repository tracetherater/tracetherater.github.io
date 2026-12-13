import React from "react";
import {Composition, registerRoot} from "remotion";
import {CartoonChristmasSpecials, DURATION_IN_FRAMES, FPS} from "./index";

const Root = () => (
  <Composition
    id="CartoonChristmasSpecials"
    component={CartoonChristmasSpecials}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);

registerRoot(Root);
