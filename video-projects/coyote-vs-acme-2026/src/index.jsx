import React from "react";
import "@fontsource/league-spartan/700.css";
import {
  AbsoluteFill,
  Audio,
  Img,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import production from "../production.json";
import captions from "../public/production-captions.json";
import timing from "../public/production-timing.json";
import durationData from "../public/narration-duration.json";

export const FPS = 30;
export const INTRO_FRAMES = production.introSeconds * FPS;
export const NARRATION_FRAMES = Math.round(durationData.durationSeconds * FPS);
export const OUTRO_FRAMES = production.outroSeconds * FPS;
export const DURATION_IN_FRAMES = INTRO_FRAMES + NARRATION_FRAMES + OUTRO_FRAMES;

const COLORS = {
  blue: "#1423FF",
  yellow: "#FFE800",
  black: "#080910",
  white: "#FAF9F4",
  muted: "#AEB5C8",
  red: "#FF5364",
};

const timedSections = production.sections.map((section, index) => {
  const sectionTime = timing.sections[index];
  const start = INTRO_FRAMES + Math.round((sectionTime.startMs / 1000) * FPS);
  const end = INTRO_FRAMES + Math.round((sectionTime.endMs / 1000) * FPS);
  return {...section, from: start, duration: Math.max(1, end - start)};
});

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

function Stage({children, chapter, progress = 0, animateLogo = false}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logoReveal = animateLogo
    ? spring({frame: frame - 3, fps, config: {damping: 15, stiffness: 140}})
    : 1;
  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: "radial-gradient(ellipse at 68% 42%, #172554 0%, #0B1020 42%, #080910 78%)",
        color: COLORS.white,
        fontFamily: "League Spartan, Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.12,
          backgroundImage: "linear-gradient(#FFFFFF20 1px, transparent 1px), linear-gradient(90deg, #FFFFFF20 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          translate: `${interpolate(frame, [0, 900], [0, -30], {extrapolateRight: "clamp"})}px 0px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          right: -370 + Math.sin(frame / 70) * 22,
          top: 135,
          border: "2px solid #1423FF66",
          borderRadius: "50%",
          boxShadow: "0 0 0 70px #1423FF14, 0 0 0 145px #1423FF0B",
        }}
      />
      <div style={{position: "absolute", inset: 30, border: "1px solid #FFFFFF1A"}} />
      <div
        style={{
          position: "absolute",
          left: 58,
          right: 58,
          top: 26,
          height: 92,
          display: "flex",
          alignItems: "center",
          zIndex: 5,
        }}
      >
        <div
          style={{
            opacity: logoReveal,
            scale: `${interpolate(logoReveal, [0, 1], [0.82, 1])}`,
            translate: `${interpolate(logoReveal, [0, 1], [-24, 0])}px 0px`,
          }}
        >
          <Logo width={210} />
        </div>
        <div
          style={{
            marginLeft: "auto",
            padding: "9px 16px",
            border: "1px solid #FFFFFF40",
            color: COLORS.yellow,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 2.5,
          }}
        >
          MOVIE REVIEW&nbsp; / &nbsp;2026
        </div>
      </div>
      {children}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          bottom: 30,
          zIndex: 6,
          display: "flex",
          alignItems: "center",
          gap: 18,
          color: COLORS.muted,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 1.6,
        }}
      >
        <span style={{minWidth: 290}}>TRACE THE RATER&nbsp; • &nbsp;{chapter}</span>
        <div style={{height: 3, flex: 1, background: "#FFFFFF22"}}>
          <div
            style={{
              width: `${Math.min(1, Math.max(0, progress)) * 100}%`,
              height: "100%",
              background: COLORS.yellow,
            }}
          />
        </div>
        <span style={{color: COLORS.white, minWidth: 44, textAlign: "right"}}>
          {String(Math.round(progress * 100)).padStart(2, "0")}%
        </span>
      </div>
    </AbsoluteFill>
  );
}

