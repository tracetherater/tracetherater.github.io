import React from "react";
import {Composition, registerRoot} from "remotion";
import {CoyoteVsAcmeThumbnail} from "./thumbnail";

const Root = () => (
  <Composition
    id="CoyoteVsAcmeThumbnail"
    component={CoyoteVsAcmeThumbnail}
    durationInFrames={1}
    fps={30}
    width={1280}
    height={720}
  />
);

registerRoot(Root);
