import {Composition} from "remotion";
import {FetchedImage} from "./components/FetchedImage";

const SampleScene = () => <FetchedImage topic="space-exploration" />;

export const RemotionRoot = () => (
  <Composition
    id="ImageTemplate"
    component={SampleScene}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
);