function Intro() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = spring({frame: frame - 4, fps, config: {damping: 18, stiffness: 100}});
  const pulse = 1 + Math.sin(frame / 5) * 0.025;
  return (
    <Stage chapter="THE REVIEW" progress={0} animateLogo>
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 190,
          bottom: 118,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 70,
        }}
      >
        <div
          style={{
            width: 800,
            opacity: reveal,
            translate: `${interpolate(reveal, [0, 1], [-34, 0])}px 0px`,
          }}
        >
          <div
            style={{
              color: COLORS.yellow,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 5,
              marginBottom: 24,
            }}
          >
            A TRACE THE RATER REVIEW
          </div>
          <div style={{fontSize: 82, lineHeight: 0.95, fontWeight: 700, letterSpacing: -1}}>
            COYOTE
            <br />
            <span style={{color: COLORS.yellow}}>VS. ACME</span>
          </div>
          <div
            style={{
              width: 610,
              height: 8,
              marginTop: 24,
              background: `linear-gradient(90deg, ${COLORS.blue} 0 28%, ${COLORS.yellow} 28% 100%)`,
            }}
          />
          <div style={{fontSize: 37, fontWeight: 700, marginTop: 25}}>
            A Looney Tunes Movie That Delivers!
          </div>
        </div>
        <div
          style={{
            width: 600,
            height: 450,
            display: "grid",
            placeItems: "center",
            position: "relative",
            scale: `${pulse}`,
            opacity: reveal,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 390,
              height: 390,
              borderRadius: "50%",
              border: `3px solid ${COLORS.blue}`,
              boxShadow: `0 0 0 24px #1423FF18, 0 0 70px #1423FF77`,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 285,
              height: 285,
              borderRadius: "50%",
              border: `2px dashed ${COLORS.yellow}`,
              rotate: `${frame * 0.35}deg`,
            }}
          />
          <div style={{position: "relative", textAlign: "center"}}>
            <div style={{color: COLORS.yellow, fontSize: 38, fontWeight: 700, letterSpacing: 3}}>
              DING DING DING!
            </div>
            <div style={{fontSize: 28, fontWeight: 700, marginTop: 10}}>
              It's Trace The Rater time!
            </div>
            <div style={{fontSize: 80, lineHeight: 1, marginTop: 25}}>★ ★ ★</div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

function SceneHeading({section}) {
  const lines = section.title.split("\n");
  return (
    <div style={{maxWidth: 800}}>
      <div
        style={{
          color: COLORS.yellow,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 3.2,
          marginBottom: 22,
        }}
      >
        {section.eyebrow}
      </div>
      <div style={{fontSize: 76, fontWeight: 700, lineHeight: 0.98, letterSpacing: -0.5}}>
        {lines.map((line) => (
          <div key={line} style={{color: line.includes(section.highlight) ? COLORS.yellow : COLORS.white}}>
            {line}
          </div>
        ))}
      </div>
      <div
        style={{
          width: 270,
          height: 7,
          marginTop: 28,
          background: `linear-gradient(90deg, ${COLORS.blue} 0 35%, ${COLORS.yellow} 35% 100%)`,
        }}
      />
    </div>
  );
}

function ArtPanel({children}) {
  return (
    <div
      style={{
        position: "absolute",
        left: 1010,
        top: 218,
        width: 770,
        height: 610,
        overflow: "hidden",
        border: "2px solid #FFFFFF36",
        background: "linear-gradient(145deg, #111A33 0%, #10172B 100%)",
        boxShadow: "16px 18px 0 #1423FF44",
      }}
    >
      {children}
    </div>
  );
}

