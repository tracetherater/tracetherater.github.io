import React from "react";
import {registerRoot, staticFile, useCurrentFrame, useVideoConfig, AbsoluteFill, Video, Img, Audio, interpolate, spring} from "remotion";

export const FPS = 30;
export const DURATION_SECONDS = 80;

const BLUE = "#1423FF";
const YELLOW = "#FFE800";
const PAPER = "#FAF8EE";
const BLACK = "#050508";

const captions = [
  [0, 6, "LOONEY TUNES IS COMING TO PARAMOUNT+?!"],
  [6, 13, "DING DING DING! IT'S TRACE THE RATER TIME!"],
  [13, 21, "A longtime Warner Bros. rival is now its streaming neighbor."],
  [21, 31, "Starting December 18, Coyote vs. Acme comes to Paramount+."],
  [31, 38, "Warner Bros. shelved the completed movie in 2023."],
  [38, 45, "Ketchup Entertainment acquired the distribution rights."],
  [45, 52, "Skydance's Paramount merger changed the corporate map."],
  [52, 60, "Nickelodeon, Cartoon Network, HBO Max and Paramount+ are now connected."],
  [60, 67, "A Paramount+ and HBO Max bundle is expected in 2027."],
  [67, 74, "I loved The Day the Earth Blew Up even more than some Looney Tunes favorites."],
  [74, 80, "I hope Coyote vs. Acme reaches that same level."],
];

const chapters = [
  ["THE ANNOUNCEMENT", "COYOTE VS. ACME", "PARAMOUNT+ • DEC 18"],
  ["THE CORPORATE CONNECTION", "STREAMING GIANTS", "ONE PARENT COMPANY"],
  ["PERSONAL COMMENTARY", "THE DAY THE EARTH BLEW UP", "TRACE'S FAVORITE"],
  ["THE FUTURE", "THESE CHARACTERS DESERVE A FUTURE", "DING DING DING!"],
];

function moveIn(frame, start, fromX = 720) {
  return interpolate(frame, [start, start + 12], [fromX, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
}

function ChromaKeyVideo({startFrame = 0, keyColor = [35, 190, 35]}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    const localFrame = Math.max(0, frame - startFrame);
    video.currentTime = localFrame / fps;
    const ctx = canvas.getContext("2d", {willReadFrequently: true});
    const draw = () => {
      if (video.readyState < 2) return;
      const scale = Math.min(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
      const w = video.videoWidth * scale;
      const h = video.videoHeight * scale;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(video, (canvas.width - w) / 2, canvas.height - h + 90, w, h);
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = image.data;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const distance = Math.abs(r - keyColor[0]) + Math.abs(g - keyColor[1]) + Math.abs(b - keyColor[2]);
        if (g > r * 1.15 && g > b * 1.15 && g > 95) {
          data[i + 3] = Math.max(0, Math.min(255, (distance - 90) * 2.2));
        }
      }
      ctx.putImageData(image, 0, 0);
    };
    video.addEventListener("seeked", draw, {once: true});
    if (video.readyState >= 2) draw();
  }, [frame, fps, startFrame, keyColor]);

  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      <video ref={videoRef} src={staticFile("body.mp4")} muted playsInline style={{display: "none"}} />
      <canvas ref={canvasRef} width={720} height={1280} style={{width: "720px", height: "1280px", objectFit: "cover"}} />
    </AbsoluteFill>
  );
}

function LogoHeader() {
  const frame = useCurrentFrame();
  const scale = spring({frame, fps: 30, config: {damping: 12, stiffness: 180}});
  return (
    <div style={{position: "absolute", left: 32, top: 24, zIndex: 30, transform: `scale(${scale})`, transformOrigin: "left top"}}>
      <Img src={staticFile("trace-the-rater-logo.png")} style={{width: 180, height: 180, objectFit: "contain"}} />
    </div>
  );
}

