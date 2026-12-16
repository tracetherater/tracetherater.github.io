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
import durationData from "../public/narration-duration.json";
import storyboard from "../storyboard.json";

export const FPS = 30;
export const INTRO_SECONDS = 4;
export const OUTRO_SECONDS = 3;
export const NARRATION_FRAMES = Math.round(durationData.durationSeconds * FPS);
export const INTRO_FRAMES = INTRO_SECONDS * FPS;
export const NARRATION_END_FRAME = INTRO_FRAMES + NARRATION_FRAMES;
export const DURATION_IN_FRAMES = NARRATION_END_FRAME + OUTRO_SECONDS * FPS;

const C = {
  ink: "#081321",
  navy: "#0d1d32",
  panel: "#14283f",
  white: "#f6f1e7",
  muted: "#a9b8c8",
  yellow: "#ffd15c",
  coral: "#ff715b",
  cyan: "#62d5dc",
  violet: "#b69aff",
  green: "#73d7a8",
};

const CHAPTERS = [
  {
    title: "HOLLYWOOD'S ANIMATION EXPERIMENT",
    eyebrow: "THE SAME FRANCHISE. A DIFFERENT MEDIUM.",
    visual: "medium-switch",
    script: [
      "What happens when Hollywood takes a successful live-action franchise and decides to bring it back through animation?",
      "Is it an opportunity to tell stories that wouldn't otherwise be possible, a business strategy to keep recognizable properties alive, or simply another attempt to capitalize on an established audience?",
      "Well, animation has always been capable of telling stories that live-action productions cannot easily accomplish.",
      "But there's an interesting development happening in entertainment: established live-action franchises are increasingly exploring animation as another way to continue their stories.",
    ],
  },
  {
    title: "TED, REIMAGINED",
    eyebrow: "A LIVE-ACTION COMEDY RETURNS IN ANIMATION",
    visual: "ted-timeline",
    script: [
      "And one of the latest examples is Ted: The Animated Series.",
      "The franchise, originally introduced through the 2012 comedy film Ted, has expanded through a sequel and a live-action television prequel.",
      "Now, Seth MacFarlane is bringing the franchise back in animated form.",
      "The upcoming series premieres December 17 on Peacock, with eight episodes arriving at launch.",
      "MacFarlane returns as the voice of Ted, alongside Mark Wahlberg, Amanda Seyfried, and Jessica Barth, who reprise their respective roles.",
      "But why animation?",
    ],
  },
  {
    title: "A CREATIVE CHOICE — AND A PRACTICAL ONE",
    eyebrow: "THE PRODUCTION MATH",
    visual: "production-economics",
    script: [
      "According to MacFarlane, one consideration was economic.",
      "Creating Ted through computer-generated imagery for a live-action production is expensive.",
      "Animation provides another way to continue the franchise while making the production more practical.",
      "That's an interesting point because animation isn't necessarily just an artistic decision.",
      "It can also be a production decision.",
      "And that brings us to a much bigger question: What exactly does animation offer an established entertainment franchise?",
    ],
  },
  {
    title: "A DIFFERENT KIND OF VISUAL FREEDOM",
    eyebrow: "WHAT THE MEDIUM MAKES POSSIBLE",
    visual: "visual-flexibility",
    script: [
      "For starters, animation gives filmmakers and television creators a different level of visual flexibility.",
      "Characters can interact with environments, situations, and exaggerated scenarios without being limited by the same physical production requirements associated with live-action filmmaking.",
      "That doesn't mean animation is automatically cheaper or easier to produce.",
      "High-quality animation requires talented artists, animators, voice performers, writers, production teams, and substantial financial investment.",
      "However, the medium can offer creative opportunities that would be considerably more complicated to achieve through live-action production.",
    ],
  },
  {
    title: "FAMILIAR CHARACTERS, NEW PERFORMANCES",
    eyebrow: "VOICE IS A PERFORMANCE MEDIUM",
    visual: "voice-cast",
    script: [
      "And there's another advantage: recognizable characters can continue their stories without necessarily requiring every original performer to appear on camera.",
      "Voice acting is an entirely different performance discipline, and audiences can still recognize familiar characters through their voices, personalities, dialogue, and relationships.",
    ],
  },
  {
    title: "ANIMATION INSIDE ESTABLISHED UNIVERSES",
    eyebrow: "ONE STORY WORLD. MULTIPLE FORMATS.",
    visual: "franchise-universe",
    script: [
      "Of course, Ted isn't the first entertainment property to explore animation after establishing itself in another medium.",
      "Star Trek, for example, expanded its television universe through Star Trek: Lower Decks, an animated comedy that explores another corner of the franchise.",
      "Other entertainment properties have also experimented with animated spin-offs, special presentations, and stories that expand their existing universes.",
      "These examples demonstrate that animation doesn't have to exist separately from live-action entertainment.",
      "Both mediums can contribute to the same fictional universe.",
    ],
  },
  {
    title: "THE BUSINESS OF BEING RECOGNIZABLE",
    eyebrow: "FRANCHISES HAVE A HEAD START",
    visual: "business-case",
    script: [
      "But let's talk about the business side of this development.",
      "Hollywood studios have a financial incentive to invest in properties audiences already recognize.",
      "Established franchises come with existing characters, stories, and potential audiences.",
      "That recognition can make a project easier to market than an entirely unfamiliar property.",
    ],
  },
  {
    title: "RECOGNITION ISN'T THE SAME AS QUALITY",
    eyebrow: "AUDIENCES STILL EXPECT A REASON TO CARE",
    visual: "quality-check",
    script: [
      "However, there's a difference between using an established franchise as a foundation for creative storytelling and simply relying on nostalgia to attract viewers.",
      "Audiences still expect quality.",
      "A recognizable character doesn't automatically guarantee an entertaining television series.",
      "A successful adaptation needs compelling writing, appropriate storytelling, and a reason to exist beyond reminding people that a particular franchise is still around.",
      "And this is where I think studios should pay particular attention.",
    ],
  },
  {
    title: "ANIMATION IS NOT A BACKUP PLAN",
    eyebrow: "A MEDIUM WITH ITS OWN CREATIVE IDENTITY",
    visual: "medium-equality",
    script: [
      "Instead of treating animation as an emergency backup plan whenever a live-action production becomes too expensive, entertainment companies should recognize animation as a legitimate creative medium with its own opportunities.",
      "There are audiences who genuinely appreciate animated storytelling, whether they're watching traditional cartoons, adult animation, animated dramas, or adaptations of established live-action properties.",
      "Animation should not be viewed as an inferior alternative to live-action entertainment.",
      "They're different storytelling mediums, and both deserve opportunities to succeed.",
    ],
  },
  {
    title: "WHAT COMES NEXT FOR TED?",
    eyebrow: "THE FORMAT IS ONLY THE BEGINNING",
    visual: "ted-return",
    script: [
      "Now, returning to Ted: The Animated Series, I'm particularly interested in seeing how this production continues the franchise while taking advantage of animation.",
      "The series picks up twelve years after Ted 2, following Ted and John as they navigate adulthood, family responsibilities, and their continued friendship.",
      "Whether the animated format ultimately makes this particular franchise better is something audiences will have to decide after watching it.",
      "But the larger conversation is worth having.",
      "Are studios genuinely exploring new creative opportunities through animation, or are they primarily using familiar intellectual properties to maintain audience interest?",
      "I think the answer can be both.",
      "A familiar franchise can provide a foundation for something genuinely entertaining and original.",
      "However, audiences should continue demanding more than recycled concepts and recognizable characters.",
      "At the end of the day, animation isn't simply a different way to draw characters we've already seen.",
      "It's an entire storytelling medium with its own artistic possibilities, production methods, and creative identity.",
      "And perhaps the future of entertainment will involve more collaboration between live-action and animation rather than treating them as competing formats.",
      "What do you think?",
      "Should Hollywood continue expanding live-action franchises through animation, or would you rather see studios invest more heavily in original animated productions?",
      "Let me know in the comments.",
      "And remember, this is Trace The Rater, bringing you media and lifestyle journalism from an eclectic perspective.",
      "DING DING DING! It's Trace The Rater time!",
    ],
  },
];