function ReviewArt() {
  return (
    <ArtPanel>
      <div style={{position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 40%, #1423FF55, transparent 60%)"}} />
      <div style={{position: "absolute", left: 46, top: 48, color: COLORS.muted, fontSize: 17, letterSpacing: 3}}>
        THE TRACE THE RATER VERDICT
      </div>
      <div style={{position: "absolute", left: 48, top: 122, fontSize: 75, fontWeight: 700, lineHeight: 0.95}}>
        <span style={{color: COLORS.yellow}}>AMAZING</span>
        <br />
        STORY.
        <br />
        BIG LAUGHS.
      </div>
      <div style={{position: "absolute", right: 48, bottom: 53, color: COLORS.yellow, fontSize: 60}}>
        ★ ★ ★ ★ ★
      </div>
      <div style={{position: "absolute", left: 49, bottom: 52, color: COLORS.white, fontSize: 22, fontWeight: 700, letterSpacing: 2}}>
        COURTROOM COMEDY&nbsp; × &nbsp;CARTOON CHAOS
      </div>
    </ArtPanel>
  );
}

function CaseArt() {
  const frame = useCurrentFrame();
  return (
    <ArtPanel>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 88,
          width: 340,
          height: 430,
          padding: 28,
          boxSizing: "border-box",
          color: COLORS.black,
          background: COLORS.white,
          boxShadow: "12px 14px 0 #0008",
          rotate: "-3deg",
          translate: `0px ${Math.sin(frame / 18) * 4}px`,
        }}
      >
        <div style={{fontSize: 19, letterSpacing: 3, fontWeight: 700, color: COLORS.blue}}>IN THE COURT OF</div>
        <div style={{fontSize: 34, marginTop: 25, fontWeight: 700}}>WILE E. COYOTE</div>
        <div style={{fontSize: 22, marginTop: 5}}>v. ACME CORPORATION</div>
        <div style={{height: 2, background: COLORS.black, margin: "25px 0"}} />
        <div style={{fontSize: 19, lineHeight: 1.45, fontWeight: 700}}>COMPLAINT<br />FOR ACCOUNTABILITY</div>
        <div style={{marginTop: 24, height: 10, background: "#1717171C"}} />
        <div style={{marginTop: 12, height: 10, width: "82%", background: "#1717171C"}} />
        <div style={{marginTop: 12, height: 10, width: "66%", background: "#1717171C"}} />
        <div style={{position: "absolute", right: 22, bottom: 17, color: COLORS.red, fontSize: 27, rotate: "-13deg"}}>FILED</div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 54,
          top: 196,
          width: 255,
          height: 208,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(145deg,#F1BD75,#C8803A)",
          border: "3px solid #1B1B20",
          boxShadow: "11px 12px 0 #0007",
          rotate: "4deg",
        }}
      >
        <div style={{position: "absolute", inset: 16, border: "2px dashed #462B1E"}} />
        <div style={{textAlign: "center", color: "#171116", position: "relative"}}>
          <div style={{fontSize: 53, lineHeight: 1, fontWeight: 700}}>ACME</div>
          <div style={{fontSize: 16, letterSpacing: 2, marginTop: 11}}>PRODUCT EVIDENCE</div>
        </div>
      </div>
      <div style={{position: "absolute", right: 73, bottom: 73, color: COLORS.yellow, fontSize: 20, fontWeight: 700, letterSpacing: 2}}>
        YEARS OF BAD LUCK → ONE BIG CASE
      </div>
    </ArtPanel>
  );
}

function CourtroomArt() {
  const frame = useCurrentFrame();
  return (
    <ArtPanel>
      <svg width="100%" height="100%" viewBox="0 0 770 610" style={{position: "absolute", inset: 0}}>
        <path d="M75 186 L385 70 L695 186 Z" fill="#FFE800" opacity="0.94" />
        <path d="M106 194 H664" stroke="#FAF9F4" strokeWidth="10" />
        {[135, 258, 381, 504, 627].map((x) => (
          <g key={x}>
            <rect x={x} y="202" width="72" height="235" fill="#F6F3E9" opacity="0.94" />
            <path d={`M${x - 10} 202 H${x + 82} M${x - 12} 438 H${x + 84}`} stroke="#1423FF" strokeWidth="8" />
          </g>
        ))}
        <path d="M80 450 H690 L730 492 H40 Z" fill="#1423FF" />
        <path d="M245 509 H525 L560 545 H210 Z" fill="#FFE800" />
        <path d="M166 571 H602" stroke="#FAF9F4" strokeWidth="6" opacity=".8" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 264,
          top: 220,
          color: COLORS.yellow,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          rotate: `${Math.sin(frame / 11) * 2}deg`,
        }}
      >
        ORDER IN THE COURT
      </div>
      <div style={{position: "absolute", left: 151, bottom: 77, fontSize: 18, color: COLORS.white, letterSpacing: 3}}>
        CONFLICT&nbsp; • &nbsp;ARGUMENTS&nbsp; • &nbsp;REVELATIONS
      </div>
    </ArtPanel>
  );
}

