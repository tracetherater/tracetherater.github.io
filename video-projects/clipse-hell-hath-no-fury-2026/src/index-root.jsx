import React from "react";
import {Composition, registerRoot} from "remotion";
import {ClipseAlbumReview, DURATION_IN_FRAMES, FPS} from "./index";

const Root = () => (
  <Composition
    id="ClipseAlbumReview"
    component={ClipseAlbumReview}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={720}
    height={1280}
  />
);

registerRoot(Root);