const fullScript = CHAPTERS.flatMap((chapter) => chapter.script).join(" ");
const totalWords = fullScript.trim().split(/\s+/).length;
let elapsedWords = 0;
const TIMED_CHAPTERS = CHAPTERS.map((chapter, index) => {
  const wordCount = chapter.script.join(" ").trim().split(/\s+/).length;
  const start = INTRO_FRAMES + Math.round((elapsedWords / totalWords) * NARRATION_FRAMES);
  elapsedWords += wordCount;
  const end = index === CHAPTERS.length - 1
    ? NARRATION_END_FRAME
    : INTRO_FRAMES + Math.round((elapsedWords / totalWords) * NARRATION_FRAMES);
  return {...chapter, start, end, wordCount};
});

function makeCaptions() {
  const phrases = [];
  for (const chapter of CHAPTERS) {
    for (const sentence of chapter.script) {
      const words = sentence.trim().split(/\s+/);
      for (let start = 0; start < words.length; start += 7) {
        phrases.push(words.slice(start, start + 7).join(" "));
      }
    }
  }
  let wordOffset = 0;
  return phrases.map((text) => {
    const wordCount = text.trim().split(/\s+/).length;
    const start = INTRO_FRAMES + Math.round((wordOffset / totalWords) * NARRATION_FRAMES);
    wordOffset += wordCount;
    const end = INTRO_FRAMES + Math.round((wordOffset / totalWords) * NARRATION_FRAMES);
    return {text, start, end};
  });
}

const CAPTIONS = makeCaptions();

function BrandBug({large = false}) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: large ? 18 : 12,
      padding: large ? "12px 18px" : "8px 12px",
      background: "rgba(8,19,33,.88)",
      border: `2px solid ${C.yellow}`,
      boxShadow: `6px 6px 0 ${C.coral}`,
      borderRadius: 4,
    }}>
      <Img
        src={staticFile("trace-the-rater-logo.png")}
        style={{
          width: large ? 210 : 146,
          height: large ? 72 : 50,
          objectFit: "contain",
          background: C.white,
          padding: 3,
          boxSizing: "border-box",
        }}
      />
      <div style={{
        color: C.white,
        fontFamily: "Arial, sans-serif",
        fontSize: large ? 20 : 13,
        fontWeight: 900,
        letterSpacing: 2,
        lineHeight: 1.25,
        whiteSpace: "nowrap",
      }}>
        TRACE THE RATER
        <div style={{color: C.yellow, fontSize: large ? 11 : 8, marginTop: 4, letterSpacing: 1.6}}>
          MEDIA &amp; LIFESTYLE JOURNALISM
        </div>
      </div>
    </div>
  );
}

function GrainGrid({frame}) {
  return (
    <AbsoluteFill style={{
      background: `radial-gradient(ellipse at ${62 + Math.sin(frame / 120) * 4}% 45%, #17304a 0%, ${C.ink} 62%)`,
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        inset: 0,
        opacity: 0.14,
        backgroundImage: "linear-gradient(rgba(185,211,235,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(185,211,235,.16) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        maskImage: "linear-gradient(to bottom, transparent, black 20%, black 85%, transparent)",
      }} />
      <div style={{
        position: "absolute",
        width: 900,
        height: 900,
        right: -400,
        top: 50 + Math.sin(frame / 60) * 28,
        border: "1px solid rgba(98,213,220,.12)",
        borderRadius: "50%",
        boxShadow: "0 0 0 75px rgba(98,213,220,.025), 0 0 0 150px rgba(98,213,220,.025)",
      }} />
      <div style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 180,
        background: "linear-gradient(transparent, rgba(3,10,19,.78))",
      }} />
    </AbsoluteFill>
  );
}