function ConspiracyArt() {
  const frame = useCurrentFrame();
  return (
    <ArtPanel>
      <svg width="100%" height="100%" viewBox="0 0 770 610" style={{position: "absolute", inset: 0}}>
        <path d="M170 178 L375 285 L606 176 M170 178 L194 442 L375 285 L570 442 L606 176" fill="none" stroke="#FF5364" strokeWidth="5" strokeDasharray="9 10" opacity=".9" />
        <path d="M194 442 L570 442 M375 285 L606 176" fill="none" stroke="#FFE800" strokeWidth="4" opacity=".7" />
        {[[170,178],[606,176],[194,442],[570,442]].map(([x,y])=>(
          <circle key={`${x}-${y}`} cx={x} cy={y} r="19" fill="#FFE800" stroke="#080910" strokeWidth="6" />
        ))}
        <circle cx="375" cy="285" r="52" fill="#1423FF" stroke="#FAF9F4" strokeWidth="6" />
      </svg>
      <div style={{position: "absolute", left: 304, top: 258, width: 142, textAlign: "center", fontSize: 20, fontWeight: 700}}>ACME</div>
      <div style={{position: "absolute", left: 51, top: 91, padding: "15px 20px", background: COLORS.white, color: COLORS.black, fontSize: 17, fontWeight: 700, rotate: `${Math.sin(frame / 14) * 1.5}deg`}}>
        PRODUCT FAILURES
      </div>
      <div style={{position: "absolute", right: 40, top: 86, padding: "15px 20px", background: COLORS.yellow, color: COLORS.black, fontSize: 17, fontWeight: 700}}>
        INTERNAL FILES
      </div>
      <div style={{position: "absolute", left: 60, bottom: 86, padding: "15px 20px", background: COLORS.blue, color: COLORS.white, fontSize: 17, fontWeight: 700}}>
        HIDDEN HISTORY
      </div>
      <div style={{position: "absolute", right: 45, bottom: 83, padding: "15px 20px", background: COLORS.white, color: COLORS.black, fontSize: 17, fontWeight: 700}}>
        FOLLOW THE EVIDENCE
      </div>
    </ArtPanel>
  );
}

function EnsembleArt() {
  const names = [
    ["BUGS BUNNY", COLORS.yellow],
    ["ROAD RUNNER", COLORS.blue],
    ["TWEETY", COLORS.white],
    ["GRANNY", COLORS.red],
  ];
  return (
    <ArtPanel>
      <div style={{position: "absolute", left: 47, top: 45, color: COLORS.muted, fontSize: 17, letterSpacing: 3}}>
        A GROWING CAST OF FAMILIAR FACES
      </div>
      <div style={{position: "absolute", left: 48, right: 48, top: 119, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20}}>
        {names.map(([name, color], index) => (
          <div key={name} style={{
            height: 144,
            boxSizing: "border-box",
            padding: 23,
            display: "flex",
            alignItems: "flex-end",
            border: `2px solid ${color}`,
            background: index % 2 ? "#1423FF28" : "#FFFFFF0A",
            boxShadow: `7px 7px 0 ${color}22`,
            color,
            fontSize: 25,
            fontWeight: 700,
            letterSpacing: 1.3,
          }}>
            {name}
          </div>
        ))}
      </div>
      <div style={{position: "absolute", left: 50, bottom: 45, color: COLORS.white, fontSize: 20, fontWeight: 700, letterSpacing: 2}}>
        AND MORE LOONEY TUNES CHARACTERS JOIN THE STORY
      </div>
    </ArtPanel>
  );
}

