import React from "react";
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
import {useAudioData} from "@remotion/media-utils";
import audioMetadata from "../public/narration-duration.json";
import assetManifest from "../asset-manifest.json";

export const FPS = 30;
export const NARRATION_SECONDS = audioMetadata.durationSeconds;
export const INTRO_SECONDS = 4;
export const OUTRO_SECONDS = 16.544;
export const NARRATION_START_FRAME = INTRO_SECONDS * FPS;
export const DURATION_IN_FRAMES = Math.round(
  (INTRO_SECONDS + NARRATION_SECONDS + OUTRO_SECONDS) * FPS,
);

const C = {
  ink: "#071426",
  midnight: "#06101e",
  blue: "#0878dc",
  ice: "#c5eaff",
  yellow: "#ffd84d",
  white: "#fffaf0",
  red: "#e95656",
  green: "#5ecaa6",
};

const SCENE_SPECS = [
  {id: "opening", title: "THE HOLIDAY MAGIC THAT NEVER GETS OLD", date: "AN ANIMATED CHRISTMAS RETROSPECTIVE", art: "opening", weight: 0.07, accent: C.yellow},
  {id: "charlie", title: "A CHARLIE BROWN CHRISTMAS", date: "1965  •  A QUIET KIND OF WONDER", art: "hero", weight: 0.115, accent: C.ice},
  {id: "grinch", title: "HOW THE GRINCH STOLE CHRISTMAS!", date: "1966  •  A HOLIDAY CLASSIC", art: "hero", weight: 0.105, accent: C.green},
  {id: "mickeys-carol", title: "MICKEY'S CHRISTMAS CAROL", date: "1983  •  A STORYBOOK HOLIDAY", art: "hero", weight: 0.105, accent: C.yellow},
  {id: "once-upon", title: "MICKEY'S ONCE UPON A CHRISTMAS", date: "A NEW GENERATION OF TRADITION", art: "hero", weight: 0.105, accent: C.red},
  {id: "animaniacs", title: "ANIMANIACS CHRISTMAS", date: "A LITTLE COMEDY IN THE MIX", art: "hero", weight: 0.105, accent: C.ice},
  {id: "simpsons", title: "THE SIMPSONS AT CHRISTMAS", date: "A PRIME-TIME HOLIDAY TRADITION", art: "hero", weight: 0.105, accent: C.yellow},
  {id: "television", title: "A HOLIDAY ON EVERY SCREEN", date: "FROM FAMILY TV NIGHTS TO TODAY", art: "television", weight: 0.095, accent: C.blue},
  {id: "streaming", title: "THE NEXT GENERATION OF NOSTALGIA", date: "CLASSICS THAT KEEP FINDING AN AUDIENCE", art: "streaming", weight: 0.095, accent: C.green},
  {id: "finale", title: "THE MAGIC NEVER GETS OLD", date: "WHICH SPECIAL IS YOUR FAVORITE?", art: "finale", weight: 0.1, accent: C.red},
];

const weightTotal = SCENE_SPECS.reduce((total, scene) => total + scene.weight, 0);
let elapsed = 0;
const SCENES = SCENE_SPECS.map((scene, index) => {
  const start = elapsed;
  elapsed += index === SCENE_SPECS.length - 1
    ? NARRATION_SECONDS - elapsed
    : (scene.weight / weightTotal) * NARRATION_SECONDS;
  const asset = assetManifest.assets.find((entry) => entry.usedIn.includes(scene.id));
  return {...scene, start, end: elapsed, asset};
});

function seeded(index, salt = 0) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function Snowfall() {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 20}}>
      {Array.from({length: 62}, (_, index) => {
        const x = seeded(index) * 100;
        const size = 2 + seeded(index, 1) * 5;
        const speed = 0.55 + seeded(index, 2) * 1.45;
        const y = (seeded(index, 3) * 125 + frame * speed) % 120 - 10;
        const drift = Math.sin(frame / 49 + index) * 1.3;
        return (
          <span key={index} style={{
            position: "absolute", left: `${x + drift}%`, top: `${y}%`,
            width: size, height: size, borderRadius: "50%", background: C.white,
            opacity: 0.18 + seeded(index, 4) * 0.5, filter: "blur(.5px)",
          }} />
        );
      })}
    </div>
  );
}