function LiveAnimationBridge({frame, compact = false}) {
  const pulse = 0.5 + 0.5 * Math.sin(frame / 15);
  const scale = compact ? 0.72 : 1;
  return (
    <div style={{position: "relative", width: 820 * scale, height: 480 * scale}}>
      <div style={{
        position: "absolute", left: 12, top: 54, width: 308 * scale, height: 300 * scale,
        background: "linear-gradient(150deg,#1d3448,#102033)",
        border: `2px solid ${C.cyan}`, borderRadius: 12,
        boxShadow: `0 0 ${20 + pulse * 18}px rgba(98,213,220,.2)`,
      }}>
        <div style={{position: "absolute", left: 28, top: 28, color: C.cyan, font: "800 16px Arial", letterSpacing: 3}}>LIVE-ACTION</div>
        <div style={{position: "absolute", inset: "88px 52px 46px", border: "1px solid rgba(246,241,231,.42)", borderRadius: 4}}>
          <div style={{position: "absolute", left: 24, right: 24, top: "48%", borderTop: `3px solid ${C.coral}`}} />
          <div style={{position: "absolute", left: 52, top: "32%", width: 74, height: 74, borderRadius: "50%", background: "rgba(255,113,91,.18)", border: `2px solid ${C.coral}`}} />
          <div style={{position: "absolute", right: 34, bottom: 22, width: 96, height: 44, background: "rgba(98,213,220,.12)", border: `1px solid ${C.cyan}`}} />
        </div>
      </div>
      <div style={{position: "absolute", left: 347 * scale, top: 186 * scale, width: 114 * scale, height: 66 * scale}}>
        <div style={{position: "absolute", top: 31 * scale, left: 0, right: 10 * scale, height: 3 * scale, background: C.yellow}} />
        <div style={{
          position: "absolute", right: 0, top: 20 * scale, width: 25 * scale, height: 25 * scale,
          borderTop: `${3 * scale}px solid ${C.yellow}`, borderRight: `${3 * scale}px solid ${C.yellow}`,
          transform: "rotate(45deg)",
        }} />
        <div style={{position: "absolute", left: pulse * 80 * scale, top: 22 * scale, width: 18 * scale, height: 18 * scale, borderRadius: "50%", background: C.yellow, boxShadow: `0 0 ${20 * scale}px ${C.yellow}`}} />
      </div>
      <div style={{
        position: "absolute", right: 10, top: 54, width: 308 * scale, height: 300 * scale,
        background: "linear-gradient(150deg,#332846,#17263b)",
        border: `2px solid ${C.violet}`, borderRadius: 12,
        boxShadow: `0 0 ${20 + pulse * 18}px rgba(182,154,255,.2)`,
      }}>
        <div style={{position: "absolute", left: 28, top: 28, color: C.violet, font: "800 16px Arial", letterSpacing: 3}}>ANIMATION</div>
        <div style={{position: "absolute", inset: "88px 52px 46px", border: "1px solid rgba(246,241,231,.42)", borderRadius: 4}}>
          <div style={{position: "absolute", left: 32, top: 28, width: 108, height: 108, borderRadius: "50%", background: "linear-gradient(135deg,#b69aff,#ff715b)", transform: `scale(${0.9 + pulse * 0.1})`}} />
          <div style={{position: "absolute", left: 120, bottom: 24, width: 72, height: 72, borderRadius: "48% 48% 12px 12px", background: C.cyan}} />
          <div style={{position: "absolute", left: 10, right: 10, bottom: 10, borderTop: "1px dashed rgba(246,241,231,.5)"}} />
        </div>
      </div>
      <div style={{position: "absolute", top: 394 * scale, width: "100%", textAlign: "center", color: C.muted, font: "700 14px Arial", letterSpacing: 4}}>TWO STORYTELLING LANGUAGES · ONE AUDIENCE</div>
    </div>
  );
}

function TedTimeline({frame}) {
  const milestones = [
    {year: "2012", label: "FEATURE FILM", color: C.coral},
    {year: "TED 2", label: "SEQUEL", color: C.yellow},
    {year: "PREQUEL", label: "LIVE-ACTION SERIES", color: C.cyan},
    {year: "NOW", label: "ANIMATED SERIES", color: C.violet},
  ];
  return (
    <div style={{width: 780, height: 510, position: "relative"}}>
      <div style={{position: "absolute", top: 20, left: 32, color: C.muted, font: "800 14px Arial", letterSpacing: 4}}>A FRANCHISE ACROSS FORMATS</div>
      <div style={{position: "absolute", top: 114, left: 0, right: 12, height: 3, background: "linear-gradient(90deg,#ff715b,#ffd15c,#62d5dc,#b69aff)"}} />
      {milestones.map((item, index) => {
        const x = 56 + index * 225;
        const active = index === 3;
        const lift = active ? Math.sin(frame / 13) * 4 : 0;
        return (
          <div key={item.year} style={{position: "absolute", left: x, top: 82 + lift, width: 175}}>
            <div style={{width: 22, height: 22, borderRadius: "50%", background: item.color, border: `5px solid ${C.ink}`, boxShadow: `0 0 0 2px ${item.color}`}} />
            <div style={{
              marginTop: 44, padding: "20px 16px", minHeight: 122, background: active ? "#292744" : "rgba(20,40,63,.88)",
              border: `1px solid ${item.color}`, borderRadius: 8,
              boxShadow: active ? `0 0 24px ${item.color}44` : "none",
            }}>
              <div style={{color: item.color, font: "900 23px Arial", letterSpacing: 1}}>{item.year}</div>
              <div style={{color: C.white, font: "800 11px Arial", letterSpacing: 2, marginTop: 12}}>{item.label}</div>
            </div>
          </div>
        );
      })}
      <div style={{position: "absolute", bottom: 18, right: 14, color: C.yellow, font: "800 17px Arial", letterSpacing: 2}}>DEC 17 · 8 EPISODES AT LAUNCH</div>
    </div>
  );
}