function AccountabilityArt() {
  const frame = useCurrentFrame();
  const tilt = Math.sin(frame / 17) * 3;
  return (
    <ArtPanel>
      <svg width="100%" height="100%" viewBox="0 0 770 610" style={{position: "absolute", inset: 0}}>
        <path d="M382 112 V465 M251 470 H513 M304 176 H460" stroke="#FAF9F4" strokeWidth="13" strokeLinecap="round" />
        <path d={`M385 164 L218 ${198 + tilt} M385 164 L552 ${198 - tilt}`} stroke="#FFE800" strokeWidth="9" strokeLinecap="round" />
        <path d={`M218 ${198 + tilt} L158 325 H278 Z`} fill="#1423FF" stroke="#FAF9F4" strokeWidth="5" />
        <path d={`M552 ${198 - tilt} L492 325 H612 Z`} fill="#FFE800" stroke="#FAF9F4" strokeWidth="5" />
        <circle cx="385" cy="145" r="32" fill="#FF5364" stroke="#FAF9F4" strokeWidth="7" />
        <path d="M284 495 H487 L531 528 H241 Z" fill="#1423FF" />
        <path d="M142 350 H294 M476 350 H628" stroke="#FAF9F4" strokeWidth="5" opacity=".7" />
      </svg>
      <div style={{position: "absolute", left: 64, bottom: 54, color: COLORS.yellow, fontSize: 23, letterSpacing: 4, fontWeight: 700}}>
        ACCOUNTABILITY IS THE POINT
      </div>
    </ArtPanel>
  );
}