function HolidayLights() {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 1920 132" style={{position: "absolute", zIndex: 30, top: 0, width: "100%", height: 132, overflow: "visible"}}>
      <path d="M-20 15 Q250 105 480 42 T960 50 T1440 28 T1940 58" fill="none" stroke="#1b2c3c" strokeWidth="8" />
      {Array.from({length: 17}, (_, i) => {
        const x = i * 120 - 14;
        const y = 44 + Math.sin(i * 0.71) * 29;
        const color = [C.red, C.yellow, C.green, C.blue][i % 4];
        const glow = 0.56 + (Math.sin(frame / 10 + i * 1.9) + 1) * 0.22;
        return <g key={i} style={{opacity: glow}}>
          <path d={`M${x} ${y - 10}v14`} stroke="#b3a980" strokeWidth="3" />
          <ellipse cx={x} cy={y + 11} rx="9" ry="15" fill={color} filter="url(#light-glow)" />
        </g>;
      })}
      <defs><filter id="light-glow"><feGaussianBlur stdDeviation="7" /></filter></defs>
    </svg>
  );
}

function BrandBug({large = false}) {
  const size = large ? 256 : 170;
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 18, padding: large ? "12px 20px" : "7px 12px",
      background: "rgba(4,13,25,.86)", border: `2px solid ${C.yellow}`,
      boxShadow: `7px 7px 0 ${C.blue}`, borderRadius: 4,
    }}>
      <Img src={staticFile("trace-the-rater-logo.png")} style={{width: size, height: large ? 88 : 58, objectFit: "contain", background: C.white, padding: 3, boxSizing: "border-box"}} />
      <div style={{color: C.white, fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: large ? 22 : 14, letterSpacing: 2, lineHeight: 1.2}}>
        TRACE THE RATER
        <div style={{color: C.yellow, fontSize: large ? 12 : 9, letterSpacing: 2, marginTop: 6}}>MEDIA &amp; LIFESTYLE JOURNALISM</div>
      </div>
    </div>
  );
}

function Orb({x, y, size, color, delay = 0}) {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 18 + delay) * 11;
  return <div style={{
    position: "absolute", left: x, top: `calc(${y} + ${bob}px)`,
    width: size, height: size, borderRadius: "50%",
    background: `radial-gradient(circle at 32% 28%, white 0%, ${color} 23%, ${C.ink} 100%)`,
    border: "3px solid rgba(255,255,255,.72)", boxShadow: `0 0 28px ${color}88`,
  }} />;
}

function TreeArtwork({color}) {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 780 580" style={{position: "absolute", right: 130, bottom: 115, width: 720, height: 540}}>
      <ellipse cx="400" cy="520" rx="340" ry="30" fill="#c5eaff" opacity=".34" />
      <path d="M80 410 Q210 390 315 414 T560 408 T770 417" fill="none" stroke="#eaf7ff" strokeWidth="7" opacity=".8" />
      <path d="M421 155 L270 392 L370 382 L285 478 L560 478 L468 384 L564 394 Z" fill="#216d72" stroke="#d7f0e2" strokeWidth="5" />
      <path d="M421 155 L270 392 L370 382 L285 478 L560 478 L468 384 L564 394" fill="none" stroke="#9cd7c3" strokeWidth="3" opacity=".68" />
      <path d="M421 478v41" stroke="#8f6049" strokeWidth="28" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const phase = frame / 10 + i;
        const x = 343 + (i % 3) * 57 + Math.sin(phase) * 3;
        const y = 295 + Math.floor(i / 2) * 45;
        return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 9 : 6} fill={i % 2 ? C.yellow : color} opacity=".92" />;
      })}
      <path d="M403 160l18-34 18 34z" fill={C.yellow} />
      <path d="M200 472q43-56 78 0v34H200z" fill="#d9e8ef" />
      <path d="M179 472l59-44 59 44" fill="#a94745" stroke="#f4d0b6" strokeWidth="5" />
      <rect x="228" y="476" width="21" height="30" fill="#eabf85" />
      <circle cx="130" cy="126" r="44" fill="#fff5c3" opacity=".92" />
    </svg>
  );
}

function MountainArtwork() {
  return (
    <svg viewBox="0 0 800 570" style={{position: "absolute", right: 110, bottom: 104, width: 760, height: 540}}>
      <circle cx="614" cy="130" r="54" fill={C.yellow} opacity=".92" />
      <path d="M45 453L256 146l58 88 102-174 263 393z" fill="#315c7d" stroke="#a9d8f6" strokeWidth="5" />
      <path d="M235 178l21-32 58 88-56-25-20 31-31-43zM386 60l30 50 31-6 28 51-51-20-23 23-22-43-32 25z" fill="#f3f5ef" />
      <path d="M45 453q137-54 272 0t281 0 267 0v91H45z" fill="#e7f4f2" />
      <path d="M125 443l54-70 53 70M545 443l42-59 47 59" fill="none" stroke="#91bfc1" strokeWidth="10" />
      <path d="M150 495q45-38 90 0M519 492q54-46 108 0" fill="none" stroke="#78a9ad" strokeWidth="7" />
      <Orb x="68%" y="25%" size={30} color={C.red} delay={2} />
      <Orb x="78%" y="36%" size={22} color={C.green} delay={4} />
    </svg>
  );
}