function ProductionEconomics({frame}) {
  const items = [
    {label: "CGI IN LIVE-ACTION", value: 88, color: C.coral},
    {label: "ANIMATED PRODUCTION", value: 62, color: C.cyan},
  ];
  return (
    <div style={{width: 780, height: 500, position: "relative", paddingTop: 28}}>
      <div style={{color: C.muted, font: "800 14px Arial", letterSpacing: 4, marginBottom: 32}}>RELATIVE PRODUCTION COMPLEXITY</div>
      {items.map((item, index) => {
        const width = interpolate(frame, [0, 35], [0, item.value * 5.2], {extrapolateRight: "clamp"});
        return (
          <div key={item.label} style={{margin: "0 0 38px"}}>
            <div style={{display: "flex", justifyContent: "space-between", color: C.white, font: "800 15px Arial", letterSpacing: 2, marginBottom: 12}}>
              <span>{item.label}</span>
              <span style={{color: item.color}}>{index === 0 ? "HIGH COST PRESSURE" : "A DIFFERENT WORKFLOW"}</span>
            </div>
            <div style={{height: 34, background: "rgba(246,241,231,.08)", borderRadius: 4, overflow: "hidden"}}>
              <div style={{width, height: "100%", background: `linear-gradient(90deg,${item.color}99,${item.color})`, borderRadius: 4}} />
            </div>
          </div>
        );
      })}
      <div style={{position: "absolute", bottom: 42, left: 0, right: 0, padding: "18px 22px", borderLeft: `4px solid ${C.yellow}`, background: "rgba(255,209,92,.08)", color: C.white, font: "700 17px Arial", letterSpacing: 1}}>
        ANIMATION IS A CREATIVE FORMAT — NOT A COST-FREE SHORTCUT
      </div>
    </div>
  );
}

function VisualFlexibility({frame}) {
  const panels = [
    {label: "A WORLD WITHOUT SET LIMITS", color: C.cyan, shape: "sky"},
    {label: "EXAGGERATION BY DESIGN", color: C.coral, shape: "burst"},
    {label: "IMPOSSIBLE, MADE VISIBLE", color: C.violet, shape: "orbit"},
  ];
  return (
    <div style={{width: 810, height: 500, position: "relative", display: "flex", alignItems: "center", gap: 16}}>
      {panels.map((item, index) => {
        const offset = interpolate(frame, [0, 24], [35, 0], {extrapolateRight: "clamp"});
        return (
          <div key={item.label} style={{
            width: 252, height: 330, marginTop: index % 2 ? 18 : -16,
            transform: `translateY(${offset}px) rotate(${index === 1 ? 1 : -1}deg)`,
            background: "linear-gradient(155deg,#1b3148,#0b1928)",
            border: `1px solid ${item.color}99`, borderRadius: 8, padding: 18, boxSizing: "border-box",
            boxShadow: "0 18px 36px rgba(0,0,0,.24)",
          }}>
            <div style={{color: item.color, font: "800 11px Arial", letterSpacing: 2, height: 32}}>FRAME 0{index + 1}</div>
            <div style={{height: 196, position: "relative", overflow: "hidden", border: "1px solid rgba(246,241,231,.2)", background: "rgba(0,0,0,.2)"}}>
              {item.shape === "sky" && <><div style={{position: "absolute", left: 25, top: 40, width: 95, height: 95, borderRadius: "50%", background: `${item.color}55`, border: `2px solid ${item.color}`}} /><div style={{position: "absolute", inset: "65% 0 0", background: "linear-gradient(transparent,#193347)"}} /><div style={{position: "absolute", left: 0, right: 0, top: "55%", borderTop: "1px dashed #fff8"}} /></>}
              {item.shape === "burst" && <><div style={{position: "absolute", left: 38, top: 45, width: 132, height: 132, background: `${item.color}55`, clipPath: "polygon(50% 0,61% 36%,98% 20%,72% 50%,100% 75%,62% 66%,50% 100%,38% 66%,0 80%,28% 50%,2% 20%,40% 36%)"}} /><div style={{position: "absolute", inset: 0, background: "repeating-linear-gradient(135deg,transparent 0 18px,rgba(255,255,255,.08) 18px 19px)"}} /></>}
              {item.shape === "orbit" && <><div style={{position: "absolute", left: 25, top: 50, width: 150, height: 75, border: `2px solid ${item.color}`, borderRadius: "50%", transform: "rotate(-25deg)"}} /><div style={{position: "absolute", left: 68, top: 30, width: 82, height: 82, borderRadius: "50%", background: `${item.color}33`, border: `2px solid ${item.color}`}} /><div style={{position: "absolute", left: 150, top: 110, width: 14, height: 14, borderRadius: "50%", background: C.yellow}} /></>}
            </div>
            <div style={{color: C.white, font: "800 11px/1.5 Arial", letterSpacing: 1.2, marginTop: 18}}>{item.label}</div>
          </div>
        );
      })}
      <div style={{position: "absolute", bottom: 0, right: 12, color: C.muted, font: "700 12px Arial", letterSpacing: 3}}>STORYBOARD THINKING · NOT A LIVE-ACTION SET</div>
    </div>
  );
}