function ChapterCard() {
  const frame = useCurrentFrame();
  let chapter = -1;
  if (frame >= 12 * 30 && frame < 31 * 30) chapter = 0;
  else if (frame >= 31 * 30 && frame < 60 * 30) chapter = 1;
  else if (frame >= 60 * 30 && frame < 74 * 30) chapter = 2;
  else if (frame >= 74 * 30) chapter = 3;
  if (chapter < 0) return null;

  const local = frame - (chapter === 0 ? 360 : chapter === 1 ? 930 : chapter === 2 ? 1800 : 2220);
  const enter = interpolate(local, [0, 10], [720, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const exit = interpolate(local, [local + 80 > 500 ? 170 : 260, 280], [0, -30], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const [kicker, title, sub] = chapters[chapter];
  return (
    <div style={{
      position: "absolute", left: 42, top: 190, width: 636, zIndex: 20,
      transform: `translateX(${enter + exit}px)`,
      background: PAPER, border: "5px solid " + BLACK, boxShadow: "12px 12px 0 rgba(0,0,0,.75)",
    }}>
      <div style={{height: 58, background: BLACK, color: YELLOW, display: "flex", alignItems: "center", padding: "0 24px", fontFamily: "Impact, sans-serif", fontSize: 22, letterSpacing: 2}}>
        {kicker}
      </div>
      <div style={{minHeight: 150, padding: "24px 28px 20px", color: BLACK, fontFamily: "Impact, sans-serif", fontSize: 42, lineHeight: 1.05}}>
        {title}
      </div>
      <div style={{margin: "0 22px 22px", background: BLUE, color: "white", padding: "15px 18px", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 19, letterSpacing: 1}}>
        {sub}
      </div>
    </div>
  );
}

function CaptionBox() {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const current = captions.find(([start, end]) => seconds >= start && seconds < end);
  if (!current) return null;
  const [, , text] = current;
  const localStart = current[0] * FPS;
  const age = frame - localStart;
  const y = interpolate(age, [0, 8], [50, 0], {extrapolateRight: "clamp"});
  return (
    <div style={{
      position: "absolute", left: 44, right: 44, bottom: 82, zIndex: 40,
      transform: `translateY(${y}px)`,
      background: "rgba(5,5,8,.92)", borderLeft: `12px solid ${YELLOW}`,
      color: "white", padding: "20px 24px", textAlign: "left",
      fontFamily: "Arial, sans-serif", fontSize: 32, lineHeight: 1.12, fontWeight: 900,
      boxShadow: "0 10px 30px rgba(0,0,0,.45)",
    }}>
      {text}
    </div>
  );
}

function Hook() {
  const frame = useCurrentFrame();
  if (frame < 20 || frame > 310) return null;
  const y = interpolate(frame, [20, 42], [-200, 0], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{zIndex: 25, alignItems: "center", justifyContent: "center"}}>
      <div style={{transform: `translateY(${y}px)`, textAlign: "center", color: YELLOW, WebkitTextStroke: "3px black", fontFamily: "Impact, sans-serif", fontSize: 76, lineHeight: .92, textShadow: "8px 8px 0 black"}}>
        LOONEY TUNES<br />ON PARAMOUNT+
      </div>
    </AbsoluteFill>
  );
}

function CoyoteVsAcme() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#111827", overflow: "hidden", fontFamily: "Arial, sans-serif"}}>
      <Audio src={staticFile("body.mp4")} volume={1} />
      <Video
        src={staticFile("coyote-vs-acme-paramount-plus.mp4")}
        startFrom={0}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover", filter: "brightness(.72) saturate(.9)"}}
        volume={0}
      />
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,35,255,.12), rgba(5,5,8,.05) 55%, rgba(5,5,8,.92))"}} />
      <ChromaKeyVideo />
      <Hook />
      <ChapterCard />
      <CaptionBox />
      <LogoHeader />
      <div style={{position: "absolute", left: 0, right: 0, bottom: 0, height: 44, zIndex: 50, background: YELLOW, borderTop: `5px solid ${BLACK}`, display: "flex", alignItems: "center", justifyContent: "center", color: BLACK, fontFamily: "Impact, sans-serif", fontSize: 18, letterSpacing: 2}}>
        @TRACETHERATER • MEDIA • FILM • TELEVISION
      </div>
    </AbsoluteFill>
  );
}

const Root = () => (
  <CoyoteVsAcme />
);

export {CoyoteVsAcme};
