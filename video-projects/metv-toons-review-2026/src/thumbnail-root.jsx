import React from "react";
import {Composition, registerRoot} from "remotion";
import {MetvToonsThumbnail} from "./thumbnail";

const Root = () => (
  <Composition
    id="MetvToonsThumbnail"
    component={MetvToonsThumbnail}
    durationInFrames={1}
    fps={30}
    width={1280}
    height={720}
  />
);

registerRoot(Root);