function VoiceCast({frame}) {
  const names = ["SETH MACFARLANE", "MARK WAHLBERG", "AMANDA SEYFRIED", "JESSICA BARTH"];
  return (
    <div style={{width: 780, height: 500, position: "relative"}}>
      <div style={{position: "absolute", left: 12, top: 50, width: 250, height: 250, borderRadius: "50%", border: `2px solid ${C.cyan}`, boxShadow: `0 0 ${25 + Math.sin(frame / 12) * 8}px #62d5dc33`, display: "grid", placeItems: "center"}}>
        <div style={{width: 138, height: 138, borderRadius: "50%", background: "rgba(98,213,220,.1)", border: `1px solid ${C.cyan}`, display: "grid", placeItems: "center", color: C.cyan, font: "900 18px Arial", letterSpacing: 2}}>VOICE<br />PERFORMANCE</div>
        {[0, 1, 2].map((n) => <div key={n} style={{position: "absolute", inset: -18 - n * 22, border: `1px solid rgba(98,213,220,${0.36 - n * 0.08})`, borderRadius: "50%", transform: `scale(${1 + Math.sin(frame / 14 + n) * 0.025})`}} />)}
      </div>
      <div style={{position: "absolute", left: 330, top: 66, color: C.muted, font: "800 13px Arial", letterSpacing: 3}}>RETURNING PERFORMERS</div>
      {names.map((name, index) => (
        <div key={name} style={{
          position: "absolute", left: 326, top: 110 + index * 67, width: 410, padding: "14px 18px",
          background: "rgba(20,40,63,.86)", borderLeft: `3px solid ${index === 0 ? C.yellow : C.cyan}`,
          color: C.white, font: "800 17px Arial", letterSpacing: 1.2,
          opacity: interpolate(frame, [index * 7, index * 7 + 18], [0.45, 1], {extrapolateRight: "clamp"}),
        }}>{name}</div>
      ))}
    </div>
  );
}

function FranchiseUniverse({frame}) {
  const nodes = [
    {x: 54, y: 196, label: "LIVE-ACTION\nSTORIES", color: C.coral},
    {x: 302, y: 68, label: "ANIMATED\nSPIN-OFFS", color: C.violet},
    {x: 324, y: 334, label: "SPECIAL\nPRESENTATIONS", color: C.yellow},
    {x: 566, y: 196, label: "STAR TREK\nLOWER DECKS", color: C.cyan},
  ];
  return (
    <div style={{width: 790, height: 500, position: "relative"}}>
      <svg viewBox="0 0 790 500" style={{position: "absolute", inset: 0, width: "100%", height: "100%"}}>
        <path d="M140 230 C240 130 260 125 345 125" fill="none" stroke={C.violet} strokeOpacity=".7" strokeWidth="2" strokeDasharray="8 8" />
        <path d="M140 250 C235 330 265 360 345 365" fill="none" stroke={C.yellow} strokeOpacity=".7" strokeWidth="2" strokeDasharray="8 8" />
        <path d="M402 130 C500 130 520 230 628 242" fill="none" stroke={C.cyan} strokeOpacity=".8" strokeWidth="2" strokeDasharray="8 8" />
        <path d="M400 365 C500 360 540 310 628 258" fill="none" stroke={C.cyan} strokeOpacity=".45" strokeWidth="2" />
        <circle cx="142" cy="240" r="90" fill="none" stroke={C.coral} strokeOpacity=".2" strokeWidth="1" />
        <circle cx="663" cy="250" r={88 + Math.sin(frame / 17) * 5} fill="none" stroke={C.cyan} strokeOpacity=".28" strokeWidth="1" />
      </svg>
      {nodes.map((node) => (
        <div key={node.label} style={{
          position: "absolute", left: node.x, top: node.y, width: 160, height: 70,
          display: "grid", placeItems: "center", textAlign: "center",
          background: "rgba(10,25,42,.96)", border: `1px solid ${node.color}`, borderRadius: 6,
          color: node.color, font: "900 13px/1.4 Arial", letterSpacing: 1.4, whiteSpace: "pre-line",
          boxShadow: `0 0 22px ${node.color}22`,
        }}>{node.label}</div>
      ))}
      <div style={{position: "absolute", bottom: 12, left: 0, right: 0, textAlign: "center", color: C.white, font: "700 14px Arial", letterSpacing: 3}}>EXPAND THE UNIVERSE, NOT JUST THE FORMAT</div>
    </div>
  );
}