function StorybookArtwork() {
  const frame = useCurrentFrame();
  const turn = Math.sin(frame / 38) * 2;
  return (
    <div style={{position: "absolute", right: 190, top: 280, width: 660, height: 520, transform: `rotate(${turn}deg)`, filter: "drop-shadow(18px 22px 0 rgba(0,0,0,.24))"}}>
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(100deg,#a63c3d 0 49.5%,#f0d7a2 49.5% 50.5%,#f6ead0 50.5%)", border: `8px solid ${C.yellow}`, borderRadius: 18}} />
      <div style={{position: "absolute", left: 36, top: 38, width: 270, color: C.white, font: "900 23px/1.1 Georgia,serif", textAlign: "center", textShadow: "2px 3px 0 #712c2b"}}>
        A CHRISTMAS<br />STORYBOOK
        <div style={{margin: "24px auto", width: 180, height: 3, background: C.yellow}} />
        <div style={{font: "800 15px Arial", letterSpacing: 3}}>A WINTER'S TALE</div>
      </div>
      <div style={{position: "absolute", right: 42, top: 72, width: 265, height: 330, borderRadius: "48% 48% 8px 8px", background: "linear-gradient(#142b49,#4b6480)", border: "5px solid #d5b97f", overflow: "hidden"}}>
        <div style={{position: "absolute", top: 48, left: 25, width: 200, height: 200, borderRadius: "50%", border: "2px solid #f1d997", boxShadow: "0 0 0 12px #203757,0 0 35px #f4d58c"}} />
        <div style={{position: "absolute", bottom: 0, width: "100%", height: 95, background: "linear-gradient(160deg,transparent 30%,#eaf5ee 31% 42%,#9fbcc7 43% 46%,#f3f5e9 47%)"}} />
        <span style={{position: "absolute", top: 42, left: 120, fontSize: 94, color: C.yellow}}>✦</span>
      </div>
      <div style={{position: "absolute", left: 65, bottom: 36, color: "#0d2540", font: "900 18px Arial", letterSpacing: 4}}>A TALE FOR ALL AGES</div>
    </div>
  );
}

function ToyshopArtwork() {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 760 520" style={{position: "absolute", right: 140, bottom: 125, width: 730, height: 500}}>
      <path d="M80 480V168L375 48 680 168v312z" fill="#18324a" stroke="#ffd98b" strokeWidth="8" />
      <path d="M62 176L375 38l313 138" fill="none" stroke={C.red} strokeWidth="28" />
      <path d="M105 196h540v266H105z" fill="#0b1c2b" stroke="#d4b989" strokeWidth="9" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}>
        <rect x={134 + i * 103} y="222" width="72" height="114" rx="7" fill={i % 2 ? "#294f66" : "#7f3b3e"} stroke="#f7dfb3" strokeWidth="5" />
        <path d={`M${153 + i * 103} 330v-52q17-42 34 0v52`} fill="none" stroke="#f2d794" strokeWidth="5" />
      </g>)}
      <rect x="257" y="374" width="240" height="65" rx="32" fill="#bd3940" stroke="#f7dfb3" strokeWidth="5" />
      <circle cx="311" cy="453" r="24" fill="#e8d4a9" stroke="#132b41" strokeWidth="6" />
      <circle cx="439" cy="453" r="24" fill="#e8d4a9" stroke="#132b41" strokeWidth="6" />
      <path d={`M284 ${390 + Math.sin(frame / 12) * 3}h190`} stroke={C.yellow} strokeWidth="7" strokeDasharray="12 14" />
      <path d="M210 130q165 110 330 0" fill="none" stroke="#76ccac" strokeWidth="6" />
    </svg>
  );
}

