import React, {useEffect, useMemo, useRef, useState} from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {FilesetResolver, ImageSegmenter} from "@mediapipe/tasks-vision";
import assetManifest from "../asset-manifest.json";

export const FPS = 30;
export const DURATION_SECONDS = 80;

const COLORS = {
  blue: "#1423FF",
  yellow: "#FFE800",
  paper: "#F4F0E3",
  ink: "#111116",
  red: "#DB342F",
};

const SCENES = [
  {id: "hook", start: 0, end: 8, kicker: "TRACE THE RATER • BREAKING CARTOON NEWS", title: "LOONEY TUNES IS COMING TO PARAMOUNT+?!", personSide: "right"},
  {id: "streaming", start: 8, end: 20, kicker: "THE ANNOUNCEMENT", title: "A NEW STREAMING HOME", personSide: "left"},
  {id: "history", start: 20, end: 38, kicker: "A MOVIE WITH A COMEBACK STORY", title: "SHELVED. SAVED. RELEASED.", personSide: "right"},
  {id: "ownership", start: 38, end: 55, kicker: "THE CORPORATE CONNECTION", title: "CARTOON RIVALS, ONE BIGGER MAP", personSide: "left"},
  {id: "favorite", start: 55, end: 68, kicker: "TRACE'S PERSONAL FAVORITE", title: "THE DAY THE EARTH BLEW UP", personSide: "right"},
  {id: "future", start: 68, end: 80, kicker: "THE TAKEAWAY", title: "THESE CHARACTERS DESERVE A FUTURE", personSide: "left"},
];

const CAPTIONS = [
  [0, 8, "Ding ding ding! It's Trace The Rater time!"],
  [8, 20, "Starting December 18, Coyote vs. Acme is coming to Paramount+."],
  [20, 38, "Warner Bros. shelved the completed film in 2023. Ketchup Entertainment acquired the rights and brought it to theaters."],
  [38, 55, "The Skydance merger connects major cartoon and streaming brands."],
  [55, 68, "I loved The Day the Earth Blew Up and hope Coyote vs. Acme reaches the same level."],
  [68, 80, "These characters deserve a future. Ding ding ding! That's all for now, folks!"],
];

const PRESENTER_RANGES = [
  {start: 11, end: 19, side: "left"},
  {start: 26, end: 36, side: "right"},
  {start: 40, end: 53, side: "left"},
  {start: 57, end: 66, side: "right"},
  {start: 72, end: 80, side: "left"},
];

const sceneAt = (seconds) => SCENES.find((scene) => seconds >= scene.start && seconds < scene.end) || SCENES[SCENES.length - 1];
const coyoteKeyArt = assetManifest.assets.find((asset) => asset.subject === "Coyote vs. Acme theatrical key art");

function PaperBackdrop({scene}) {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, FPS * DURATION_SECONDS], [0, -180], {extrapolateRight: "clamp"});
  const accent = scene.id === "hook" || scene.id === "future" ? COLORS.blue : COLORS.ink;
  return (
    <AbsoluteFill style={{
      backgroundColor: COLORS.paper,
      backgroundImage: "radial-gradient(ellipse at 18% 24%, rgba(255,255,255,.82), transparent 44%), repeating-linear-gradient(0deg, rgba(28,22,12,.035) 0px, rgba(28,22,12,.035) 1px, transparent 1px, transparent 5px)",
      color: COLORS.ink,
    }}>
      <div style={{position: "absolute", inset: 20, border: `2px solid ${accent}`, opacity: 0.25}} />
      <div style={{position: "absolute", top: 118 + shift % 180, left: 30, right: 30, height: 2, background: COLORS.ink, opacity: 0.45}} />
      <div style={{position: "absolute", top: 124 + shift % 180, left: 30, right: 30, height: 1, background: COLORS.ink, opacity: 0.3}} />
      <div style={{position: "absolute", bottom: 198, left: -40, width: 800, height: 3, background: COLORS.ink, opacity: 0.13, transform: "rotate(-7deg)"}} />
      <div style={{position: "absolute", top: 150, right: 22, height: 910, width: 6, background: COLORS.yellow, opacity: 0.65}} />
    </AbsoluteFill>
  );
}