function BusinessCase({frame}) {
  const values = [0.92, 0.64, 0.38, 0.21];
  return (
    <div style={{width: 800, height: 500, position: "relative"}}>
      <div style={{position: "absolute", left: 22, top: 36, color: C.muted, font: "800 13px Arial", letterSpacing: 4}}>MARKETING HEAD START</div>
      <div style={{position: "absolute", left: 20, top: 96, width: 340, height: 310, background: "linear-gradient(145deg,#243951,#122239)", border: `1px solid ${C.yellow}88`, borderRadius: 10, padding: 26, boxSizing: "border-box"}}>
        <div style={{color: C.yellow, font: "900 35px Arial", letterSpacing: 2}}>KNOWN</div>
        <div style={{color: C.muted, font: "700 12px Arial", letterSpacing: 2, marginTop: 8}}>EXISTING PROPERTY</div>
        <div style={{display: "flex", gap: 8, marginTop: 28}}>
          {["CHARACTERS", "STORIES", "AUDIENCE"].map((item) => <div key={item} style={{flex: 1, height: 82, border: "1px solid #fff3", borderRadius: 5, display: "grid", placeItems: "center", color: C.white, font: "800 9px Arial", letterSpacing: 1, textAlign: "center"}}>{item}</div>)}
        </div>
        <div style={{color: C.white, font: "700 13px Arial", marginTop: 24, lineHeight: 1.5}}>A familiar name can lower the barrier to discovery.</div>
      </div>
      <div style={{position: "absolute", left: 406, top: 96, width: 340, height: 310, background: "rgba(20,40,63,.65)", border: `1px solid ${C.coral}66`, borderRadius: 10, padding: 26, boxSizing: "border-box"}}>
        <div style={{color: C.coral, font: "900 35px Arial", letterSpacing: 2}}>NEW</div>
        <div style={{color: C.muted, font: "700 12px Arial", letterSpacing: 2, marginTop: 8}}>ORIGINAL PROPERTY</div>
        {values.map((value, index) => (
          <div key={index} style={{height: 20, marginTop: index === 0 ? 25 : 11, background: "rgba(246,241,231,.08)", borderRadius: 3, overflow: "hidden"}}>
            <div style={{width: `${value * 100}%`, height: "100%", background: C.coral, opacity: 0.8 - index * 0.12, transform: `scaleX(${interpolate(frame, [0, 25], [0, 1], {extrapolateRight: "clamp"})})`, transformOrigin: "left"}} />
          </div>
        ))}
        <div style={{color: C.white, font: "700 13px Arial", marginTop: 21, lineHeight: 1.5}}>Less recognition. More room to surprise.</div>
      </div>
      <div style={{position: "absolute", top: 430, width: "100%", textAlign: "center", color: C.yellow, font: "800 14px Arial", letterSpacing: 2}}>MARKETABILITY IS A STARTING POINT, NOT THE CREATIVE IDEA</div>
    </div>
  );
}

function QualityCheck({frame}) {
  const cards = [
    {top: "RECOGNIZABLE IP", bottom: "GETS ATTENTION", color: C.yellow, icon: "01"},
    {top: "COMPELLING WRITING", bottom: "EARNS THE AUDIENCE", color: C.cyan, icon: "02"},
  ];
  return (
    <div style={{width: 800, height: 490, position: "relative", display: "flex", gap: 24, alignItems: "center"}}>
      {cards.map((card, index) => {
        const y = Math.sin(frame / 18 + index * 1.5) * 7;
        return (
          <div key={card.icon} style={{
            flex: 1, height: 320, padding: 27, boxSizing: "border-box",
            transform: `translateY(${y}px)`,
            background: "linear-gradient(145deg,#1a2c43,#0c1928)",
            border: `1px solid ${card.color}99`, borderRadius: 8,
            boxShadow: `0 20px 35px rgba(0,0,0,.25), inset 0 0 28px ${card.color}11`,
          }}>
            <div style={{color: card.color, font: "900 40px Arial"}}>{card.icon}</div>
            <div style={{marginTop: 64, color: C.white, font: "900 19px Arial", letterSpacing: 1.5}}>{card.top}</div>
            <div style={{marginTop: 14, color: card.color, font: "800 13px Arial", letterSpacing: 2}}>{card.bottom}</div>
            <div style={{marginTop: 23, height: 3, width: 94, background: card.color}} />
          </div>
        );
      })}
      <div style={{position: "absolute", bottom: -1, left: 0, right: 0, textAlign: "center", color: C.muted, font: "700 13px Arial", letterSpacing: 3}}>NOSTALGIA OPENS THE DOOR. THE STORY HAS TO WALK THROUGH.</div>
    </div>
  );
}

function MediumEquality({frame}) {
  const drift = Math.sin(frame / 20) * 10;
  return (
    <div style={{width: 800, height: 500, position: "relative"}}>
      <div style={{position: "absolute", top: 48, left: 64, width: 276, height: 280, border: `2px solid ${C.coral}`, borderRadius: 8, background: "linear-gradient(145deg,#3b2932,#192136)", transform: `translateY(${-drift}px)`}}>
        <div style={{position: "absolute", left: 28, top: 28, color: C.coral, font: "900 14px Arial", letterSpacing: 3}}>LIVE-ACTION</div>
        <div style={{position: "absolute", left: 38, right: 38, top: 94, height: 128, border: "1px solid #fff5"}}>
          <div style={{position: "absolute", left: 12, right: 12, top: "50%", borderTop: "1px solid #fff5"}} />
          <div style={{position: "absolute", left: "50%", top: 12, bottom: 12, borderLeft: "1px solid #fff5"}} />
          <div style={{position: "absolute", left: "37%", top: "30%", width: 68, height: 52, border: `2px solid ${C.coral}`, borderRadius: 5}} />
        </div>
        <div style={{position: "absolute", bottom: 24, left: 28, color: C.white, font: "800 12px Arial", letterSpacing: 2}}>LIGHT · LENS · PERFORMANCE</div>
      </div>
      <div style={{position: "absolute", top: 48, right: 64, width: 276, height: 280, border: `2px solid ${C.cyan}`, borderRadius: 8, background: "linear-gradient(145deg,#182e43,#272243)", transform: `translateY(${drift}px)`}}>
        <div style={{position: "absolute", left: 28, top: 28, color: C.cyan, font: "900 14px Arial", letterSpacing: 3}}>ANIMATION</div>
        <div style={{position: "absolute", left: 42, right: 42, top: 92, bottom: 60, border: "1px solid #fff5"}}>
          <div style={{position: "absolute", left: 50, top: 20, width: 104, height: 104, borderRadius: "50%", background: "linear-gradient(135deg,#62d5dc66,#b69aff88)", border: `1px solid ${C.cyan}`}} />
          <div style={{position: "absolute", left: 25, bottom: 15, right: 25, borderTop: "1px dashed #fff8"}} />
        </div>
        <div style={{position: "absolute", bottom: 24, left: 28, color: C.white, font: "800 12px Arial", letterSpacing: 2}}>DESIGN · MOTION · VOICE</div>
      </div>
      <div style={{position: "absolute", left: "50%", top: 176, transform: "translateX(-50%)", width: 70, height: 70, borderRadius: "50%", background: C.ink, border: `2px solid ${C.yellow}`, display: "grid", placeItems: "center", color: C.yellow, font: "900 24px Arial"}}>&amp;</div>
      <div style={{position: "absolute", bottom: 43, width: "100%", textAlign: "center", color: C.white, font: "800 15px Arial", letterSpacing: 3}}>DIFFERENT TOOLS. EQUAL CREATIVE POTENTIAL.</div>
    </div>
  );
}