function StudioArtwork() {
  const frame = useCurrentFrame();
  const bars = [85, 130, 185, 140, 212, 125, 176, 95, 155];
  return (
    <div style={{position: "absolute", right: 110, bottom: 110, width: 800, height: 545, border: `8px solid ${C.ice}`, background: "linear-gradient(150deg,#082747,#125677 58%,#071426)", borderRadius: 18, boxShadow: "18px 20px 0 rgba(0,0,0,.3)"}}>
      <div style={{position: "absolute", top: 28, left: 36, right: 36, height: 78, display: "flex", justifyContent: "space-around"}}>
        {Array.from({length: 9}, (_, i) => <span key={i} style={{width: 4, height: 100 + (i % 3) * 12, background: C.yellow, transform: "rotate(-18deg)", boxShadow: "0 0 16px #ffd84d"}} />)}
      </div>
      <div style={{position: "absolute", top: 165, left: 44, right: 44, display: "flex", gap: 22, alignItems: "end", justifyContent: "center"}}>
        {bars.map((height, i) => {
          const bounce = Math.sin(frame / 8 + i * 0.8) * 8;
          return <div key={i} style={{width: 60, height: height + bounce, background: [C.red, C.yellow, C.blue, C.green][i % 4], border: `4px solid ${C.white}`, borderRadius: "12px 12px 0 0", boxShadow: "8px 10px 0 rgba(0,0,0,.25)"}} />;
        })}
      </div>
      <div style={{position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center", color: C.white, font: "900 20px Arial", letterSpacing: 7}}>STUDIO • SKETCHES • SONGS • SURPRISES</div>
    </div>
  );
}

function LivingRoomArtwork() {
  const frame = useCurrentFrame();
  return (
    <svg viewBox="0 0 800 540" style={{position: "absolute", right: 120, bottom: 105, width: 790, height: 540}}>
      <path d="M55 455V180L400 46l345 134v275z" fill="#253b52" stroke="#f0d39a" strokeWidth="8" />
      <path d="M70 196L400 68l330 128" fill="none" stroke={C.red} strokeWidth="19" />
      <path d="M85 451h630" stroke="#c79360" strokeWidth="18" />
      <rect x="250" y="192" width="337" height="223" rx="14" fill="#111a24" stroke="#d8c49b" strokeWidth="12" />
      <rect x="275" y="215" width="287" height="174" rx="7" fill="#263e4d" />
      <path d="M286 343l76-73 63 48 60-62 72 65v68H286z" fill="#7fa49e" />
      <circle cx="470" cy="258" r="30" fill={C.yellow} opacity=".92" />
      <path d="M341 420l-37 47h231l-40-47" fill="#a28462" stroke="#d8c49b" strokeWidth="8" />
      <rect x="114" y="337" width="105" height="98" rx="14" fill="#ac5150" stroke="#f6dfb4" strokeWidth="6" />
      <rect x="637" y="360" width="45" height="88" fill="#9c633f" />
      <path d="M617 367q43-105 86 0" fill="#267457" stroke="#d6e5bb" strokeWidth="5" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={626 + i * 13} cy={350 - Math.abs(3 - i) * 16} r="5" fill={[C.yellow, C.red, C.ice][i % 3]} opacity={0.55 + (Math.sin(frame / 9 + i) + 1) * 0.2} />)}
    </svg>
  );
}

function TelevisionArtwork() {
  const frame = useCurrentFrame();
  const scan = (frame * 5) % 380;
  return (
    <div style={{position: "absolute", right: 145, bottom: 145, width: 775, height: 475}}>
      <div style={{position: "absolute", left: 34, top: 35, width: 560, height: 340, borderRadius: 45, background: "linear-gradient(145deg,#cfbd99,#806f58)", border: "12px solid #392e27", boxShadow: "18px 22px 0 rgba(0,0,0,.35)"}}>
        <div style={{position: "absolute", left: 34, top: 28, width: 445, height: 265, borderRadius: "50% / 12%", overflow: "hidden", border: "9px solid #282b2d", background: "radial-gradient(ellipse at 50% 45%,#3b7690,#132637)"}}>
          <div style={{position: "absolute", inset: 0, background: `linear-gradient(transparent ${scan}px,rgba(255,255,255,.2) ${scan + 8}px,transparent ${scan + 18}px)`}} />
          <span style={{position: "absolute", inset: 0, display: "grid", placeItems: "center", color: C.yellow, font: "900 66px Georgia", textShadow: "4px 5px 0 #112d47"}}>HOLIDAY</span>
          <span style={{position: "absolute", bottom: 16, left: 0, right: 0, textAlign: "center", color: C.white, font: "900 18px Arial", letterSpacing: 5}}>ON THE AIR</span>
        </div>
        <div style={{position: "absolute", right: 17, top: 110, width: 50, height: 50, borderRadius: "50%", border: "7px solid #332a24", background: "radial-gradient(circle,#f1d9a8 20%,#907a5c 25% 60%,#312b28 63%)"}} />
        <div style={{position: "absolute", right: 20, top: 190, width: 41, height: 41, borderRadius: "50%", background: "#2c2723", border: "5px solid #a48e6b"}} />
        <div style={{position: "absolute", right: 20, bottom: 21, width: 62, height: 7, background: "#3d3024", boxShadow: "0 12px #3d3024"}} />
      </div>
      <path d="M260 390l-32 75m334-75 34 75" stroke="#b29a73" strokeWidth="20" />
      <div style={{position: "absolute", right: 12, top: 6, display: "grid", gap: 10}}>
        {["1965", "1966", "1983", "1990s"].map((year, i) => <div key={year} style={{padding: "12px 20px", color: C.ink, background: i % 2 ? C.white : C.yellow, border: `3px solid ${C.ink}`, font: "900 22px Arial", boxShadow: "5px 6px 0 rgba(0,0,0,.3)"}}>{year}</div>)}
      </div>
    </div>
  );
}

