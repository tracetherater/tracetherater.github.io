import React from "react";
import {Img, Video, Easing, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {FPS, AUDIO_SECONDS, CHAPTERS} from "./timeline";

export const C = {
  ink: "#111116",
  ink2: "#1B1D2A",
  paper: "#F7F5EF",
  blue: "#1423FF",
  navy: "#0B1D49",
  deep: "#102C70",
  yellow: "#FFE800",
  gold: "#FFD52A",
  red: "#DB342F",
  cyan: "#6ED8FF",
  slate: "#2A3142",
  mist: "#E8ECF8",
};

export const CLAMP = {extrapolateLeft: "clamp", extrapolateRight: "clamp"};
export const img = (name) => staticFile("images/" + name);
export const easeOut = (t, start, dur) =>
  interpolate(t, [start, start + dur], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
export const pop = (frame, at) =>
  spring({frame: Math.max(0, frame - at * FPS), fps: FPS, config: {damping: 13, stiffness: 170, mass: 0.8}});

// Fades and lifts a child into view at an absolute time (seconds).
export function Rise({at, s = 0, dur = 0.42, from = 26, children, style}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  if (t < at) return null;
  const p = easeOut(t, at, dur);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * from}px)`, ...style}}>{children}</div>;
}

// One visual phase inside a chapter, timed in absolute seconds.
export function Phase({start, end, s, children}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  if (t < start - 0.02 || t >= end - 0.001) return null;
  const pin = easeOut(t, start, 0.4);
  const pout = interpolate(t, [end - 0.22, end], [1, 0], CLAMP);
  return (
    <div style={{position: "absolute", left: 0, top: 0, width: 1284, height: 772, opacity: Math.min(pin, pout), transform: `translateY(${(1 - pin) * 26}px)`}}>
      {children}
    </div>
  );
}

// Right-column scene entry/exit wrapper.
export function SceneEnter({dur, children}) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const pin = interpolate(t, [0, 0.4], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const pout = interpolate(t, [dur - 0.18, dur], [1, 0], CLAMP);
  return (
    <div style={{position: "absolute", left: 580, top: 112, width: 1284, height: 772, zIndex: 12, opacity: Math.min(pin, pout), transform: `translateX(${(1 - pin) * 54}px)`}}>
      {children}
    </div>
  );
}

export function SceneHeader({kicker, title, sub, accent = C.yellow, size = 76, width = 1260}) {
  const lines = title.split("\n");
  return (
    <div style={{position: "absolute", left: 0, top: 0, width}}>
      <div style={{display: "inline-flex", alignItems: "center", padding: "7px 14px", background: C.ink, color: accent, font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8}}>
        <span style={{display: "inline-block", width: 10, height: 10, background: accent, marginRight: 10}} />
        {kicker}
      </div>
      <div style={{margin: "16px 0 0", color: C.ink, font: `900 ${size}px/0.94 Impact, 'Arial Narrow', 'Arial Black', sans-serif`, letterSpacing: -0.5, textShadow: "4px 4px 0 rgba(255,255,255,.9)"}}>
        {lines.map((line, i) => <div key={i}>{line}</div>)}
      </div>
      <div style={{marginTop: 14, width: 170, height: 10, background: accent, border: `2px solid ${C.ink}`}} />
      {sub ? <div style={{marginTop: 16, width, color: C.slate, font: "700 24px/1.32 Georgia, 'Times New Roman', serif"}}>{sub}</div> : null}
    </div>
  );
}

export function PhotoCard({name, x, y, w, h, rot = 0, caption, s, appearAt = 0, zoom = true}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  if (t < appearAt) return null;
  const p = easeOut(t, appearAt, 0.5);
  const local = Math.max(0, t - appearAt);
  const scale = zoom ? 1.05 + Math.min(local, 14) * 0.006 : 1.04;
  return (
    <div style={{position: "absolute", left: x, top: y, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 30}px) rotate(${rot}deg)`, zIndex: 4}}>
      <div style={{position: "absolute", inset: 0, background: "white", border: "8px solid white", boxShadow: "11px 13px 0 rgba(17,17,22,.24)", overflow: "hidden", boxSizing: "content-box"}}>
        <Img src={img(name)} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})`}} />
        {caption ? (
          <div style={{position: "absolute", left: 0, right: 0, bottom: 0, padding: "8px 12px", background: "rgba(11,29,73,.9)", color: "white", font: "800 15px Arial, Helvetica, sans-serif", letterSpacing: 0.7}}>
            {caption}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function Bell({size = 180, color = C.yellow, rot = 0, style}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `rotate(${rot}deg)`, overflow: "visible", ...style}}>
      <path d="M50 10 C30 10 24 28 24 44 C24 60 16 66 12 74 L88 74 C84 66 76 60 76 44 C76 28 70 10 50 10 Z" fill={color} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <rect x="10" y="72" width="80" height="12" rx="6" fill={color} stroke={C.ink} strokeWidth={5} />
      <circle cx="50" cy="90" r="7" fill={C.ink} />
      <path d="M50 4 L50 10" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
    </svg>
  );
}

export function BrandHeader({t}) {
  const chapter = [...CHAPTERS].reverse().find((c) => t >= c.start);
  return (
    <div style={{position: "absolute", zIndex: 40, top: 0, left: 0, right: 0, height: 88, display: "flex", alignItems: "center", padding: "0 34px", boxSizing: "border-box", background: C.ink, borderBottom: `7px solid ${C.yellow}`}}>
      <Img src={staticFile("trace-the-rater-logo.png")} style={{height: 58, objectFit: "contain", background: "white", padding: "5px 10px", boxSizing: "border-box", borderRadius: 4}} />
      <div style={{marginLeft: 18, color: "white", font: "900 19px Arial, Helvetica, sans-serif", letterSpacing: 1.4}}>
        TRACE THE RATER
        <div style={{marginTop: 4, color: "#D8D5CB", font: "800 11px Arial, Helvetica, sans-serif", letterSpacing: 2.2}}>MEDIA &amp; LIFESTYLE JOURNALISM</div>
      </div>
      <div style={{marginLeft: "auto", textAlign: "right"}}>
        <div style={{color: C.yellow, font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8}}>MeTV TOONS: THE LAST GREAT HOME?</div>
        <div style={{marginTop: 4, color: "#B9C4E6", font: "800 11px Arial, Helvetica, sans-serif", letterSpacing: 2}}>{chapter ? chapter.name.toUpperCase() : "OPENING"}</div>
      </div>
    </div>
  );
}

export function ProgressBar({t, duration}) {
  const progress = Math.min(1, Math.max(0, t / duration));
  const chapter = [...CHAPTERS].reverse().find((c) => t >= c.start);
  return (
    <div style={{position: "absolute", zIndex: 46, bottom: 0, left: 0, right: 0, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px", boxSizing: "border-box", background: C.ink, borderTop: `6px solid ${C.yellow}`, color: "white", font: "900 13px Arial, Helvetica, sans-serif", letterSpacing: 1.2}}>
      <span>TRACE THE RATER • MeTV TOONS REVIEW</span>
      <span>{chapter ? chapter.name.toUpperCase() : "OPENING"} • {Math.floor(progress * 100)}%</span>
      <div style={{position: "absolute", left: 0, top: -6, height: 6, width: `${progress * 100}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan} 60%, ${C.yellow})`}} />
      {CHAPTERS.filter((c) => c.start > 0).map((c) => (
        <div key={c.name} style={{position: "absolute", left: `${(c.start / duration) * 100}%`, top: -6, width: 3, height: 11, background: C.yellow, opacity: 0.85}} />
      ))}
    </div>
  );
}

export function Caption({cues}) {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t >= AUDIO_SECONDS) return null;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;
  const age = t - cue.start;
  const pin = Math.min(1, age / 0.12);
  const pout = Math.min(1, (cue.end - t) / 0.1);
  const wide = t < 5.05 || t >= 165.6;
  const box = wide ? {left: 240, width: 1440} : {left: 580, width: 1284};
  return (
    <div style={{position: "absolute", top: 890, height: 100, ...box, zIndex: 45, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none"}}>
      <div style={{maxWidth: "100%", boxSizing: "border-box", opacity: Math.min(pin, pout), transform: `translateY(${(1 - pin) * 12}px)`, padding: "11px 26px", background: "rgba(11,29,73,.94)", borderLeft: `10px solid ${C.yellow}`, borderRight: "2px solid rgba(255,255,255,.16)", boxShadow: "0 10px 26px rgba(0,0,0,.35)", color: "white", font: "800 27px/1.22 Arial, Helvetica, sans-serif", textAlign: "center"}}>
        {cue.text}
      </div>
    </div>
  );
}

export function PresenterPanel() {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const showIn = easeOut(t, 4.8, 0.55);
  const showOut = interpolate(t, [165.3, 165.72], [1, 0], CLAMP);
  const opacity = Math.min(showIn, showOut);
  return (
    <div style={{position: "absolute", zIndex: 20, left: 56, top: 112, width: 478, height: 850, opacity, transform: `translateX(${(1 - showIn) * -110}px) scale(${0.96 + 0.04 * showIn})`, boxShadow: "14px 16px 0 rgba(20,35,255,.35), 0 22px 40px rgba(0,0,0,.35)"}}>
      <div style={{position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 22, border: "5px solid #111116", boxSizing: "border-box", background: C.navy}}>
        <Video src={staticFile("presenter.mp4")} startFrom={0} style={{width: "100%", height: "100%", objectFit: "cover"}} />
        <div style={{position: "absolute", left: 0, right: 0, bottom: 0, height: 150, background: "linear-gradient(180deg, rgba(11,29,73,0), rgba(11,29,73,.94))"}} />
        <div style={{position: "absolute", top: 14, right: 14, padding: "6px 10px", background: C.yellow, color: C.ink, font: "900 12px Arial, Helvetica, sans-serif", letterSpacing: 1.2, transform: "rotate(1.5deg)", boxShadow: "4px 4px 0 rgba(17,17,22,.55)"}}>MeTV TOONS • TRACE THE RATER</div>
        <div style={{position: "absolute", left: 18, bottom: 16}}>
          <div style={{display: "inline-flex", alignItems: "center", padding: "4px 9px", background: C.red, color: "white", font: "900 11px Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>
            <span style={{display: "inline-block", width: 7, height: 7, borderRadius: 4, background: "white", marginRight: 7}} />
            NEW REVIEW
          </div>
          <div style={{marginTop: 8, color: "white", font: "900 19px Arial, Helvetica, sans-serif", letterSpacing: 0.8}}>TRACE LE&apos;KEITH THOMPKINS</div>
          <div style={{marginTop: 3, color: C.yellow, font: "800 11px Arial, Helvetica, sans-serif", letterSpacing: 1.7}}>TRACE THE RATER • WICHITA, KANSAS</div>
        </div>
      </div>
    </div>
  );
}