function TedReturn({frame}) {
  const steps = ["THE FRANCHISE", "A NEW FORMAT", "A NEW STORY"];
  return (
    <div style={{width: 800, height: 500, position: "relative"}}>
      <div style={{position: "absolute", left: 40, top: 28, color: C.muted, font: "800 13px Arial", letterSpacing: 4}}>TWELVE YEARS AFTER TED 2</div>
      <div style={{position: "absolute", left: 45, top: 104, color: C.white, font: "900 84px Arial", letterSpacing: 4, lineHeight: 1}}>TED</div>
      <div style={{position: "absolute", left: 48, top: 196, color: C.yellow, font: "800 14px Arial", letterSpacing: 4}}>THE ANIMATED SERIES</div>
      <div style={{position: "absolute", left: 50, top: 252, color: C.muted, font: "700 17px Arial", lineHeight: 1.6}}>ADULTHOOD<br />FAMILY<br />FRIENDSHIP</div>
      <div style={{position: "absolute", left: 330, top: 94, width: 410, height: 280}}>
        {steps.map((step, index) => (
          <div key={step} style={{position: "absolute", left: index * 92, top: index * 62, width: 252, height: 70, display: "flex", alignItems: "center", padding: "0 18px", background: "rgba(20,40,63,.9)", border: `1px solid ${[C.coral,C.violet,C.cyan][index]}`, borderRadius: 5, transform: `translateX(${Math.sin(frame / 18 + index) * 4}px)`, color: C.white, font: "800 12px Arial", letterSpacing: 2}}>
            <span style={{color: [C.coral,C.violet,C.cyan][index], marginRight: 16, fontSize: 20}}>0{index + 1}</span>{step}
          </div>
        ))}
      </div>
      <div style={{position: "absolute", bottom: 22, left: 0, right: 0, textAlign: "center", color: C.yellow, font: "800 13px Arial", letterSpacing: 2}}>THE QUESTION ISN'T JUST "WHY ANIMATION?" — IT'S "WHY THIS STORY?"</div>
    </div>
  );
}

function ChapterArtwork({chapter, frame}) {
  switch (chapter.visual) {
    case "medium-switch": return <LiveAnimationBridge frame={frame} />;
    case "ted-timeline": return <TedTimeline frame={frame} />;
    case "production-economics": return <ProductionEconomics frame={frame} />;
    case "visual-flexibility": return <VisualFlexibility frame={frame} />;
    case "voice-cast": return <VoiceCast frame={frame} />;
    case "franchise-universe": return <FranchiseUniverse frame={frame} />;
    case "business-case": return <BusinessCase frame={frame} />;
    case "quality-check": return <QualityCheck frame={frame} />;
    case "medium-equality": return <MediumEquality frame={frame} />;
    case "ted-return": return <TedReturn frame={frame} />;
    default: return null;
  }
}

function Caption({frame}) {
  const caption = CAPTIONS.find((item) => frame >= item.start && frame < item.end);
  if (!caption) return null;
  return (
    <div style={{
      position: "absolute", bottom: 95, left: 270, right: 270,
      minHeight: 70, padding: "16px 25px", boxSizing: "border-box",
      display: "grid", placeItems: "center",
      color: C.white, background: "rgba(3,10,18,.84)", border: "1px solid rgba(255,255,255,.14)",
      borderRadius: 6, textAlign: "center", font: "700 24px/1.35 Arial, sans-serif",
      textShadow: "0 2px 3px rgba(0,0,0,.7)",
    }}>{caption.text}</div>
  );
}

