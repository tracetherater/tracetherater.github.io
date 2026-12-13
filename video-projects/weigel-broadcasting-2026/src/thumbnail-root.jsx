import React from "react";
import {Composition, registerRoot} from "remotion";
import {WeigelThumbnail} from "./thumbnail";

const Root = () => (
  <Composition
    id="WeigelThumbnail"
    component={WeigelThumbnail}
    durationInFrames={1}
    fps={30}
    width={1280}
    height={720}
  />
);

registerRoot(Root);