function StreamingArtwork() {
  const frame = useCurrentFrame();
  return (
    <div style={{position: "absolute", right: 120, bottom: 110, width: 820, height: 540, padding: 24, boxSizing: "border-box", background: "linear-gradient(145deg,#f6f1e7,#b8d5e0)", border: `8px solid ${C.ice}`, borderRadius: 18, boxShadow: "18px 22px 0 rgba(0,0,0,.35)"}}>
      <div style={{display: "flex", gap: 18, marginBottom: 20}}>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{height: 8, flex: 1, background: i === 1 ? C.red : C.blue, borderRadius: 8}} />)}
      </div>
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18}}>
        {Array.from({length: 9}, (_, i) => {
          const hue = [217, 8, 151, 185, 34, 285, 155, 342, 42][i];
          return <div key={i} style={{height: 126, position: "relative", overflow: "hidden", borderRadius: 10, background: `linear-gradient(145deg,hsl(${hue} 62% 44%),#101d30)`, border: "4px solid white", transform: `translateY(${Math.sin(frame / 20 + i) * 3}px)`}}>
            <div style={{position: "absolute", bottom: -25, right: 10, width: 102, height: 80, borderRadius: "50% 50% 0 0", background: `hsl(${hue} 40% 72%)`, opacity: .8}} />
            <span style={{position: "absolute", top: 10, left: 12, color: C.white, font: "900 12px Arial", letterSpacing: 2}}>HOLIDAY {String(i + 1).padStart(2, "0")}</span>
            <span style={{position: "absolute", top: 35, left: 14, color: C.yellow, font: "900 34px Georgia"}}>✦</span>
          </div>;
        })}
      </div>
      <div style={{marginTop: 19, padding: "14px 19px", color: C.ink, background: C.yellow, font: "900 18px Arial", letterSpacing: 1.5}}>NEW DISCOVERIES. OLD FAVORITES. ONE VERY COZY NIGHT.</div>
    </div>
  );
}

function EditorialArtwork({scene}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, fps * 5], [1, 1.035], {extrapolateRight: "clamp"});
  return (
    <div style={{
      position: "absolute", right: 125, top: 235, width: 805, height: 610,
      display: "grid", placeItems: "center", overflow: "hidden",
      background: `linear-gradient(145deg, #102b47, #071426 72%)`,
      border: `3px solid ${scene.accent}`, boxShadow: `16px 18px 0 ${C.blue}`,
      transform: `scale(${zoom})`,
    }}>
      <div style={{position: "absolute", inset: 20, border: `1px solid ${scene.accent}88`}} />
      <div style={{position: "relative", maxWidth: 690, padding: 48, textAlign: "center"}}>
        <div style={{color: scene.accent, font: "900 17px Arial", letterSpacing: 5}}>TRACE THE RATER • PROPERTY SPOTLIGHT</div>
        <div style={{marginTop: 32, color: C.white, font: "900 54px/1.05 Impact, 'Arial Narrow', sans-serif", textShadow: `4px 5px 0 ${C.blue}`}}>
          {scene.title}
        </div>
        <div style={{marginTop: 26, color: C.ice, font: "700 20px Georgia, serif", letterSpacing: 2}}>{scene.date}</div>
        <div style={{width: 120, height: 5, margin: "32px auto 0", background: C.yellow}} />
      </div>
    </div>
  );
}

function AuthenticArtwork({scene}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, fps * 6], [1, 1.035], {extrapolateRight: "clamp"});
  return (
    <div style={{
      position: "absolute", right: 125, top: 180, width: 805, height: 700,
      display: "grid", placeItems: "center", overflow: "hidden",
      background: "rgba(4,13,25,.72)", border: `3px solid ${scene.accent}`,
      boxShadow: `16px 18px 0 ${C.blue}`,
    }}>
      <Img
        src={staticFile(scene.asset.path)}
        style={{width: "100%", height: "100%", objectFit: "contain", transform: `scale(${zoom})`}}
      />
    </div>
  );
}