function ChapterLayer({chapter, frame, index}) {
  const enter = interpolate(frame - chapter.start, [0, 24], [0, 1], {extrapolateRight: "clamp"});
  const exit = interpolate(chapter.end - frame, [0, 20], [0, 1], {extrapolateLeft: "clamp"});
  const opacity = Math.min(enter, exit);
  const localFrame = frame - chapter.start;
  const titleScale = spring({frame: localFrame, fps: FPS, config: {damping: 20, stiffness: 90}});
  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: "absolute", left: 142, top: 125, width: 810}}>
        <div style={{color: C.yellow, font: "800 14px Arial", letterSpacing: 4, marginBottom: 18}}>{chapter.eyebrow}</div>
        <div style={{
          color: C.white, font: "900 52px/1.06 Arial, sans-serif", letterSpacing: -1,
          maxWidth: 790, textShadow: "0 5px 24px rgba(0,0,0,.32)",
          transform: `translateY(${(1 - titleScale) * 18}px)`,
        }}>{chapter.title}</div>
        <div style={{marginTop: 20, width: 94, height: 5, background: [C.coral,C.cyan,C.yellow,C.violet][index % 4]}} />
      </div>
      <div style={{position: "absolute", top: 326, right: 94, width: 850, height: 510, display: "grid", placeItems: "center"}}>
        <ChapterArtwork chapter={chapter} frame={localFrame} />
      </div>
      <div style={{position: "absolute", left: 148, bottom: 198, color: C.muted, font: "700 13px Arial", letterSpacing: 3}}>
        CHAPTER {String(index + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
}

function Opening({frame}) {
  const local = frame;
  const reveal = spring({frame: local - 8, fps: FPS, config: {damping: 18, stiffness: 85}});
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center"}}>
      <div style={{transform: `translateY(${(1 - reveal) * 28}px) scale(${0.96 + reveal * 0.04})`}}>
        <BrandBug large />
        <div style={{marginTop: 52, color: C.white, font: "900 54px/1.12 Arial", letterSpacing: 1}}>
          HOLLYWOOD'S ANIMATION<br /><span style={{color: C.yellow}}>EXPERIMENT</span>
        </div>
        <div style={{marginTop: 20, color: C.cyan, font: "800 18px Arial", letterSpacing: 4}}>
          WHY ARE LIVE-ACTION FRANCHISES BECOMING CARTOONS?
        </div>
      </div>
      <div style={{position: "absolute", bottom: 76, color: C.muted, font: "800 12px Arial", letterSpacing: 4}}>TRACE THE RATER · MEDIA &amp; LIFESTYLE JOURNALISM</div>
    </AbsoluteFill>
  );
}

function Closing() {
  return (
    <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center", background: "rgba(5,14,24,.94)"}}>
      <div style={{color: C.yellow, font: "900 38px Arial", letterSpacing: 3, marginBottom: 28}}>YOUR TURN</div>
      <div style={{color: C.white, font: "800 24px/1.45 Arial", maxWidth: 1060}}>
        MORE LIVE-ACTION FRANCHISES IN ANIMATION —<br />OR MORE ORIGINAL ANIMATED STORIES?
      </div>
      <div style={{marginTop: 42}}><BrandBug /></div>
    </AbsoluteFill>
  );
}

export const HollywoodAnimation = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [INTRO_FRAMES, NARRATION_END_FRAME], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const chapterIndex = TIMED_CHAPTERS.findIndex((chapter) => frame >= chapter.start && frame < chapter.end);
  const currentChapter = Math.max(0, chapterIndex);
  const outro = frame >= NARRATION_END_FRAME;
  const intro = frame < INTRO_FRAMES;
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: C.white, fontFamily: "Arial, sans-serif"}}>
      <GrainGrid frame={frame} />
      {intro ? <Opening frame={frame} /> : outro ? <Closing /> : (
        <>
          {TIMED_CHAPTERS.map((chapter, index) => (
            <ChapterLayer key={chapter.title} chapter={chapter} frame={frame} index={index} />
          ))}
          <div style={{position: "absolute", top: 32, right: 42}}><BrandBug /></div>
          <div style={{position: "absolute", left: 148, right: 148, bottom: 55, height: 3, background: "rgba(246,241,231,.22)"}}>
            <div style={{height: "100%", width: `${progress * 100}%`, background: C.yellow}} />
          </div>
          <div style={{position: "absolute", left: 148, bottom: 27, color: C.muted, font: "700 11px Arial", letterSpacing: 2}}>
            {storyboard.title.toUpperCase()}
          </div>
          <div style={{position: "absolute", right: 148, bottom: 26, color: C.yellow, font: "800 12px Arial", letterSpacing: 2}}>
            {String(currentChapter + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
          </div>
          <Caption frame={frame} />
        </>
      )}
      <Sequence from={0} durationInFrames={DURATION_IN_FRAMES}>
        <Audio src={staticFile("score.wav")} volume={0.9} />
      </Sequence>
      <Sequence from={INTRO_FRAMES} durationInFrames={NARRATION_FRAMES}>
        <Audio src={staticFile("narration.wav")} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const HollywoodAnimationThumbnail = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{width, height, background: "radial-gradient(ellipse at 68% 45%,#1b3853,#081321 66%)", overflow: "hidden"}}>
      <div style={{position: "absolute", inset: 0, opacity: 0.18, backgroundImage: "linear-gradient(#b9d3eb22 1px,transparent 1px),linear-gradient(90deg,#b9d3eb22 1px,transparent 1px)", backgroundSize: "52px 52px"}} />
      <div style={{position: "absolute", left: 62, top: 68, color: C.yellow, font: "900 18px Arial", letterSpacing: 4}}>TRACE THE RATER</div>
      <div style={{position: "absolute", left: 62, top: 154, color: C.white, font: "900 60px/1.08 Arial", letterSpacing: -1}}>
        HOLLYWOOD'S<br /><span style={{color: C.yellow}}>ANIMATION</span><br />EXPERIMENT
      </div>
      <div style={{position: "absolute", left: 64, bottom: 94, color: C.cyan, font: "800 16px Arial", letterSpacing: 3}}>LIVE-ACTION FRANCHISES, REIMAGINED</div>
      <div style={{position: "absolute", right: 90, top: 140, transform: `scale(${0.99 + Math.sin(frame / 8) * 0.01})`}}>
        <LiveAnimationBridge frame={frame} compact />
      </div>
      <div style={{position: "absolute", right: 62, bottom: 52, color: C.white, font: "900 18px Arial", letterSpacing: 3}}>TED · STAR TREK · WHAT'S NEXT?</div>
      <div style={{position: "absolute", right: 58, top: 48, background: C.ink, border: `2px solid ${C.yellow}`, padding: "8px 15px", color: C.yellow, font: "900 13px Arial", letterSpacing: 2}}>ANIMATION × FRANCHISES</div>
    </AbsoluteFill>
  );
};
