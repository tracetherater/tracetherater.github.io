import React from "react";
import "@fontsource/league-spartan/700.css";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import production from "../production.json";
import durationData from "../public/narration-duration.json";
import captionData from "../public/production-captions.json";
import timingData from "../public/production-timing.json";

const COLORS = {
  blue: "#1747ff",
  yellow: "#ffd400",
  black: "#08090e",
  white: "#fffdf5",
  slate: "#171b28",
  muted: "#a9b0c2",
};

const FPS = 30;
const INTRO_FRAMES = production.introSeconds * FPS;
const NARRATION_FRAMES = Math.round(durationData.durationSeconds * FPS);
const OUTRO_FRAMES = production.outroSeconds * FPS;
const timedSections = production.sections.map((section, index) => {
  const timing = timingData.sections[index];
  const start = INTRO_FRAMES + Math.round((timing.startMs / 1000) * FPS);
  const end = INTRO_FRAMES + Math.round((timing.endMs / 1000) * FPS);
  return {...section, start, end, index};
});

const totalFrames = INTRO_FRAMES + NARRATION_FRAMES + OUTRO_FRAMES;

function Logo({width = 210}) {
  return (
    <Img
      src={staticFile("trace-the-rater-logo.png")}
      style={{
        width,
        height: width * 0.35,
        objectFit: "contain",
        backgroundColor: COLORS.white,
        padding: 5,
        boxSizing: "border-box",
      }}
    />
  );
}

function Background({frame}) {
  return (
    <AbsoluteFill style={{
      overflow: "hidden",
      background: `radial-gradient(ellipse at ${62 + Math.sin(frame / 130) * 4}% 42%, #18254d 0%, ${COLORS.black} 68%)`,
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        opacity: 0.14,
        backgroundImage: "linear-gradient(#ffffff16 1px, transparent 1px), linear-gradient(90deg, #ffffff16 1px, transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div style={{
        position: "absolute",
        width: 900,
        height: 900,
        right: -490 + Math.sin(frame / 80) * 24,
        top: 100,
        border: "2px solid #1747ff55",
        borderRadius: "50%",
        boxShadow: "0 0 0 70px #1747ff12, 0 0 0 145px #1747ff0c",
      }} />
    </AbsoluteFill>
  );
}