function BrandHeader() {
  return (
    <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 105, zIndex: 30, background: COLORS.ink, display: "flex", alignItems: "center", padding: "0 30px", boxSizing: "border-box", borderBottom: `8px solid ${COLORS.yellow}`}}>
      <Img src={staticFile("trace-the-rater-logo.png")} style={{width: 190, height: 78, objectFit: "contain", padding: "5px 8px", boxSizing: "border-box", backgroundColor: "white"}} />
      <div style={{marginLeft: "auto", color: COLORS.yellow, fontFamily: "Georgia, serif", fontSize: 18, letterSpacing: 2}}>THE CARTOON DISPATCH</div>
    </div>
  );
}

function Panel({scene, children}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const intro = spring({frame: Math.max(0, frame - scene.start * FPS), fps, config: {damping: 16, stiffness: 150}});
  const left = scene.personSide === "left" ? 300 : 34;
  const width = scene.id === "hook" ? 650 : 390;
  const x = interpolate(intro, [0, 1], [scene.personSide === "left" ? 760 : -760, 0]);
  return (
    <div style={{
      position: "absolute", zIndex: 10, left, top: scene.id === "hook" ? 190 : 220, width,
      transform: `translateX(${x}px)`,
      background: COLORS.paper, border: `4px solid ${COLORS.ink}`,
      boxShadow: "12px 14px 0 rgba(17,17,22,.34)",
    }}>
      <div style={{background: COLORS.ink, color: COLORS.yellow, padding: "14px 18px", fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 16, letterSpacing: 2}}>
        {scene.kicker}
      </div>
      <div style={{padding: "22px 24px 24px"}}>
        <div style={{fontFamily: "Impact, 'Arial Narrow', sans-serif", fontSize: scene.id === "hook" ? 62 : 46, lineHeight: 0.98, fontWeight: 900, letterSpacing: 0.4}}>
          {scene.title}
        </div>
        <div style={{height: 8, width: "100%", background: COLORS.blue, marginTop: 18}} />
        {children}
      </div>
    </div>
  );
}

function PosterOverlay() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - 9 * FPS;
  const scale = spring({frame: Math.max(0, local), fps, config: {damping: 11, stiffness: 125}});
  const x = interpolate(local, [0, 16], [260, 0], {extrapolateRight: "clamp"});
  const opacity = interpolate(local, [0, 8], [0, 1], {extrapolateRight: "clamp"});
  if (frame < 9 * FPS || frame >= 20 * FPS) return null;
  return (
    <div style={{position: "absolute", right: 22, top: 610, zIndex: 12, opacity, transform: `translateX(${x}px) scale(${scale})`, transformOrigin: "bottom right", width: 190, height: 338, padding: 8, background: "white", border: `4px solid ${COLORS.ink}`, boxShadow: "10px 12px 0 rgba(17,17,22,.35)"}}>
      {coyoteKeyArt?.status === "ready" ? (
        <Img src={staticFile(coyoteKeyArt.path)} style={{width: "100%", height: "100%", objectFit: "contain"}} />
      ) : (
        <div style={{
          width: "100%", height: "100%", display: "grid", placeContent: "center",
          padding: 18, boxSizing: "border-box", textAlign: "center",
          color: COLORS.ink, background: COLORS.paper, border: `2px solid ${COLORS.ink}`,
        }}>
          <div style={{font: "900 11px Arial, sans-serif", letterSpacing: 2, color: COLORS.blue}}>TRACE THE RATER • EDITORIAL TITLE CARD</div>
          <div style={{marginTop: 16, font: "900 30px/1 Impact, 'Arial Narrow', sans-serif"}}>COYOTE<br />VS. ACME</div>
          <div style={{marginTop: 14, font: "700 12px Arial, sans-serif"}}>THEATRICAL KEY ART NOT CLEARED</div>
        </div>
      )}
    </div>
  );
}