function ArtForScene({scene}) {
  if (scene.art === "hero") {
    return scene.asset?.status === "ready"
      ? <AuthenticArtwork scene={scene} />
      : <EditorialArtwork scene={scene} />;
  }
  if (scene.art === "television") return <TelevisionArtwork />;
  if (scene.art === "streaming") return <StreamingArtwork />;
  if (scene.art === "finale") return <TreeArtwork color={C.red} />;
  return (
    <div style={{position: "absolute", right: 125, top: 235, width: 805, height: 610}}>
      <div style={{position: "absolute", inset: 8, border: `3px solid ${C.yellow}`, transform: "rotate(-3deg)", opacity: .75}} />
      <div style={{position: "absolute", inset: 38, border: `3px solid ${C.blue}`, transform: "rotate(3deg)", opacity: .9}} />
      <div style={{position: "absolute", inset: 78, display: "grid", placeItems: "center", background: "linear-gradient(135deg,#102b47dd,#07142699)", border: `4px solid ${C.white}`, borderRadius: 30}}>
        <div style={{textAlign: "center", color: C.white, font: "900 54px/1.05 Arial", letterSpacing: 2, textShadow: `5px 6px 0 ${C.blue}`}}>
          <div style={{fontSize: 20, color: C.yellow, letterSpacing: 8}}>A TRACE THE RATER PRESENTATION</div>
          <div style={{marginTop: 23}}>CHRISTMAS<br />CARTOONS</div>
          <div style={{marginTop: 24, color: C.yellow, font: "900 19px Arial", letterSpacing: 5}}>THE SPECIALS WE KEEP COMING BACK TO</div>
        </div>
      </div>
      <Orb x="9%" y="13%" size={54} color={C.red} delay={0} />
      <Orb x="74%" y="20%" size={40} color={C.green} delay={3} />
      <Orb x="18%" y="78%" size={36} color={C.yellow} delay={5} />
    </div>
  );
}

function LowerThird({scene, startFrame}) {
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, useCurrentFrame() - startFrame);
  const reveal = spring({frame: localFrame, fps, config: {damping: 20, stiffness: 110}});
  const slide = interpolate(reveal, [0, 1], [-70, 0]);
  return (
    <div style={{position: "absolute", left: 112, bottom: 164, width: 835, transform: `translateX(${slide}px)`, opacity: reveal, zIndex: 8}}>
      <div style={{display: "inline-flex", maxWidth: 810, padding: "13px 20px", color: C.ink, background: scene.accent, border: `3px solid ${C.white}`, boxShadow: `8px 9px 0 ${C.blue}`, font: "900 17px Arial", letterSpacing: 2}}>
        {scene.date}
      </div>
      <div style={{marginTop: 23, color: C.white, font: "900 55px/1.02 Impact, 'Arial Narrow', sans-serif", letterSpacing: 1, textShadow: `4px 5px 0 ${C.blue}, 0 4px 18px #000`}}>
        {scene.title}
      </div>
      <div style={{marginTop: 20, width: 430, height: 9, background: C.yellow, boxShadow: `12px 0 0 ${C.red}, 24px 0 0 ${C.green}`}} />
    </div>
  );
}

function SceneLayer({scene, frame, opacity = 1, direction = 0}) {
  const {fps} = useVideoConfig();
  const localFrame = frame - NARRATION_START_FRAME - scene.start * fps;
  const entrance = spring({frame: Math.max(0, localFrame), fps, config: {damping: 23, stiffness: 72}});
  const shift = interpolate(entrance, [0, 1], [direction * 110, 0]);
  const zoom = interpolate(localFrame, [0, 60, scene.end * fps - scene.start * fps], [1.035, 1.01, 1.08], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{
      opacity, overflow: "hidden",
      background: `radial-gradient(ellipse at 67% 46%, #173754 0%, #0c2036 42%, ${C.midnight} 78%)`,
    }}>
      <div style={{position: "absolute", inset: 0, background: `linear-gradient(90deg,${C.midnight}f2 0%,${C.midnight}d9 35%,transparent 73%),radial-gradient(circle at 85% 22%,${scene.accent}22,transparent 37%)`}} />
      <div style={{position: "absolute", inset: "-5%", transform: `translateX(${shift}px) scale(${zoom})`, transformOrigin: "68% 50%"}}>
        <ArtForScene scene={scene} />
      </div>
      <div style={{position: "absolute", left: 88, top: 164, zIndex: 9, transform: `translateY(${(1 - entrance) * 25}px)`, opacity: entrance}}>
        {scene.id === "opening" ? <BrandBug /> : (
          <div style={{padding: "11px 16px", color: C.yellow, background: "rgba(4,13,25,.82)", borderLeft: `7px solid ${scene.accent}`, font: "900 15px Arial", letterSpacing: 2}}>
            TRACE THE RATER <span style={{color: C.ice}}>•</span> HOLIDAY FAVORITES
          </div>
        )}
      </div>
      <LowerThird scene={scene} startFrame={scene.start * fps} />
      <div style={{position: "absolute", zIndex: 8, bottom: 38, left: 112, right: 112, height: 4, background: "rgba(255,255,255,.22)"}}>
        <div style={{height: "100%", width: `${Math.min(100, Math.max(0, ((frame - NARRATION_START_FRAME) / (NARRATION_SECONDS * fps)) * 100))}%`, background: C.yellow, boxShadow: `0 0 12px ${C.yellow}`}} />
      </div>
    </AbsoluteFill>
  );
}