function DeterminationArt() {
  const frame = useCurrentFrame();
  return (
    <ArtPanel>
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(165deg, transparent 52%, #1423FF24 52% 100%)"}} />
      <svg width="100%" height="100%" viewBox="0 0 770 610" style={{position: "absolute", inset: 0}}>
        <path d="M105 493 C208 405 167 341 297 277 S421 227 504 168 S613 133 675 94" fill="none" stroke="#FFE800" strokeWidth="7" strokeDasharray="15 18" />
        <path d="M74 535 L216 425 L328 500 M410 493 L535 369 L700 495" fill="none" stroke="#1423FF" strokeWidth="22" opacity=".78" />
        <path d="M110 529 H675" stroke="#FAF9F4" strokeWidth="3" opacity=".35" />
        {[0,1,2,3,4].map((step) => (
          <g key={step} transform={`translate(${138 + step * 94} ${442 - step * 68}) rotate(-28)`} fill="#FAF9F4">
            <ellipse cx="0" cy="0" rx="14" ry="20" />
            <circle cx="-16" cy="-19" r="6" /><circle cx="-5" cy="-27" r="6" />
            <circle cx="7" cy="-27" r="6" /><circle cx="17" cy="-18" r="6" />
          </g>
        ))}
      </svg>
      <div style={{position: "absolute", right: 52, top: 58, width: 249, padding: 18, background: COLORS.yellow, color: COLORS.black, fontSize: 20, fontWeight: 700, rotate: "3deg"}}>
        STAND UP FOR YOURSELF
      </div>
    </ArtPanel>
  );
}

function CanyonArt() {
  const frame = useCurrentFrame();
  return (
    <ArtPanel>
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(180deg,#131D40 0%,#1A2E63 45%,#E17B54 46%,#F5BB69 100%)"}} />
      <div style={{position: "absolute", top: 79, right: 94, width: 115, height: 115, borderRadius: "50%", background: COLORS.yellow, boxShadow: "0 0 48px #FFE80077"}} />
      <svg width="100%" height="100%" viewBox="0 0 770 610" style={{position: "absolute", inset: 0}}>
        <path d="M0 279 L108 212 L181 262 L287 150 L374 240 L492 128 L598 246 L683 186 L770 244 V610 H0 Z" fill="#663B50" />
        <path d="M0 346 L101 296 L194 358 L298 240 L398 340 L489 261 L596 354 L708 282 L770 325 V610 H0 Z" fill="#9A4D46" />
        <path d="M0 428 L131 368 L242 432 L357 334 L465 421 L582 353 L695 424 L770 398 V610 H0 Z" fill="#C65E42" />
        <path d="M0 505 Q145 467 290 504 T580 497 T770 470 V610 H0 Z" fill="#E79550" />
        <path d="M-20 558 C180 510 279 579 390 527 S605 489 790 532" fill="none" stroke="#FFE800" strokeWidth="7" strokeDasharray="12 16" strokeDashoffset={frame * 0.8} />
      </svg>
      <div style={{position: "absolute", left: 32, top: 35, padding: "11px 14px", background: "#080910D9", color: COLORS.yellow, fontSize: 15, letterSpacing: 2, fontWeight: 700}}>
        ACME EXPOSED&nbsp; • &nbsp;CHARACTERS FREE
      </div>
      <div style={{position: "absolute", right: 32, top: 35, padding: "11px 14px", background: "#080910D9", color: COLORS.white, fontSize: 15, letterSpacing: 2, fontWeight: 700}}>
        BACK TO THE CANYON
      </div>
      <svg width="104" height="118" viewBox="0 0 104 118" style={{position: "absolute", right: 40, top: 106, filter: "drop-shadow(0 5px 8px #0008)"}}>
        <path d="M27 48 V30 A24 24 0 0 1 74 21" fill="none" stroke="#FFE800" strokeWidth="9" strokeLinecap="round" strokeDasharray="49 19" />
        <rect x="17" y="46" width="70" height="61" rx="8" fill="#1423FF" stroke="#FAF9F4" strokeWidth="5" />
        <circle cx="52" cy="72" r="6" fill="#FFE800" />
        <path d="M52 78 V92" stroke="#FFE800" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <div style={{position: "absolute", right: 44, bottom: 44, color: COLORS.white, fontSize: 18, letterSpacing: 2, opacity: 0.88}}>
        {frame % 60 < 30 ? "HOMEWARD →" : "→ HOMEWARD"}
      </div>
    </ArtPanel>
  );
}

function StoryArt() {
  const steps = [
    {number: "01", label: "CLASSIC\nRUNNING GAG", color: COLORS.white},
    {number: "02", label: "COURTROOM\nCOMEDY", color: COLORS.blue},
    {number: "03", label: "A CASE FOR\nJUSTICE", color: COLORS.yellow},
  ];
  return (
    <ArtPanel>
      <div style={{position: "absolute", left: 44, top: 45, color: COLORS.muted, fontSize: 17, letterSpacing: 3}}>
        THE STORY BUILDS ON A CLASSIC
      </div>
      <div style={{position: "absolute", left: 40, right: 40, top: 150, display: "flex", gap: 14, alignItems: "center"}}>
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div style={{height: 255, flex: 1, padding: 20, boxSizing: "border-box", border: `2px solid ${step.color}`, background: "#FFFFFF09", display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
              <span style={{fontSize: 22, color: step.color, fontWeight: 700}}>{step.number}</span>
              <span style={{fontSize: 25, fontWeight: 700, lineHeight: 1.05, whiteSpace: "pre-line"}}>{step.label}</span>
            </div>
            {index < steps.length - 1 && <div style={{fontSize: 34, color: COLORS.yellow}}>→</div>}
          </React.Fragment>
        ))}
      </div>
      <div style={{position: "absolute", left: 45, bottom: 80, color: COLORS.yellow, fontSize: 24, fontWeight: 700, letterSpacing: 3}}>
        ACCOUNTABILITY + JUSTICE
      </div>
    </ArtPanel>
  );
}

function VerdictArt() {
  return (
    <ArtPanel>
      <div style={{position: "absolute", left: 45, top: 43, color: COLORS.muted, fontSize: 17, letterSpacing: 3}}>
        TRACE'S PERSONAL COMPARISON
      </div>
      <div style={{position: "absolute", left: 44, right: 44, top: 129, display: "flex", alignItems: "stretch", gap: 18}}>
        <div style={{flex: 1, minHeight: 265, padding: 24, boxSizing: "border-box", border: `2px solid ${COLORS.blue}`, background: "#1423FF24"}}>
          <div style={{fontSize: 19, color: COLORS.blue, fontWeight: 700, letterSpacing: 2}}>THIS REVIEW</div>
          <div style={{fontSize: 32, lineHeight: 1.03, marginTop: 26, fontWeight: 700}}>COYOTE<br />VS. ACME</div>
          <div style={{fontSize: 34, color: COLORS.yellow, marginTop: 34}}>★★★★★</div>
        </div>
        <div style={{alignSelf: "center", color: COLORS.yellow, fontSize: 34, fontWeight: 700}}>=</div>
        <div style={{flex: 1, minHeight: 265, padding: 24, boxSizing: "border-box", border: `2px solid ${COLORS.yellow}`, background: "#FFE80014"}}>
          <div style={{fontSize: 19, color: COLORS.yellow, fontWeight: 700, letterSpacing: 2}}>THE COMPARISON</div>
          <div style={{fontSize: 31, lineHeight: 1.04, marginTop: 26, fontWeight: 700}}>THE DAY THE<br />EARTH BLEW UP</div>
          <div style={{fontSize: 34, color: COLORS.yellow, marginTop: 32}}>★★★★★</div>
        </div>
      </div>
      <div style={{position: "absolute", left: 46, bottom: 69, color: COLORS.white, fontSize: 20, fontWeight: 700, letterSpacing: 2}}>
        TWO GREAT LOONEY TUNES MOVIES
      </div>
    </ArtPanel>
  );
}

function SignoffArt({frame}) {
  return (
    <ArtPanel>
      <div style={{position: "absolute", inset: 0, display: "grid", placeItems: "center", background: "radial-gradient(circle at center, #1423FF55, transparent 65%)"}}>
        <div style={{textAlign: "center", scale: `${1 + Math.sin(frame / 6) * 0.03}`}}>
          <div style={{fontSize: 56, color: COLORS.yellow, fontWeight: 700, letterSpacing: 2}}>DING DING DING!</div>
          <div style={{fontSize: 34, color: COLORS.white, marginTop: 16}}>It's Trace The Rater time!</div>
          <div style={{fontSize: 60, color: COLORS.yellow, marginTop: 24}}>★ ★ ★</div>
        </div>
      </div>
    </ArtPanel>
  );
}

function Artwork({section, frame}) {
  switch (section.visual) {
    case "review":
      return <ReviewArt />;
    case "case":
      return <CaseArt />;
    case "courtroom":
      return <CourtroomArt />;
    case "conspiracy":
      return <ConspiracyArt />;
    case "ensemble":
      return <EnsembleArt />;
    case "accountability":
      return <AccountabilityArt />;
    case "determination":
      return <DeterminationArt />;
    case "canyon":
      return <CanyonArt />;
    case "story":
      return <StoryArt />;
    case "verdict":
      return <VerdictArt />;
    default:
      return <SignoffArt frame={frame} />;
  }
}

function ReviewScene({section, index}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const entrance = spring({frame, fps, config: {damping: 17, stiffness: 110}});
  const opacity = interpolate(frame, [0, 7, 12], [0, 0.7, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Stage chapter={section.eyebrow} progress={(index + 1) / (production.sections.length + 1)}>
      <div
        style={{
          position: "absolute",
          left: 104,
          top: 264,
          width: 820,
          opacity,
          translate: `${interpolate(entrance, [0, 1], [-42, 0])}px 0px`,
        }}
      >
        <SceneHeading section={section} />
      </div>
      <div
        style={{
          opacity,
          scale: `${interpolate(entrance, [0, 1], [0.94, 1])}`,
          translate: `${interpolate(entrance, [0, 1], [44, 0])}px 0px`,
        }}
      >
        <Artwork section={section} frame={frame} />
      </div>
    </Stage>
  );
}

function Outro() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - 2, fps, config: {damping: 16, stiffness: 100}});
  return (
    <Stage chapter="SIGNING OFF" progress={1}>
      <div
        style={{
          position: "absolute",
          inset: "185px 120px 130px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: enter,
          scale: `${interpolate(enter, [0, 1], [0.94, 1])}`,
        }}
      >
        <Logo width={340} />
        <div style={{marginTop: 38, fontSize: 62, color: COLORS.yellow, fontWeight: 700}}>
          DING DING DING!
        </div>
        <div style={{marginTop: 13, fontSize: 34, color: COLORS.white, fontWeight: 700}}>
          It's Trace The Rater time!
        </div>
        <div style={{marginTop: 28, fontSize: 22, color: COLORS.muted, letterSpacing: 3}}>
          MOVIES&nbsp; • &nbsp;TELEVISION&nbsp; • &nbsp;CULTURE
        </div>
      </div>
    </Stage>
  );
}