function Opening({frame}) {
  const reveal = spring({frame: frame - 8, fps: FPS, config: {damping: 20, stiffness: 85}});
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center"}}>
      <div style={{transform: `translateY(${(1 - reveal) * 32}px) scale(${0.96 + reveal * 0.04})`}}>
        <Logo width={320} />
        <div style={{
          marginTop: 32,
          color: COLORS.white,
          font: "700 30px/1 League Spartan, Arial, sans-serif",
          letterSpacing: 4,
        }}>
          {production.signature}
        </div>
        <div style={{
          marginTop: 38,
          color: COLORS.yellow,
          font: "700 66px/1.04 League Spartan, Arial, sans-serif",
          maxWidth: 1300,
        }}>
          {production.title}
        </div>
        <div style={{
          marginTop: 20,
          color: COLORS.white,
          font: "700 29px/1.2 League Spartan, Arial, sans-serif",
        }}>
          {production.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function EditorialVisual({section, frame}) {
  const {fps} = useVideoConfig();
  const scale = spring({frame, fps, config: {damping: 180}});
  const drift = Math.sin(frame / 34) * 10;

  if (section.image) {
    return (
      <div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        border: `3px solid ${COLORS.yellow}`,
        boxShadow: "18px 18px 0 #1747ff",
      }}>
        <Img
          src={staticFile(section.image)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${1.04 + Math.min(frame / 1200, 0.08)}) translateX(${drift}px)`,
          }}
        />
        <div style={{position: "absolute", inset: 0, background: "linear-gradient(180deg,#08090e22,#08090ecc)"}} />
        <div style={{
          position: "absolute",
          left: 18,
          right: 18,
          bottom: 14,
          padding: "8px 10px",
          background: "#08090ecf",
          color: COLORS.white,
          font: "700 15px/1.25 League Spartan, Arial, sans-serif",
          letterSpacing: 0.4,
        }}>{section.imageCredit}</div>
      </div>
    );
  }

  const cards = section.visualLabels.map((label, index) => ({
    label,
    color: [COLORS.yellow, COLORS.blue, COLORS.white][index],
    icon: `0${index + 1}`,
  }));

  return (
    <div style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 20,
      padding: 34,
      boxSizing: "border-box",
      transform: `translateY(${drift}px) scale(${0.94 + scale * 0.06})`,
    }}>
      {cards.map((card, index) => (
        <div key={card.icon} style={{
          position: "relative",
          flex: 1,
          height: 370 + (index === section.index % cards.length ? 40 : 0),
          padding: 27,
          boxSizing: "border-box",
          border: `2px solid ${card.color}`,
          background: index === section.index % cards.length ? "#1747ff55" : "#10131ecc",
          boxShadow: index === section.index % cards.length ? `8px 8px 0 ${COLORS.yellow}` : "none",
        }}>
          <div style={{color: card.color, font: "700 28px League Spartan, Arial, sans-serif"}}>{card.icon}</div>
          <div style={{
            position: "absolute",
            left: 28,
            right: 20,
            bottom: 34,
            color: COLORS.white,
            font: "700 26px/1.1 League Spartan, Arial, sans-serif",
          }}>{card.label}</div>
          <div style={{
            position: "absolute",
            right: 18,
            top: 72,
            width: 70 + index * 24,
            height: 70 + index * 24,
            border: `2px solid ${card.color}`,
            borderRadius: index === 1 ? 0 : "50%",
            opacity: 0.7,
            transform: `rotate(${frame * (index + 1) / 18}deg)`,
          }} />
        </div>
      ))}
    </div>
  );
}

function Chapter({section, sectionDuration}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = interpolate(frame, [0, 18], [0, 1], {extrapolateRight: "clamp"});
  const exit = interpolate(frame, [sectionDuration - 16, sectionDuration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleReveal = spring({frame: frame - 5, fps, config: {damping: 22, stiffness: 90}});

  return (
    <AbsoluteFill style={{opacity: Math.min(enter, exit)}}>
      <div style={{position: "absolute", left: 122, top: 114, right: 1040}}>
        <div style={{
          color: COLORS.yellow,
          font: "700 22px League Spartan, Arial, sans-serif",
          letterSpacing: 3,
          marginBottom: 21,
        }}>{section.eyebrow}</div>
        <div style={{
          color: COLORS.white,
          font: "700 62px/1.03 League Spartan, Arial, sans-serif",
          maxWidth: 800,
          textShadow: "0 6px 24px #0008",
          transform: `translateY(${(1 - titleReveal) * 22}px)`,
        }}>{section.title}</div>
        <div style={{
          width: 130,
          height: 7,
          background: COLORS.blue,
          borderRight: `38px solid ${COLORS.yellow}`,
          marginTop: 24,
        }} />
        <div style={{
          marginTop: 33,
          color: COLORS.muted,
          font: "700 21px League Spartan, Arial, sans-serif",
          letterSpacing: 3,
        }}>CHAPTER {String(section.index + 1).padStart(2, "0")} / {String(production.sections.length).padStart(2, "0")}</div>
      </div>
      <div style={{
        position: "absolute",
        top: 260,
        right: 132,
        width: 700,
        height: 540,
        border: `1px solid ${COLORS.white}33`,
        background: "linear-gradient(145deg,#141827cc,#08090ecc)",
      }}>
        <EditorialVisual section={section} frame={frame} />
      </div>
      <div style={{position: "absolute", top: 36, right: 42, borderBottom: `3px solid ${COLORS.yellow}`, paddingBottom: 8}}>
        <Logo width={175} />
      </div>
    </AbsoluteFill>
  );
}

function CaptionOverlay() {
  const frame = useCurrentFrame();
  const captionIndex = captionData.captions.findIndex((caption) => {
    const start = INTRO_FRAMES + Math.floor((caption.startMs / 1000) * FPS);
    const end = INTRO_FRAMES + Math.ceil((caption.endMs / 1000) * FPS);
    return frame >= start && frame < end;
  });
  const caption = captionData.captions[captionIndex];
  if (!caption) return null;

  return (
    <div style={{
      position: "absolute",
      bottom: 105,
      left: 260,
      right: 260,
      padding: "17px 30px",
      borderLeft: `7px solid ${COLORS.yellow}`,
      background: "#08090ee8",
      color: COLORS.white,
      textAlign: "center",
      font: "700 29px/1.2 League Spartan, Arial, sans-serif",
      textShadow: "0 2px 6px #000",
    }}>{caption.text}</div>
  );
}

function Closing() {
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center"}}>
      <div style={{color: COLORS.yellow, font: "700 52px League Spartan, Arial, sans-serif", letterSpacing: 4}}>
        YOUR TAKE?
      </div>
      <div style={{
        marginTop: 22,
        color: COLORS.white,
        font: "700 31px/1.3 League Spartan, Arial, sans-serif",
      }}>{production.signature}</div>
      <div style={{marginTop: 42}}><Logo width={280} /></div>
    </AbsoluteFill>
  );
}

export const TraceTheRaterProduction = () => {
  const frame = useCurrentFrame();
  const inIntro = frame < INTRO_FRAMES;
  const inOutro = frame >= INTRO_FRAMES + NARRATION_FRAMES;
  const progress = interpolate(
    frame,
    [INTRO_FRAMES, INTRO_FRAMES + NARRATION_FRAMES],
    [0, 1],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <AbsoluteFill style={{color: COLORS.white, fontFamily: "League Spartan, Arial, sans-serif"}}>
      <Background frame={frame} />
      {inIntro ? <Opening frame={frame} /> : inOutro ? <Closing /> : (
        <>
          {timedSections.map((section) => (
            <Sequence
              key={section.title}
              from={section.start}
              durationInFrames={section.end - section.start}
              layout="none"
            >
              <Chapter section={section} sectionDuration={section.end - section.start} />
            </Sequence>
          ))}
          <div style={{position: "absolute", left: 120, right: 120, bottom: 54, height: 4, background: "#ffffff38"}}>
            <div style={{width: `${progress * 100}%`, height: "100%", background: COLORS.yellow}} />
          </div>
          <CaptionOverlay />
        </>
      )}
      <Audio src={staticFile("score.wav")} volume={production.scoreVolume} />
      <Audio src={staticFile("sound-effects.wav")} volume={0.65} />
      <Sequence from={INTRO_FRAMES} durationInFrames={NARRATION_FRAMES} layout="none">
        <Audio src={staticFile("narration.wav")} volume={1} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const TRACE_THE_RATER_DURATION_IN_FRAMES = totalFrames;