function TimelineArt() {
  return (
    <div style={{display: "flex", flexDirection: "column", gap: 12, marginTop: 20}}>
      {[
        ["2023", "Completed film shelved"],
        ["NEXT", "Ketchup Entertainment acquires distribution"],
        ["NOW", "Theatrical release, then Paramount+"],
      ].map(([date, text], index) => (
        <div key={date} style={{display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", background: index === 2 ? COLORS.yellow : "white", border: `2px solid ${COLORS.ink}`, boxShadow: "4px 4px 0 rgba(17,17,22,.15)"}}>
          <div style={{fontFamily: "Impact, sans-serif", fontSize: 27, minWidth: 75, color: index === 1 ? COLORS.red : COLORS.blue}}>{date}</div>
          <div style={{fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 17, lineHeight: 1.15}}>{text}</div>
        </div>
      ))}
    </div>
  );
}

function CorporateArt() {
  const brands = [
    {name: "Skydance", subject: "Skydance official logo"},
    {name: "Paramount+", subject: "Paramount+ official logo"},
    {name: "Warner Bros. Discovery", subject: "Warner Bros. Discovery official logo"},
    {name: "Nickelodeon", subject: "Nickelodeon official logo"},
    {name: "Cartoon Network", subject: "Cartoon Network official logo"},
    {name: "HBO Max", subject: "HBO Max official logo"},
  ];
  return (
    <div style={{marginTop: 18, padding: 12, background: "rgba(255,255,255,.55)", border: `2px solid ${COLORS.ink}`}}>
      <div style={{font: "700 10px Arial, sans-serif", letterSpacing: 2, marginBottom: 8}}>COMPANY &amp; SERVICE BRANDS</div>
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7}}>
        {brands.map(({name, subject}) => {
          const asset = assetManifest.assets.find((entry) => entry.subject === subject);
          const hasLogo = asset?.status === "ready";
          return (
            <div key={name} style={{minHeight: 52, display: "grid", placeItems: "center", padding: "7px", boxSizing: "border-box", background: COLORS.paper, border: `1px solid ${COLORS.ink}`}}>
              {hasLogo ? (
                <Img src={staticFile(asset.path)} style={{maxWidth: "100%", maxHeight: 45, objectFit: "contain"}} />
              ) : (
                <div style={{textAlign: "center", font: "800 13px Arial, sans-serif"}}>
                  {name}
                  <div style={{marginTop: 3, font: "700 8px Arial, sans-serif", letterSpacing: 1}}>TEXT LABEL</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FavoriteArt() {
  const keyArt = assetManifest.assets.find((asset) => asset.subject === "The Day the Earth Blew Up theatrical key art");
  if (keyArt?.status === "ready") {
    return (
      <div style={{marginTop: 18, display: "grid", placeItems: "center", height: 320, padding: 8, background: "#19191F", border: `4px solid ${COLORS.yellow}`, boxShadow: "7px 8px 0 rgba(17,17,22,.3)"}}>
        <Img src={staticFile(keyArt.path)} style={{width: "100%", height: "100%", objectFit: "contain"}} />
      </div>
    );
  }
  return (
    <div style={{marginTop: 18, background: "#19191F", border: `4px solid ${COLORS.yellow}`, padding: 17, color: "white", boxShadow: "7px 8px 0 rgba(17,17,22,.3)"}}>
      <div style={{fontFamily: "Georgia, serif", color: COLORS.yellow, fontSize: 18, letterSpacing: 2}}>TRACE THE RATER • EDITORIAL SPOTLIGHT</div>
      <div style={{fontFamily: "Impact, sans-serif", fontSize: 37, lineHeight: 1, marginTop: 10}}>THE DAY THE EARTH BLEW UP</div>
      <div style={{fontFamily: "Arial, sans-serif", fontSize: 17, fontWeight: 700, marginTop: 12}}>A big-screen Looney Tunes adventure that really stuck with Trace.</div>
      <div style={{fontFamily: "Arial, sans-serif", fontSize: 9, fontWeight: 700, marginTop: 12, letterSpacing: 1}}>THEATRICAL KEY ART NOT CLEARED</div>
    </div>
  );
}

function BundleArt() {
  return (
    <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 20, color: COLORS.ink}}>
      <div style={{padding: "12px 10px", background: COLORS.paper, border: `2px solid ${COLORS.ink}`, textAlign: "center", font: "800 14px Arial, sans-serif"}}>
        Paramount+<div style={{font: "700 8px Arial, sans-serif", marginTop: 3}}>TEXT LABEL</div>
      </div>
      <div style={{fontFamily: "Impact, sans-serif", fontSize: 34, color: COLORS.red}}>+</div>
      <div style={{padding: "12px 10px", background: COLORS.paper, border: `2px solid ${COLORS.ink}`, textAlign: "center", font: "800 14px Arial, sans-serif"}}>
        HBO Max<div style={{font: "700 8px Arial, sans-serif", marginTop: 3}}>TEXT LABEL</div>
      </div>
    </div>
  );
}

function SceneContent({scene}) {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  return (
    <>
      <Panel scene={scene}>
        {scene.id === "hook" && (
          <div style={{marginTop: 18, background: COLORS.yellow, padding: "12px 15px", border: `3px solid ${COLORS.ink}`, fontFamily: "Arial, sans-serif", fontSize: 21, fontWeight: 900}}>
            A LOONEY TUNES TWIST FOR THE STREAMING ERA
          </div>
        )}
        {scene.id === "streaming" && (
          <>
            <div style={{marginTop: 15, fontFamily: "Arial, sans-serif", fontWeight: 900, fontSize: 22}}>DECEMBER 18 • PARAMOUNT+</div>
            <div style={{marginTop: 9, fontFamily: "Georgia, serif", fontSize: 20, lineHeight: 1.2}}>A movie with a wild distribution journey finally gets its streaming moment.</div>
          </>
        )}
        {scene.id === "history" && <TimelineArt />}
        {scene.id === "ownership" && <CorporateArt />}
        {scene.id === "ownership" && seconds >= 50 && <BundleArt />}
        {scene.id === "favorite" && <FavoriteArt />}
        {scene.id === "future" && (
          <>
            <div style={{marginTop: 18, fontFamily: "Georgia, serif", fontSize: 22, lineHeight: 1.25}}>More Looney Tunes projects. Better opportunities for animation. A future worth building.</div>
            <div style={{marginTop: 18, background: COLORS.blue, color: "white", padding: "12px 16px", fontFamily: "Impact, sans-serif", fontSize: 28, textAlign: "center"}}>DING DING DING!</div>
          </>
        )}
      </Panel>
      {scene.id === "streaming" && <PosterOverlay />}
    </>
  );
}

function SegmentedPresenter() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seconds = frame / fps;
  const range = PRESENTER_RANGES.find((item) => seconds >= item.start && seconds < item.end);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const matteRef = useRef(null);
  const keyedRef = useRef(null);
  const segmenterRef = useRef(null);
  const [modelReady, setModelReady] = useState(false);
  const [modelHandle] = useState(() => delayRender("Loading local presenter segmentation model"));
  const frameHandle = useMemo(() => delayRender(`Preparing presenter frame ${frame}`, {timeoutInMilliseconds: 120000}), [frame]);

  useEffect(() => {
    let cancelled = false;
    let segmenter;
    const load = async () => {
      try {
        const wasm = `${staticFile("mediapipe/wasm")}/`;
        const vision = await FilesetResolver.forVisionTasks(wasm);
        segmenter = await ImageSegmenter.createFromOptions(vision, {
          baseOptions: {modelAssetPath: staticFile("selfie_segmenter.tflite"), delegate: "CPU"},
          runningMode: "IMAGE",
          outputConfidenceMasks: true,
          outputCategoryMask: false,
        });
        if (cancelled) {
          segmenter.close();
          return;
        }
        segmenterRef.current = segmenter;
        setModelReady(true);
        continueRender(modelHandle);
      } catch (error) {
        cancelRender(error);
      }
    };
    load();
    return () => {
      cancelled = true;
      segmenter?.close();
    };
  }, [modelHandle]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    const ctx = canvas.getContext("2d", {willReadFrequently: true});
    let cancelled = false;
    let loadListener;

    const finish = () => {
      if (!cancelled) continueRender(frameHandle);
    };
    const processFrame = () => {
      if (cancelled) return;
      if (range && (!modelReady || !segmenterRef.current)) return;
      if (!range) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        finish();
        return;
      }
      try {
        const result = segmenterRef.current.segment(video);
        const labels = segmenterRef.current.getLabels();
        const personIndex = labels.findIndex((label) => /person|foreground/i.test(label));
        const masks = result.confidenceMasks || [];
        const mask = masks[personIndex >= 0 ? personIndex : masks.length - 1];
        if (!mask) throw new Error("The person-segmentation model returned no foreground mask.");

        const matte = matteRef.current || document.createElement("canvas");
        matte.width = mask.width;
        matte.height = mask.height;
        matteRef.current = matte;
        const matteContext = matte.getContext("2d", {willReadFrequently: true});
        const matteImage = matteContext.createImageData(mask.width, mask.height);
        const confidence = mask.getAsFloat32Array();
        for (let index = 0; index < confidence.length; index += 1) {
          const value = Math.max(0, Math.min(1, (confidence[index] - 0.12) / 0.74));
          const x = index % mask.width;
          const y = Math.floor(index / mask.width);
          const edge = Math.min(1, x / 8, (mask.width - 1 - x) / 8, y / 6, (mask.height - 1 - y) / 4);
          const alpha = Math.round(value * value * (3 - 2 * value) * edge * 255);
          const pixel = index * 4;
          matteImage.data[pixel] = 255;
          matteImage.data[pixel + 1] = 255;
          matteImage.data[pixel + 2] = 255;
          matteImage.data[pixel + 3] = alpha;
        }
        matteContext.putImageData(matteImage, 0, 0);

        const keyed = keyedRef.current || document.createElement("canvas");
        keyed.width = 720;
        keyed.height = 1280;
        keyedRef.current = keyed;
        const keyedContext = keyed.getContext("2d", {willReadFrequently: true});
        keyedContext.clearRect(0, 0, keyed.width, keyed.height);
        keyedContext.drawImage(video, 0, 0, keyed.width, keyed.height);
        keyedContext.globalCompositeOperation = "destination-in";
        keyedContext.drawImage(matte, 0, 0, keyed.width, keyed.height);
        keyedContext.globalCompositeOperation = "source-over";
        masks.forEach((item) => item.close());
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(keyed, 0, 300, 720, 980, 0, 0, canvas.width, canvas.height);
        finish();
      } catch (error) {
        cancelRender(error);
      }
    };

    const seek = () => {
      if (cancelled) return;
      if (!range) {
        processFrame();
        return;
      }
      if (!modelReady || !segmenterRef.current) return;
      if (video.readyState < 2) {
        loadListener = () => seek();
        video.addEventListener("loadeddata", loadListener, {once: true});
        return;
      }
      const target = Math.min(frame / fps, 79.85);
      if (Math.abs(video.currentTime - target) < 1 / (fps * 2) && !video.seeking) {
        processFrame();
        return;
      }
      video.currentTime = target;
      const waitForSeek = () => {
        if (cancelled) return;
        if (video.readyState >= 2 && !video.seeking && Math.abs(video.currentTime - target) < 1 / (fps * 2)) {
          processFrame();
          return;
        }
        requestAnimationFrame(waitForSeek);
      };
      requestAnimationFrame(waitForSeek);
    };

    seek();
    return () => {
      cancelled = true;
      if (loadListener) video.removeEventListener("loadeddata", loadListener);
    };
  }, [frame, frameHandle, fps, modelReady, range]);

  const enter = range ? interpolate(seconds, [range.start, range.start + 0.55], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 0;
  const leave = range ? interpolate(seconds, [range.end - 0.55, range.end], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 0;
  const visible = Math.min(enter, leave);
  const direction = range?.side === "left" ? -1 : 1;
  const targetX = direction * (direction < 0 ? 240 : 300);
  const offscreenX = direction * 820;
  const x = interpolate(visible, [0, 1], [offscreenX, targetX]);
  const scale = 0.98 + Math.sin(seconds * 1.7) * 0.003;

  return (
    <>
      <video
        ref={videoRef}
        src={staticFile("presenter.mp4")}
        muted
        playsInline
        preload="auto"
        style={{position: "absolute", width: 2, height: 2, left: -10, top: -10, opacity: 0, pointerEvents: "none"}}
      />
      <div style={{
        position: "absolute", zIndex: 25, left: 0, bottom: 0, width: 720, height: 980, overflow: "hidden",
        opacity: visible,
        transform: `translate(${x}px, -10px) scale(${scale})`,
        transformOrigin: "bottom center",
        filter: "drop-shadow(0 10px 14px rgba(0,0,0,.25))",
      }}>
        <canvas ref={canvasRef} width={720} height={980} style={{position: "absolute", left: 0, top: 0, width: 720, height: 980}} />
      </div>
    </>
  );
}

function CaptionBox() {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const current = CAPTIONS.find(([start, end]) => seconds >= start && seconds < end);
  if (!current) return null;
  const age = frame - current[0] * FPS;
  const y = interpolate(age, [0, 10], [35, 0], {extrapolateRight: "clamp"});
  return (
    <div style={{
      position: "absolute", zIndex: 40, bottom: 66, left: 32, right: 32,
      transform: `translateY(${y}px)`,
      padding: "17px 20px", minHeight: 74, boxSizing: "border-box",
      background: "rgba(17,17,22,.94)", borderLeft: `10px solid ${COLORS.yellow}`,
      color: "white", fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 24, lineHeight: 1.2,
      boxShadow: "0 8px 20px rgba(0,0,0,.25)",
    }}>
      {current[2]}
    </div>
  );
}

function ChapterWipe() {
  const frame = useCurrentFrame();
  const boundary = SCENES.slice(1).find((scene) => Math.abs(frame - scene.start * FPS) <= 9);
  if (!boundary) return null;
  const local = frame - boundary.start * FPS;
  const width = interpolate(local, [-9, 0, 9], [0, 720, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <div style={{position: "absolute", zIndex: 35, top: 600, left: 0, height: 22, width, background: COLORS.yellow, borderTop: `4px solid ${COLORS.ink}`, borderBottom: `4px solid ${COLORS.ink}`}} />
  );
}

function ProgressFooter() {
  const frame = useCurrentFrame();
  const progress = frame / (FPS * DURATION_SECONDS);
  return (
    <div style={{position: "absolute", zIndex: 50, bottom: 0, left: 0, right: 0, height: 32, background: COLORS.ink, borderTop: `5px solid ${COLORS.yellow}`, color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 900, letterSpacing: 1}}>
      <span>TRACE THE RATER • ANIMATION DESERVES A FUTURE</span>
      <span>{Math.floor(progress * 100)}%</span>
      <div style={{position: "absolute", left: 0, top: -5, height: 5, width: `${progress * 100}%`, background: COLORS.blue}} />
    </div>
  );
}

export function CoyoteVsAcme() {
  const frame = useCurrentFrame();
  const scene = sceneAt(frame / FPS);
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.paper, overflow: "hidden", fontFamily: "Arial, sans-serif"}}>
      <Audio src={staticFile("narration.mp4")} />
      <PaperBackdrop scene={scene} />
      <BrandHeader />
      <SceneContent scene={scene} />
      <SegmentedPresenter />
      <CaptionBox />
      <ChapterWipe />
      <ProgressFooter />
    </AbsoluteFill>
  );
}