function TransitionScene({frame}) {
  const {fps} = useVideoConfig();
  const seconds = (frame - NARRATION_START_FRAME) / fps;
  const currentIndex = Math.max(0, SCENES.findIndex((scene) => seconds >= scene.start && seconds < scene.end));
  const current = SCENES[currentIndex] || SCENES[SCENES.length - 1];
  const local = seconds - current.start;
  const fade = 0.68;
  const progress = interpolate(local, [0, fade], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const previous = currentIndex > 0 ? SCENES[currentIndex - 1] : null;
  return (
    <>
      {previous && progress < 1 && <SceneLayer scene={previous} frame={frame} opacity={1 - progress} direction={-1} />}
      <SceneLayer scene={current} frame={frame} opacity={progress} direction={1} />
      {local < 0.45 && <div style={{position: "absolute", inset: 0, zIndex: 16, pointerEvents: "none", background: `linear-gradient(110deg,transparent 20%,${C.ice}55 48%,transparent 60%)`, transform: `translateX(${interpolate(local, [0, 0.45], [-2200, 2200])}px)`}} />}
    </>
  );
}

function OpeningCard() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const logo = spring({frame, fps, config: {damping: 13, stiffness: 100}});
  const title = spring({frame: frame - 23, fps, config: {damping: 17, stiffness: 75}});
  const scale = interpolate(logo, [0, 1], [0.5, 1]);
  return (
    <AbsoluteFill style={{overflow: "hidden", display: "grid", placeItems: "center", background: `radial-gradient(ellipse at 50% 46%,#144a76 0%,${C.midnight} 68%)`}}>
      <div style={{position: "absolute", inset: 0, background: "repeating-linear-gradient(135deg,transparent 0 42px,rgba(255,255,255,.025) 43px 45px)"}} />
      <div style={{position: "absolute", top: 164, left: 290, right: 290, height: 3, background: C.blue, transform: `scaleX(${title})`}} />
      <div style={{position: "absolute", bottom: 164, left: 290, right: 290, height: 3, background: C.red, transform: `scaleX(${title})`}} />
      <div style={{position: "absolute", top: 220, left: "50%", transform: `translateX(-50%) scale(${scale})`, opacity: logo}}>
        <BrandBug large />
      </div>
      <div style={{position: "absolute", top: 445, width: 1450, textAlign: "center", opacity: title, transform: `translateY(${(1 - title) * 42}px)`}}>
        <div style={{color: C.yellow, font: "900 22px Arial", letterSpacing: 8}}>TRACE THE RATER PRESENTS</div>
        <div style={{marginTop: 24, color: C.white, font: "900 64px/1.03 Impact, 'Arial Narrow', sans-serif", letterSpacing: 2, textShadow: `5px 6px 0 ${C.blue}`}}>
          CARTOON CHRISTMAS SPECIALS
        </div>
        <div style={{marginTop: 21, color: C.ice, font: "700 26px Georgia, serif", letterSpacing: 1}}>THE HOLIDAY MAGIC THAT NEVER GETS OLD!</div>
      </div>
      <div style={{position: "absolute", left: 230, bottom: 224, width: 30, height: 30, background: C.red, borderRadius: "50%", boxShadow: `0 0 32px ${C.red}`, opacity: 0.8 + Math.sin(frame / 5) * 0.2}} />
      <div style={{position: "absolute", right: 244, bottom: 232, width: 24, height: 24, background: C.green, borderRadius: "50%", boxShadow: `0 0 30px ${C.green}`, opacity: 0.8 + Math.sin(frame / 6) * 0.2}} />
    </AbsoluteFill>
  );
}