function NarrationTrack() {
  return (
    <Sequence name="Narration — replaceable voice recording" from={INTRO_FRAMES} durationInFrames={NARRATION_FRAMES}>
      <Audio name="Narration" src={staticFile("narration.wav")} />
    </Sequence>
  );
}

function ScoreTrack() {
  const frame = useCurrentFrame();
  return (
    <Audio
      name="Original background score"
      src={staticFile("score.wav")}
      volume={interpolate(frame, [0, 30, DURATION_IN_FRAMES - 60, DURATION_IN_FRAMES], [0, production.scoreVolume, production.scoreVolume, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })}
    />
  );
}

function SoundEffectTrack() {
  return <Audio name="Intro and transition bells" src={staticFile("sound-effects.wav")} volume={0.75} />;
}

function CaptionTrack() {
  const frame = useCurrentFrame();
  const narrationFrame = frame - INTRO_FRAMES;
  const currentTimeMs = (narrationFrame / FPS) * 1000;
  const current = captions.captions.find((caption) => (
    currentTimeMs >= caption.startMs && currentTimeMs < caption.endMs
  ));
  if (!current) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 138,
        right: 138,
        bottom: 94,
        zIndex: 20,
        padding: "15px 26px",
        background: "rgba(8,9,16,.91)",
        borderLeft: `7px solid ${COLORS.yellow}`,
        color: COLORS.white,
        fontSize: 25,
        fontWeight: 700,
        lineHeight: 1.18,
        textAlign: "center",
        fontFamily: "League Spartan, Arial, sans-serif",
        boxShadow: "0 8px 22px #0007",
      }}
    >
      {current.text}
    </div>
  );
}

export function CoyoteVsAcmeReview() {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.black}}>
      <Sequence name="Animated brand and title" from={0} durationInFrames={INTRO_FRAMES}>
        <Intro />
      </Sequence>
      {timedSections.map((section, index) => (
        <Sequence
          key={section.id}
          name={section.eyebrow}
          from={section.from}
          durationInFrames={section.duration}
        >
          <ReviewScene section={section} index={index} />
        </Sequence>
      ))}
      <Sequence name="Trace The Rater sign-off" from={INTRO_FRAMES + NARRATION_FRAMES} durationInFrames={OUTRO_FRAMES}>
        <Outro />
      </Sequence>
      <NarrationTrack />
      <ScoreTrack />
      <SoundEffectTrack />
      <CaptionTrack />
    </AbsoluteFill>
  );
}
