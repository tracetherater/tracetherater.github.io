import React from "react";
import {Composition, registerRoot} from "remotion";
import {CartoonChristmasSpecials, DURATION_IN_FRAMES, FPS} from "./index";
import {ChristmasThumbnail} from "./thumbnail";

const Root = () => (
  <>
    <Composition
      id="CartoonChristmasSpecials"
      component={CartoonChristmasSpecials}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="ChristmasThumbnail"
      component={ChristmasThumbnail}
      durationInFrames={1}
      fps={30}
      width={1280}
      height={720}
    />
  </>
);

registerRoot(Root);
