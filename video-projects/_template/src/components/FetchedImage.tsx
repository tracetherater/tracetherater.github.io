import {useState} from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import imageManifest from "../data/fetched-images.json";

type ImageRecord = {
  path: string | null;
  status: string;
};

type Props = {
  topic: string;
  label?: string;
  durationInFrames?: number;
};

const imageRecords = imageManifest.images as Record<string, ImageRecord>;

export const FetchedImage = ({
  topic,
  label = topic,
  durationInFrames = 150,
}: Props) => {
  const frame = useCurrentFrame();
  const [failed, setFailed] = useState(false);
  const record = imageRecords[topic];

  if (!record?.path || failed) {
    return (
      <AbsoluteFill
        style={{
          alignItems: "center",
          backgroundColor: "#151923",
          color: "#e5e7eb",
          display: "flex",
          fontFamily: "Arial, sans-serif",
          justifyContent: "center",
          overflow: "hidden",
          padding: 48,
          textAlign: "center",
        }}
      >
        <div>
          <div style={{fontSize: 20, letterSpacing: 4, opacity: 0.6}}>IMAGE UNAVAILABLE</div>
          <div style={{fontSize: 44, fontWeight: 700, marginTop: 18}}>{label}</div>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      <Img
        src={staticFile(record.path)}
        onError={() => setFailed(true)}
        style={{
          height: "100%",
          objectFit: "cover",
          position: "absolute",
          scale: interpolate(frame, [0, durationInFrames], [1, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transformOrigin: "center center",
          translate: `${interpolate(frame, [0, durationInFrames], [0, -12], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px 0px`,
          width: "100%",
        }}
      />
    </AbsoluteFill>
  );
};