function ClosingCard() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = spring({frame, fps, config: {damping: 19, stiffness: 80}});
  const size = interpolate(reveal, [0, 1], [0.88, 1]);
  return (
    <AbsoluteFill style={{overflow: "hidden", background: `radial-gradient(ellipse at 50% 40%,#154c70 0%,${C.midnight} 72%)`}}>
      <div style={{position: "absolute", inset: 0, opacity: 0.7, transform: `scale(${size})`}}><TreeArtwork color={C.yellow} /></div>
      <div style={{position: "absolute", inset: 0, display: "grid", placeItems: "center"}}>
        <div style={{display: "grid", justifyItems: "center", gap: 24, opacity: reveal, transform: `translateY(${(1 - reveal) * 30}px)`}}>
          <BrandBug large />
          <div style={{color: C.white, font: "900 43px Arial", letterSpacing: 2, textShadow: `4px 5px 0 ${C.blue}`}}>WHAT'S YOUR CHRISTMAS CARTOON FAVORITE?</div>
          <div style={{display: "flex", gap: 22}}>
            {["LIKE", "SUBSCRIBE", "COMMENT BELOW"].map((label, index) => <div key={label} style={{padding: "15px 25px", color: index === 1 ? C.ink : C.white, background: index === 1 ? C.yellow : C.blue, border: `3px solid ${C.white}`, boxShadow: `6px 7px 0 ${index === 0 ? C.red : C.ink}`, font: "900 19px Arial", letterSpacing: 2}}>{label}</div>)}
          </div>
          <div style={{color: C.ice, font: "700 22px Georgia,serif"}}>More media, entertainment &amp; lifestyle journalism from Trace The Rater.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

function narrationEnergy(audioData, frame) {
  if (!audioData) return 0.3;
  const voiceFrame = frame - NARRATION_START_FRAME;
  if (voiceFrame < 0 || voiceFrame >= NARRATION_SECONDS * FPS) return 0;
  const channel = audioData.channelWaveforms[0];
  const center = Math.floor((voiceFrame / FPS) * audioData.sampleRate);
  const radius = Math.floor(audioData.sampleRate * 0.08);
  const stride = Math.max(1, Math.floor(radius / 48));
  let sum = 0;
  let count = 0;
  for (let i = Math.max(0, center - radius); i < Math.min(channel.length, center + radius); i += stride) {
    const sample = channel[i];
    sum += sample * sample;
    count++;
  }
  return count ? Math.sqrt(sum / count) : 0;
}

function AudioMix() {
  const frame = useCurrentFrame();
  const audioData = useAudioData(staticFile("narration.wav"), {sampleRate: 8000});
  const time = frame / FPS;
  const fadeIn = interpolate(time, [0, 2], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const fadeOut = interpolate(time, [DURATION_IN_FRAMES / FPS - 8, DURATION_IN_FRAMES / FPS], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const musicVolume = (localFrame) => {
    const energy = narrationEnergy(audioData, localFrame);
    const duck = energy > 0.006 ? 0.045 : 0.115;
    return duck * fadeIn * fadeOut;
  };
  const sfxVolume = (localFrame) => {
    const t = localFrame / FPS;
    const fade = interpolate(t, [0, 1, DURATION_IN_FRAMES / FPS - 3, DURATION_IN_FRAMES / FPS], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
    return 0.26 * fade;
  };
  return (
    <>
      <Audio src={staticFile("holiday-score.wav")} volume={musicVolume} />
      <Audio src={staticFile("holiday-fx.wav")} volume={sfxVolume} />
      <Sequence from={NARRATION_START_FRAME} durationInFrames={Math.ceil(NARRATION_SECONDS * FPS)}>
        <Audio src={staticFile("narration.wav")} volume={1} />
      </Sequence>
    </>
  );
}

function SnowFrame() {
  return <><HolidayLights /><Snowfall /></>;
}

export function CartoonChristmasSpecials() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const closingStart = NARRATION_START_FRAME + Math.ceil(NARRATION_SECONDS * fps);
  return (
    <AbsoluteFill style={{background: C.midnight, color: C.white, fontFamily: "Arial, sans-serif"}}>
      <Sequence from={0} durationInFrames={NARRATION_START_FRAME}>
        <OpeningCard />
      </Sequence>
      <Sequence from={NARRATION_START_FRAME} durationInFrames={Math.ceil(NARRATION_SECONDS * fps)}>
        <TransitionScene frame={frame} />
      </Sequence>
      <Sequence from={closingStart} durationInFrames={DURATION_IN_FRAMES - closingStart}>
        <ClosingCard />
      </Sequence>
      <SnowFrame />
      <AudioMix />
      <div style={{position: "absolute", inset: 0, zIndex: 19, pointerEvents: "none", boxShadow: "inset 0 0 180px rgba(0,0,0,.42)"}} />
    </AbsoluteFill>
  );
}
