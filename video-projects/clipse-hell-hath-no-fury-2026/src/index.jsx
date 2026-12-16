import React, {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {useAudioData} from "@remotion/media-utils";
import {FilesetResolver, ImageSegmenter} from "@mediapipe/tasks-vision";
import audioMetadata from "../public/narration-duration.json";
import assetManifest from "../asset-manifest.json";

export const FPS = 30;
export const NARRATION_SECONDS = audioMetadata.durationSeconds;
export const OUTRO_SECONDS = 5;
export const DURATION_IN_FRAMES = Math.ceil((NARRATION_SECONDS + OUTRO_SECONDS) * FPS);

const C = {
  ink: "#171514",
  paper: "#f2e7d0",
  red: "#c52929",
  yellow: "#ffd84a",
  cream: "#fff8e9",
  blue: "#2245a5",
};

const CHAPTERS = [
  {
    id: "opening",
    kicker: "TRACE THE RATER • ALBUM FILE 006",
    title: "HELL HATH NO FURY",
    deck: "Clipse • 2006 • A perfect album, track by track.",
    accent: C.red,
    details: ["100 / 100", "AOTY ALBUM RATING", "THE NEPTUNES"],
    lines: [
      "DING DING DING! It's Trace The Rater time!",
      "What makes an album deserving of a perfect score?",
      "Is it the production?",
      "The songwriting?",
      "The overall listening experience?",
      "Or is it simply the feeling you get when you hear an album that manages to deliver from beginning to end?",
      "Well, today, we're talking about an album that checks almost all those boxes for me: Clipse's Hell Hath No Fury.",
    ],
  },
  {
    id: "the-verdict",
    kicker: "THE FIRST LISTEN",
    title: "A PERFECT ALBUM EXPERIENCE",
    deck: "A 100/100 AOTY rating, built on consistency and feeling.",
    accent: C.yellow,
    details: ["PRODUCTION", "SONGWRITING", "REPLAY VALUE"],
    lines: [
      "This album is, quite frankly, an incredible listening experience.",
      "I gave it a 100 out of 100 on Album of the Year, and I genuinely don't know what else to say besides that the production is something you really can't go wrong with.",
    ],
  },
  {
    id: "the-producer",
    kicker: "THE SOUND • PHARRELL WILLIAMS",
    title: "A PRODUCER'S PRODUCER",
    deck: "The case for Pharrell, and a deliberately spicy comparison.",
    accent: C.blue,
    details: ["PHARRELL", "THE NEPTUNES", "KANYE?"],
    lines: [
      "One of the biggest things that stands out to me is Pharrell Williams' production.",
      "In fact, I think there's a reasonable argument to be made that Pharrell might be a better producer than Kanye West.",
      "Now, I know that's probably going to be a hot take for some people, but I think Pharrell deserves that kind of recognition.",
      "His production has an incredible amount of diversity.",
      "Just look at projects like Let God Sort Em Out and Hell Hath No Fury.",
      "There's a distinct musical identity to his work, and he knows how to make beats that complement the artists performing over them.",
      "And that's exactly what makes this album so enjoyable.",
    ],
  },
  {
    id: "the-craft",
    kicker: "THE DETAILS • NO TWO BEATS ALIKE",
    title: "EVERY TRACK HAS A MOMENT",
    deck: "Songwriting, production, energy, and vivid musical details.",
    accent: C.red,
    details: ["NIGHTMARES", "HELLO NEW WORLD", "A DISTINCT IDENTITY"],
    lines: [
      "Almost every song on Hell Hath No Fury feels like it has something special going for it.",
      "Whether it's the songwriting, the production, the overall energy, or the vibrant musical elements, there's always something that catches my attention.",
      "Songs like Nightmares and Hello New World are particularly good examples of that diversity.",
    ],
  },
  {
    id: "nightmares",
    kicker: "THE STANDOUT • PUSH A T",
    title: "NIGHTMARES",
    deck: "A contender for Pusha T's best song. That beat is unreal.",
    accent: C.yellow,
    details: ["THE CHORUS", "THE BEAT", "THE ATMOSPHERE"],
    lines: [
      "But if I had to pick one standout track, it would probably be Nightmares.",
      "I genuinely think Nightmares might be Pusha T's best song of all time.",
      "The chorus is fantastic, the beat is absolutely incredible, and the entire track has an atmosphere that makes it especially memorable.",
      "I also appreciate how well the song complements my own listening experiences.",
      "It's one of those tracks that makes me want to come back and listen again.",
      "And honestly, that beat might be one of my top ten favorite beats of all time!",
    ],
  },
  {
    id: "deep-cuts",
    kicker: "THE WHOLE TRACKLIST • 12 SONGS",
    title: "MORE THAN ONE FAVORITE",
    deck: "A strong run of tracks makes the album feel complete.",
    accent: C.blue,
    details: ["MOMMA I'M SO SORRY", "MR. ME TOO • WAMP WAMP", "KEYS OPEN DOORS • TRILL"],
    lines: [
      "Of course, the album isn't just about one standout song.",
      "Tracks like Momma I'm So Sorry, Mr. Me Too, Wamp Wamp (What It Do), Ride Around Shining, Keys Open Doors, Ain't Cha, and Trill all contribute to what makes this project so impressive.",
      "Even the intro, We Got It for Cheap, helps establish the album's identity.",
    ],
  },
  {
    id: "the-scores",
    kicker: "THE SCORECARD • 12 TRACKS",
    title: "TEN PERFECT SCORES",
    deck: "Two tracks below 100. The album still earns a perfect rating.",
    accent: C.red,
    details: ["10 TRACKS • 100", "DIRTY MONEY • 90", "CHINESE NEW YEAR • 95"],
    lines: [
      "Now, if you're wondering how I arrived at that perfect album score, here's a look at my individual track ratings.",
      "Out of the twelve tracks, ten received a 100 out of 100.",
      "Dirty Money received a 90, while Chinese New Year received a 95.",
      "And despite those two slightly lower track scores, the album as a complete listening experience still earns my perfect rating.",
    ],
  },
  {
    id: "the-takeaway",
    kicker: "THE BIG PICTURE • ALBUMS ARE MORE THAN AVERAGES",
    title: "THE WHOLE IS THE POINT",
    deck: "Sequencing, consistency, production, and the experience all count.",
    accent: C.yellow,
    details: ["SEQUENCING", "CONSISTENCY", "THE REPLAY TEST"],
    lines: [
      "That's something worth remembering: an album's overall quality isn't necessarily determined by whether every single track receives an identical score.",
      "The sequencing, production, consistency, and overall experience all contribute to the final verdict.",
      "Ultimately, Hell Hath No Fury is an incredible album, and I would absolutely listen to it again.",
    ],
  },
  {
    id: "outro",
    kicker: "YOUR TURN • TRACE THE RATER",
    title: "WHAT'S YOUR RATING?",
    deck: "Do you agree? Pharrell or Kanye? Tell me what you think.",
    accent: C.blue,
    details: ["CLIPSE", "PUSHA T", "MALICE"],
    lines: [
      "If you haven't heard it yet, I highly recommend giving it a listen.",
      "Whether you're a fan of Clipse, Pusha T, Malice, Pharrell Williams, or hip-hop in general, this is an album worth exploring.",
      "But that's my take!",
      "What do you think about Hell Hath No Fury?",
      "Do you agree with my perfect rating?",
      "And here's another question: Do you think Pharrell is a better producer than Kanye West?",
      "Let me know your thoughts!",
      "And remember, this is Trace The Rater, where we explore media, entertainment, and everything in between.",
      "DING DING DING! Thanks for watching!",
    ],
  },
];

function splitCaption(text, limit = 8) {
  const words = text.trim().split(/\s+/);
  const chunks = [];
  for (let index = 0; index < words.length; index += limit) {
    chunks.push(words.slice(index, index + limit).join(" "));
  }
  return chunks;
}

function cueWeight(text) {
  const words = text.trim().split(/\s+/).length;
  const punctuation = /[.!?]$/.test(text) ? 1.35 : /[,;:]$/.test(text) ? 0.55 : 0.12;
  return words + punctuation;
}

const weightedLines = CHAPTERS.flatMap((chapter) =>
  chapter.lines.flatMap((line) => splitCaption(line).map((text) => ({
    chapterId: chapter.id,
    text,
    weight: cueWeight(text),
  }))),
);
const totalWeight = weightedLines.reduce((sum, cue) => sum + cue.weight, 0);
let accumulatedWeight = 0;
const TIMELINE = CHAPTERS.map((chapter) => {
  const startWeight = accumulatedWeight;
  const cues = weightedLines.filter((cue) => cue.chapterId === chapter.id);
  accumulatedWeight += cues.reduce((sum, cue) => sum + cue.weight, 0);
  return {
    ...chapter,
    start: (startWeight / totalWeight) * NARRATION_SECONDS,
    end: (accumulatedWeight / totalWeight) * NARRATION_SECONDS,
  };
});

accumulatedWeight = 0;
const CAPTIONS = weightedLines.map((cue) => {
  const start = (accumulatedWeight / totalWeight) * NARRATION_SECONDS;
  accumulatedWeight += cue.weight;
  return {
    ...cue,
    start,
    end: (accumulatedWeight / totalWeight) * NARRATION_SECONDS,
  };
});

function chapterAt(seconds) {
  return TIMELINE.find((chapter) => seconds >= chapter.start && seconds < chapter.end) || TIMELINE[TIMELINE.length - 1];
}

function PaperBackdrop({chapter}) {
  const frame = useCurrentFrame();
  const drift = (frame * 0.18) % 140;
  return (
    <AbsoluteFill style={{
      overflow: "hidden",
      backgroundColor: C.ink,
      backgroundImage: "radial-gradient(ellipse at 82% 18%, rgba(197,41,41,.25), transparent 34%), radial-gradient(ellipse at 8% 68%, rgba(255,216,74,.12), transparent 38%), repeating-linear-gradient(0deg, rgba(255,248,233,.035) 0px, rgba(255,248,233,.035) 1px, transparent 1px, transparent 5px)",
      color: C.cream,
    }}>
      <div style={{position: "absolute", left: -40, top: 220 + drift, width: 900, height: 2, background: C.paper, opacity: 0.13, transform: "rotate(-8deg)"}} />
      <div style={{position: "absolute", right: -25, top: 640 - drift, width: 820, height: 3, background: chapter.accent, opacity: 0.42, transform: "rotate(9deg)"}} />
      <div style={{position: "absolute", inset: 20, border: `1px solid ${C.paper}`, opacity: 0.15}} />
      <div style={{position: "absolute", left: 32, top: 115, width: 8, height: 860, background: chapter.accent, opacity: 0.85}} />
      <div style={{position: "absolute", right: 33, top: 120, bottom: 116, width: 2, background: C.paper, opacity: 0.18}} />
      <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(ellipse at center, transparent 36%, rgba(0,0,0,.62) 100%)"}} />
    </AbsoluteFill>
  );
}

function BrandHeader() {
  return (
    <div style={{position: "absolute", zIndex: 45, top: 28, left: 34, right: 34, height: 82, padding: "0 16px", display: "flex", alignItems: "center", background: C.paper, border: `3px solid ${C.ink}`, boxShadow: `7px 8px 0 ${C.red}`, boxSizing: "border-box"}}>
      <Img src={staticFile("trace-the-rater-logo.png")} style={{width: 200, height: 59, objectFit: "contain", background: "white", padding: 3, boxSizing: "border-box"}} />
      <div style={{marginLeft: "auto", color: C.ink, font: "900 14px/1.2 Arial,sans-serif", letterSpacing: 1.5, textAlign: "right"}}>
        THE ALBUM FILE
        <div style={{color: C.red, fontSize: 11, marginTop: 4}}>HIP-HOP • REVIEW</div>
      </div>
    </div>
  );
}

function EditorialAlbumCard() {
  return (
    <div style={{
      width: "100%", height: 275, padding: 18, boxSizing: "border-box",
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      color: C.ink, background: `linear-gradient(145deg, ${C.paper}, #dfceb0)`,
      border: `2px solid ${C.ink}`,
    }}>
      <div style={{font: "900 9px Arial,sans-serif", letterSpacing: 1.4, color: C.red}}>TRACE THE RATER • EDITORIAL REVIEW</div>
      <div style={{font: "900 30px/.98 Georgia,serif", letterSpacing: -1}}>
        HELL<br />HATH NO<br /><span style={{color: C.red}}>FURY</span>
      </div>
      <div style={{font: "700 9px/1.4 'Courier New',monospace", letterSpacing: 1}}>
        CLIPSE • 2006<br />ALBUM ART NOT PROVIDED
      </div>
    </div>
  );
}

function ProducerPhotoCard({chapter, frame}) {
  const {fps} = useVideoConfig();
  const age = Math.max(0, frame - chapter.start * fps);
  const pop = spring({frame: age, fps, config: {damping: 13, stiffness: 145}});
  const people = [
    {name: "Pharrell Williams", subject: "Pharrell Williams"},
    {name: "Kanye West", subject: "Kanye West"},
  ];
  return (
    <div style={{
      position: "absolute", zIndex: 24, right: 39, top: 500, width: 205,
      padding: 9, background: C.paper, border: `3px solid ${C.ink}`,
      boxShadow: "9px 10px 0 rgba(0,0,0,.42)",
      transform: `translateX(${interpolate(pop, [0, 1], [70, 0])}px) scale(${0.91 + pop * 0.09})`,
      opacity: pop,
    }}>
      {people.map((person) => {
        const image = assetManifest.assets.find((asset) => asset.subject === person.subject);
        const hasPhoto = image?.status === "ready";
        return (
          <div key={person.name} style={{height: 128, marginBottom: 8, display: "grid", placeItems: "center", overflow: "hidden", background: C.ink, border: `1px solid ${C.ink}`, color: C.paper}}>
            {hasPhoto ? (
              <Img src={staticFile(image.path)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
            ) : (
              <div style={{textAlign: "center", font: "900 17px/1.1 Georgia,serif"}}>
                {person.name}
                <div style={{marginTop: 7, font: "700 8px Arial,sans-serif", letterSpacing: 1}}>EDITORIAL TEXT • NO PHOTO</div>
              </div>
            )}
          </div>
        );
      })}
      <div style={{color: C.ink, font: "900 9px 'Courier New',monospace", letterSpacing: 1}}>PRODUCER COMPARISON • TRACE THE RATER</div>
    </div>
  );
}

function AlbumCard({chapter, frame}) {
  const {fps} = useVideoConfig();
  const age = Math.max(0, frame - chapter.start * fps);
  const pop = spring({frame: age, fps, config: {damping: 13, stiffness: 145}});
  const x = interpolate(pop, [0, 1], [70, 0]);
  const isPortrait = chapter.id === "nightmares" || chapter.id === "deep-cuts";
  const image = isPortrait
    ? assetManifest.assets.find((asset) => asset.subject === "Pusha T at the Pitchfork Music Festival (2007)")
    : assetManifest.assets.find((asset) => asset.subject === "Clipse, Hell Hath No Fury (2006) album artwork");
  const hasImage = image?.status === "ready";
  const rotation = chapter.id === "nightmares" ? 3 : -2;
  return (
    <div style={{
      position: "absolute", zIndex: 24, right: 39, top: chapter.id === "opening" ? 493 : 500,
      width: 205, padding: 9, background: C.paper, border: `3px solid ${C.ink}`,
      boxShadow: "9px 10px 0 rgba(0,0,0,.42)",
      transform: `translateX(${x}px) rotate(${rotation}deg) scale(${0.91 + pop * 0.09})`,
      opacity: interpolate(pop, [0, 1], [0, 1]),
    }}>
      {hasImage ? (
        <Img
          src={staticFile(image.path)}
          style={{
            width: "100%", height: 275, objectFit: isPortrait ? "cover" : "contain",
            display: "block", filter: isPortrait ? "saturate(.82) contrast(1.05)" : "none",
          }}
        />
      ) : <EditorialAlbumCard />}
      <div style={{padding: "8px 5px 3px", color: C.ink, font: "900 10px/1.3 'Courier New',monospace", letterSpacing: 1}}>
        {isPortrait ? "PUSHA T • CLIPSE" : hasImage ? "CLIPSE • HELL HATH NO FURY" : "EDITORIAL CARD • NOT ALBUM ART"}
      </div>
    </div>
  );
}

function ChapterGraphic({chapter}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const age = Math.max(0, frame - chapter.start * fps);
  const entrance = spring({frame: age, fps, config: {damping: 16, stiffness: 125}});
  const slide = interpolate(entrance, [0, 1], [-720, 0]);
  const headingSize = chapter.id === "opening" ? 55 : chapter.title.length > 23 ? 38 : 45;
  return (
    <>
      <div style={{
        position: "absolute", zIndex: 26, top: 140, left: 36, width: 574, padding: "18px 22px 20px",
        background: C.paper, color: C.ink, border: `4px solid ${C.ink}`,
        boxShadow: `10px 12px 0 ${chapter.accent}`,
        transform: `translateX(${slide}px) rotate(-1.3deg)`,
      }}>
        <div style={{font: "900 12px/1.2 'Courier New',monospace", letterSpacing: 2, color: chapter.accent === C.yellow ? C.red : chapter.accent, marginBottom: 10}}>{chapter.kicker}</div>
        <div style={{font: `900 ${headingSize}px/.99 Impact,'Arial Narrow',sans-serif`, letterSpacing: -0.5}}>{chapter.title}</div>
        <div style={{height: 6, background: chapter.accent, margin: "13px 0 10px"}} />
        <div style={{font: "700 16px/1.3 Georgia,serif"}}>{chapter.deck}</div>
      </div>
      {chapter.id === "the-producer" && <ProducerPhotoCard chapter={chapter} frame={frame} />}
      {chapter.id !== "outro" && chapter.id !== "the-producer" && <AlbumCard chapter={chapter} frame={frame} />}
      <div style={{
        position: "absolute", zIndex: 29, left: 36, right: 38, top: 825,
        display: "flex", flexDirection: "column", gap: 8,
      }}>
        {chapter.details.map((detail, index) => {
          const delay = 7 + index * 6;
          const reveal = spring({frame: Math.max(0, age - delay), fps, config: {damping: 14, stiffness: 150}});
          return (
            <div key={detail} style={{
              width: index === 1 ? "88%" : "100%", padding: "9px 14px",
              background: index === 0 ? C.yellow : C.paper, color: C.ink,
              border: `2px solid ${C.ink}`, boxShadow: `4px 4px 0 ${index === 2 ? C.red : "rgba(0,0,0,.26)"}`,
              font: "900 15px/1.1 'Courier New',monospace", letterSpacing: 1,
              transform: `translateX(${interpolate(reveal, [0, 1], [-730, 0])}px) rotate(${index % 2 ? 0.7 : -0.5}deg)`,
            }}>{detail}</div>
          );
        })}
      </div>
      <div style={{position: "absolute", zIndex: 31, left: 38, top: 1130, color: C.paper, font: "900 10px Arial,sans-serif", letterSpacing: 2}}>
        CLIPSE • 2006 • VIRGINIA BEACH
      </div>
    </>
  );
}

function SegmentedPresenter() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const canvasRef = useRef(null);
  const matteRef = useRef(null);
  const keyedRef = useRef(null);
  const segmenterRef = useRef(null);
  const pendingFrameRef = useRef(null);
  const processedFrameRef = useRef(-1);
  const [modelReady, setModelReady] = useState(false);
  const [modelHandle] = useState(() => delayRender("Loading local presenter segmentation model", {timeoutInMilliseconds: 120000}));
  const frameHandle = useMemo(
    () => delayRender(`Preparing isolated presenter frame ${frame}`, {timeoutInMilliseconds: 120000}),
    [frame],
  );

  useEffect(() => {
    let cancelled = false;
    let segmenter;
    const load = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(`${staticFile("mediapipe/wasm")}/`);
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

  const processImage = useCallback((image, imageFrame, handle) => {
    if (!modelReady || !segmenterRef.current || processedFrameRef.current === imageFrame) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", {willReadFrequently: true});
    try {
      if (!matteRef.current || imageFrame % 6 === 0) {
        const result = segmenterRef.current.segment(image);
        const masks = result.confidenceMasks || [];
        const labels = segmenterRef.current.getLabels();
        const personIndex = labels.findIndex((label) => /person|foreground/i.test(label));
        const mask = masks[personIndex >= 0 ? personIndex : masks.length - 1];
        if (!mask) throw new Error("The person-segmentation model returned no foreground mask.");

        const matte = matteRef.current || document.createElement("canvas");
        matte.width = mask.width;
        matte.height = mask.height;
        matteRef.current = matte;
        const matteContext = matte.getContext("2d", {willReadFrequently: true});
        const matteImage = matteContext.createImageData(mask.width, mask.height);
        const confidence = mask.getAsFloat32Array();
        for (let index = 0; index < confidence.length; index++) {
          const value = Math.max(0, Math.min(1, (confidence[index] - 0.1) / 0.76));
          const x = index % mask.width;
          const y = Math.floor(index / mask.width);
          const edge = Math.min(1, x / 7, (mask.width - 1 - x) / 7, y / 6, (mask.height - 1 - y) / 5);
          const pixel = index * 4;
          const alpha = Math.round(value * value * (3 - 2 * value) * edge * 255);
          matteImage.data[pixel] = 255;
          matteImage.data[pixel + 1] = 255;
          matteImage.data[pixel + 2] = 255;
          matteImage.data[pixel + 3] = alpha;
        }
        matteContext.putImageData(matteImage, 0, 0);
        masks.forEach((item) => item.close());
      }

      const keyed = keyedRef.current || document.createElement("canvas");
      keyed.width = 720;
      keyed.height = 1280;
      keyedRef.current = keyed;
      const keyedContext = keyed.getContext("2d", {willReadFrequently: true});
      keyedContext.clearRect(0, 0, keyed.width, keyed.height);
      keyedContext.drawImage(image, 0, 0, keyed.width, keyed.height);
      keyedContext.globalCompositeOperation = "destination-in";
      keyedContext.drawImage(matteRef.current, 0, 0, keyed.width, keyed.height);
      keyedContext.globalCompositeOperation = "source-over";
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(keyed, 0, 0, canvas.width, canvas.height);
      processedFrameRef.current = imageFrame;
      continueRender(handle);
    } catch (error) {
      cancelRender(error);
    }
  }, [modelReady]);

  const onVideoFrame = useCallback((image) => {
    const pending = {image, frame, handle: frameHandle};
    pendingFrameRef.current = pending;
    processImage(image, frame, frameHandle);
  }, [frame, frameHandle, processImage]);

  useEffect(() => {
    const pending = pendingFrameRef.current;
    if (modelReady && pending && pending.frame === frame) {
      processImage(pending.image, pending.frame, pending.handle);
    }
  }, [frame, modelReady, processImage]);

  return (
    <>
      <OffthreadVideo
        src={staticFile("presenter.mp4")}
        muted
        onVideoFrame={onVideoFrame}
        style={{position: "absolute", width: 1, height: 1, left: -2, top: -2, opacity: 0, pointerEvents: "none"}}
      />
      <canvas ref={canvasRef} width={720} height={1280} style={{
        position: "absolute", zIndex: 20, inset: 0, width: 720, height: 1280,
        pointerEvents: "none", filter: "drop-shadow(0 10px 12px rgba(0,0,0,.42))",
      }} />
    </>
  );
}

function CaptionBox() {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const cue = CAPTIONS.find((item) => seconds >= item.start && seconds < item.end);
  if (!cue) return null;
  const age = frame - cue.start * FPS;
  const entrance = spring({frame: Math.max(0, age), fps: FPS, config: {damping: 15, stiffness: 170}});
  return (
    <div style={{
      position: "absolute", zIndex: 50, left: 32, right: 32, bottom: 59,
      minHeight: 75, padding: "15px 20px", boxSizing: "border-box",
      background: C.paper, color: C.ink, border: `3px solid ${C.ink}`,
      borderLeft: `10px solid ${C.yellow}`, boxShadow: `7px 8px 0 ${C.red}`,
      font: "900 22px/1.16 Arial,sans-serif", textAlign: "center",
      transform: `translateY(${interpolate(entrance, [0, 1], [38, 0])}px) rotate(-0.4deg)`,
      opacity: entrance,
    }}>{cue.text}</div>
  );
}

function TransitionWipe() {
  const frame = useCurrentFrame();
  const transitions = TIMELINE.slice(1).map((chapter) => Math.round(chapter.start * FPS));
  const atTransition = transitions.find((boundary) => Math.abs(frame - boundary) <= 16);
  if (atTransition === undefined) return null;
  const local = frame - atTransition;
  const width = interpolate(local, [-16, 0, 16], [0, 720, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return <div style={{position: "absolute", zIndex: 60, top: 725, left: 0, width, height: 24, background: C.yellow, borderTop: `4px solid ${C.ink}`, borderBottom: `4px solid ${C.ink}`}} />;
}

function ProgressFooter() {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / (NARRATION_SECONDS * FPS));
  const chapter = chapterAt(frame / FPS);
  return (
    <div style={{position: "absolute", zIndex: 48, left: 0, right: 0, bottom: 0, height: 31, padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: C.ink, borderTop: `4px solid ${C.yellow}`, color: C.paper, font: "900 10px Arial,sans-serif", letterSpacing: 1}}>
      <span>TRACE THE RATER • {chapter.kicker}</span>
      <span>{Math.floor(progress * 100)}%</span>
      <div style={{position: "absolute", left: 0, top: -4, height: 4, width: `${progress * 100}%`, background: C.red}} />
    </div>
  );
}

function narrationEnergy(audioData, frame) {
  if (!audioData) return 0.3;
  const center = Math.floor((frame / FPS) * audioData.sampleRate);
  const radius = Math.floor(audioData.sampleRate * 0.075);
  const channel = audioData.channelWaveforms[0];
  const stride = Math.max(1, Math.floor(radius / 48));
  let total = 0;
  let count = 0;
  for (let index = Math.max(0, center - radius); index < Math.min(channel.length, center + radius); index += stride) {
    total += channel[index] * channel[index];
    count++;
  }
  return count ? Math.sqrt(total / count) : 0;
}

function AudioMix() {
  const frame = useCurrentFrame();
  const audioData = useAudioData(staticFile("narration.wav"), {sampleRate: 8000});
  const time = frame / FPS;
  const fadeIn = interpolate(time, [0, 1.4], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const fadeOut = interpolate(time, [NARRATION_SECONDS + 1, NARRATION_SECONDS + OUTRO_SECONDS], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const scoreVolume = (localFrame) => {
    const energy = narrationEnergy(audioData, localFrame);
    return (energy > 0.006 ? 0.1 : 0.18) * fadeIn * fadeOut;
  };
  const effectVolume = (localFrame) => {
    const t = localFrame / FPS;
    return 0.28 * interpolate(t, [0, 1, NARRATION_SECONDS + 2, NARRATION_SECONDS + OUTRO_SECONDS], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  };
  return (
    <>
      <Audio src={staticFile("score.wav")} volume={scoreVolume} />
      <Audio src={staticFile("sound-effects.wav")} volume={effectVolume} />
      <Audio src={staticFile("narration.wav")} volume={1} />
    </>
  );
}

function EndCard() {
  const frame = useCurrentFrame();
  const age = Math.max(0, frame - Math.floor(NARRATION_SECONDS * FPS));
  const {fps} = useVideoConfig();
  const entrance = spring({frame: age, fps, config: {damping: 12, stiffness: 130}});
  const albumArtwork = assetManifest.assets.find((asset) => asset.subject === "Clipse, Hell Hath No Fury (2006) album artwork");
  return (
    <AbsoluteFill style={{zIndex: 70, justifyContent: "center", alignItems: "center", background: C.ink, color: C.paper, textAlign: "center", padding: 50, boxSizing: "border-box"}}>
      <div style={{position: "absolute", inset: 24, border: `2px solid ${C.paper}`, opacity: 0.38}} />
      <div style={{transform: `scale(${interpolate(entrance, [0, 1], [0.82, 1])})`, opacity: entrance}}>
        {albumArtwork?.status === "ready" ? (
          <Img src={staticFile(albumArtwork.path)} style={{width: 220, height: 293, objectFit: "contain", border: `7px solid ${C.paper}`, boxShadow: `10px 12px 0 ${C.red}`}} />
        ) : (
          <div style={{width: 220, height: 293, border: `7px solid ${C.paper}`, boxShadow: `10px 12px 0 ${C.red}`}}>
            <EditorialAlbumCard />
          </div>
        )}
        <div style={{marginTop: 30, font: "900 42px/1 Impact,Arial,sans-serif", letterSpacing: 2}}>WHAT'S YOUR RATING?</div>
        <div style={{marginTop: 13, color: C.yellow, font: "900 17px 'Courier New',monospace", letterSpacing: 2}}>TRACE THE RATER • ALBUM REVIEW</div>
        <div style={{margin: "24px auto 0", width: 520, borderTop: `2px solid ${C.paper}`, paddingTop: 14, font: "12px/1.5 Arial,sans-serif"}}>
          Photo: Erik Abderhalden, “Pusha T,” Pitchfork Music Festival, 2007 • CC BY 2.0 • Wikimedia Commons
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function ClipseAlbumReview() {
  const frame = useCurrentFrame();
  const chapter = chapterAt(frame / FPS);
  const inOutro = frame >= Math.floor(NARRATION_SECONDS * FPS);
  return (
    <AbsoluteFill style={{background: C.ink, overflow: "hidden", fontFamily: "Arial,sans-serif"}}>
      <PaperBackdrop chapter={chapter} />
      <BrandHeader />
      {!inOutro && <ChapterGraphic chapter={chapter} />}
      {!inOutro && <SegmentedPresenter />}
      {!inOutro && <CaptionBox />}
      {!inOutro && <TransitionWipe />}
      {!inOutro && <ProgressFooter />}
      {inOutro && <EndCard />}
      <AudioMix />
    </AbsoluteFill>
  );
}
