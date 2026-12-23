import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import production from "../production.json";
import durationData from "../public/narration-duration.json";
import captions from "../public/captions.json";
import {buildTimeline} from "../scripts/timeline.cjs";

export const FPS = production.fps;
export const DURATION_IN_FRAMES = Math.ceil(durationData.durationSeconds * FPS);
const SECTIONS = buildTimeline(production.sections, durationData.durationSeconds, FPS);
const COLORS = {
  ink: "#0b1530",
  navy: "#122347",
  white: "#fff8e9",
  muted: "#bdc9dc",
  yellow: "#ffd166",
  coral: "#ff6f61",
  cyan: "#58d6d1",
  violet: "#b69aff",
};

function Background() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: `radial-gradient(ellipse at ${62 + Math.sin(frame / 110) * 6}% 42%, #253c66 0%, ${COLORS.ink} 65%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.13,
          backgroundImage: "linear-gradient(rgba(185,211,235,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(185,211,235,.2) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          right: -240,
          top: -270,
          border: `2px solid ${COLORS.cyan}55`,
          borderRadius: "50%",
          scale: interpolate(frame, [0, 90], [0.9, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 420,
          height: 420,
          left: -220,
          bottom: -240,
          border: `2px solid ${COLORS.yellow}55`,
          borderRadius: "50%",
          rotate: `${frame / 28}deg`,
        }}
      />
    </AbsoluteFill>
  );
}

function BrandBug() {
  return (
    <div
      style={{
        position: "absolute",
        left: 62,
        top: 50,
        padding: 8,
        background: "rgba(255,248,233,.96)",
        borderRadius: 8,
        boxShadow: `6px 6px 0 ${COLORS.coral}`,
      }}
    >
      <Img
        src={staticFile("trace-logo-horizontal.png")}
        style={{width: 190, height: 88, objectFit: "contain"}}
      />
    </div>
  );
}

function SectionHeading({section}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        top: 208,
        maxWidth: 750,
        opacity: interpolate(frame, [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [0, 18], ["0px 30px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <div
        style={{
          color: COLORS.cyan,
          fontFamily: "Arial, sans-serif",
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: 4,
          marginBottom: 20,
        }}
      >
        {section.eyebrow}
      </div>
      <div
        style={{
          color: COLORS.white,
          fontFamily: "Arial, sans-serif",
          fontSize: 69,
          fontWeight: 950,
          letterSpacing: -2,
          lineHeight: 1.04,
          textShadow: "0 8px 26px rgba(0,0,0,.32)",
        }}
      >
        {section.title}
      </div>
    </div>
  );
}

function Tile({children, accent = COLORS.yellow, large = false}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: large ? 142 : 112,
        padding: large ? "28px 34px" : "22px 26px",
        color: COLORS.white,
        background: "linear-gradient(145deg, rgba(29,52,87,.98), rgba(15,29,55,.98))",
        border: `2px solid ${accent}`,
        borderRadius: 14,
        boxShadow: `9px 9px 0 rgba(0,0,0,.22)`,
        fontFamily: "Arial, sans-serif",
        fontSize: large ? 36 : 29,
        fontWeight: 900,
        lineHeight: 1.12,
        letterSpacing: 0.4,
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

function Artwork({visual}) {
  if (visual === "opening") {
    return (
      <div style={{position: "absolute", right: 105, top: 240, width: 700, height: 540}}>
        <div
          style={{
            height: "100%",
            padding: 24,
            border: `8px solid ${COLORS.white}`,
            borderRadius: 44,
            background: "#080f20",
            boxShadow: `18px 18px 0 ${COLORS.coral}`,
          }}
        >
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              border: `4px solid ${COLORS.cyan}`,
              borderRadius: 25,
              background: "radial-gradient(ellipse, #233e68, #101b34)",
            }}
          >
            <div style={{color: COLORS.yellow, fontSize: 28, fontWeight: 900, letterSpacing: 6}}>
              THE CARTOON CHANNEL
            </div>
            <div style={{color: COLORS.white, fontSize: 78, fontWeight: 950, letterSpacing: -2, marginTop: 16}}>
              BOOMERANG
            </div>
            <div style={{color: COLORS.cyan, fontSize: 25, fontWeight: 850, letterSpacing: 4, marginTop: 26}}>
              CLASSICS • GENERATIONS • MEMORIES
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visual === "report") {
    return (
      <div style={{position: "absolute", right: 104, top: 286, width: 710}}>
        <div style={{display: "flex", gap: 18, marginBottom: 26}}>
          <Tile accent={COLORS.coral} large>JAN 1<br />2027</Tile>
          <Tile accent={COLORS.yellow} large>REPORTED<br />SCHEDULE SHIFT</Tile>
        </div>
        <Tile accent={COLORS.cyan}>MORE CARTOON NETWORK PROGRAMMING?</Tile>
        <div style={{color: COLORS.muted, fontFamily: "Arial, sans-serif", fontSize: 22, fontWeight: 700, marginTop: 22}}>
          REPORTING IS NOT A NETWORK CONFIRMATION
        </div>
      </div>
    );
  }

  if (visual === "classics") {
    return (
      <div style={{position: "absolute", right: 102, top: 252, width: 716}}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 18}}>
          <Tile accent={COLORS.violet}>ADVENTURE<br />TIME</Tile>
          <Tile accent={COLORS.cyan}>REGULAR<br />SHOW</Tile>
          <Tile accent={COLORS.coral}>TEEN TITANS<br />GO!</Tile>
        </div>
        <div style={{display: "grid", gap: 15}}>
          <Tile accent={COLORS.yellow} large>SCOOBY-DOO</Tile>
          <Tile accent={COLORS.cyan} large>TOM AND JERRY</Tile>
          <Tile accent={COLORS.coral} large>LOONEY TUNES</Tile>
        </div>
      </div>
    );
  }

  if (visual === "streaming") {
    return (
      <div style={{position: "absolute", right: 105, top: 300, width: 710}}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18}}>
          <Tile accent={COLORS.coral} large>2024<br />SERVICE CLOSED</Tile>
          <Tile accent={COLORS.cyan} large>LIBRARY<br />MOVED TO MAX</Tile>
        </div>
        <div style={{height: 5, margin: "34px 14px", background: `linear-gradient(90deg, ${COLORS.coral}, ${COLORS.cyan})`}} />
        <div style={{display: "flex", justifyContent: "space-between", color: COLORS.white, fontSize: 22, fontWeight: 900}}>
          <span>STANDALONE APP</span>
          <span>STREAMING CATALOG</span>
        </div>
      </div>
    );
  }

  if (visual === "alternatives") {
    return (
      <div style={{position: "absolute", right: 105, top: 340, width: 710}}>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22}}>
          <Tile accent={COLORS.yellow} large>MeTV<br />TOONS</Tile>
          <Tile accent={COLORS.violet} large>SELECTED<br />STREAMING<br />LIBRARIES</Tile>
        </div>
        <div style={{color: COLORS.muted, fontFamily: "Arial, sans-serif", fontSize: 24, fontWeight: 800, textAlign: "center", marginTop: 30}}>
          AVAILABILITY VARIES BY TITLE AND PLATFORM
        </div>
      </div>
    );
  }

  return (
    <div style={{position: "absolute", right: 98, top: 336, width: 740}}>
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20}}>
        <Tile accent={COLORS.yellow} large>CLASSIC<br />CARTOONS</Tile>
        <Tile accent={COLORS.cyan} large>NEWER<br />CARTOONS</Tile>
      </div>
      <div
        style={{
          color: COLORS.white,
          fontFamily: "Arial, sans-serif",
          fontSize: 50,
          fontWeight: 950,
          letterSpacing: 4,
          textAlign: "center",
          marginTop: 40,
          padding: "20px 28px",
          border: `3px solid ${COLORS.coral}`,
          borderRadius: 18,
          background: "rgba(11,21,48,.85)",
        }}
      >
        THEY CAN COEXIST
      </div>
    </div>
  );
}

function ChapterScene({section, index}) {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Background />
      <BrandBug />
      <div
        style={{
          position: "absolute",
          top: 70,
          right: 76,
          color: COLORS.muted,
          fontFamily: "Arial, sans-serif",
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 3,
        }}
      >
        {String(index + 1).padStart(2, "0")} / {String(SECTIONS.length).padStart(2, "0")}
      </div>
      <SectionHeading section={section} />
      <Artwork visual={section.visual} />
      <div
        style={{
          position: "absolute",
          left: 75,
          bottom: 98,
          width: 780,
          height: 4,
          background: "rgba(255,255,255,.2)",
          borderRadius: 4,
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}%`,
            height: "100%",
            background: COLORS.yellow,
            borderRadius: 4,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 75,
          bottom: 60,
          color: COLORS.muted,
          fontFamily: "Arial, sans-serif",
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: 3,
        }}
      >
        TRACE THE RATER · MEDIA &amp; LIFESTYLE JOURNALISM
      </div>
    </AbsoluteFill>
  );
}

function CaptionTrack() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeMs = (frame / fps) * 1000;
  const caption = captions.find((item) => timeMs >= item.startMs && timeMs < item.endMs);
  if (!caption) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 500,
        right: 170,
        bottom: 134,
        display: "flex",
        justifyContent: "center",
        color: COLORS.white,
        fontFamily: "Arial, sans-serif",
        fontSize: 35,
        fontWeight: 850,
        lineHeight: 1.2,
        textAlign: "center",
        textShadow: "0 3px 8px rgba(0,0,0,.9)",
        WebkitTextStroke: "1px rgba(0,0,0,.45)",
      }}
    >
      <span style={{padding: "5px 16px", background: "rgba(5,11,26,.42)", borderRadius: 8}}>
        {caption.text}
      </span>
    </div>
  );
}

export const BoomerangClassics = () => (
  <AbsoluteFill style={{backgroundColor: COLORS.ink}}>
    <Audio name="Trace narration" src={staticFile("narration.wav")} volume={1} />
    {SECTIONS.map((section, index) => (
      <Sequence
        key={section.id}
        name={section.title}
        from={section.from}
        durationInFrames={section.durationInFrames}
      >
        <ChapterScene section={section} index={index} />
      </Sequence>
    ))}
    <CaptionTrack />
  </AbsoluteFill>
);
