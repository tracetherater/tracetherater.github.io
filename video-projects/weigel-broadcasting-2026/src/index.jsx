import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import assetManifest from "../asset-manifest.json";

export const FPS = 30;
export const AUDIO_SECONDS = 457.270567;
export const END_SLATE_SECONDS = 8;
export const DURATION_IN_FRAMES = Math.ceil((AUDIO_SECONDS + END_SLATE_SECONDS) * FPS);

const COLORS = {
  ink: "#111116",
  paper: "#F4F0E3",
  blue: "#1423FF",
  yellow: "#FFE800",
  red: "#DB342F",
};

const SCENES = [
  {
    id: "opening",
    kicker: "TRACE THE RATER • MEDIA & LIFESTYLE JOURNALISM",
    title: "THE COMPANY KEEPING CLASSIC TV ALIVE",
    deck: "How a Chicago broadcaster built a national home for familiar entertainment.",
    image: "tv-set-1956.jpg",
    imageCredit: "Bush TV62, 1956 • electromechanic812291 • CC BY 2.0",
    graphic: "opening",
    narration: `DING DING DING! It's Trace The Rater time!

Have you ever wondered how a broadcasting company can turn classic television into a successful national entertainment business?

From beloved sitcoms and westerns to iconic cartoons, Weigel Broadcasting Company has built an impressive collection of television networks that celebrate entertainment from generations past.

But how did Weigel become so successful? What makes its programming different? And why are viewers in markets like Wichita, Kansas, still asking for greater access to networks like MeTV Toons?

Today, we're taking a closer look at Weigel Broadcasting Company, its history, its programming, and the future of television distribution!`,
  },
  {
    id: "history",
    kicker: "01 • THE CHICAGO ROOTS",
    title: "A LOCAL STATION. A NATIONAL IDEA.",
    deck: "Weigel Broadcasting began in Chicago in 1964, with WCIU-TV at the center of its early story.",
    image: "chicago-1964.jpg",
    imageCredit: "Chicago, 1964 • Vincent Desjardins • CC BY 2.0",
    graphic: "history",
    narration: `Let's start with the company's history.

Weigel Broadcasting Company was founded in 1964 in Chicago, Illinois.

Its roots are in local television broadcasting, including WCIU-TV, which helped establish the company's presence in the Chicago television market.

Over the decades, Weigel expanded beyond operating local television stations and began developing specialized programming brands that could reach audiences across the United States.

One of its biggest success stories was MeTV.

MeTV originally began as a programming block in 2003 before becoming a full station brand in Chicago in 2005. In 2010, it expanded into a national television network.

And that was just the beginning!

Over the following years, Weigel continued expanding its network portfolio with brands such as Movies!, Heroes & Icons, Decades, Start TV, MeTV+, Story Television, Catchy Comedy, and eventually MeTV Toons.

This expansion demonstrated that there was still a substantial audience for programming that celebrates television history, classic entertainment, and familiar characters.`,
  },
  {
    id: "success",
    kicker: "02 • THE BUSINESS MODEL",
    title: "FIND THE AUDIENCE OTHERS OVERLOOK",
    deck: "Classic genres, digital subchannels, and partnerships helped turn niche ideas into destinations.",
    image: "chicago-skyline-2026.jpg",
    imageCredit: "Chicago skyline, 2026 • Norbert Nagel • CC BY-SA 4.0",
    graphic: "success",
    narration: `So, what makes Weigel Broadcasting successful?

I believe there are several important factors.

First, the company recognized an underserved audience.

While many entertainment companies increasingly focused on new productions and streaming-exclusive content, Weigel recognized that viewers still wanted classic sitcoms, westerns, dramas, cartoons, and other familiar entertainment.

Second, Weigel took advantage of digital broadcasting.

The transition from analog to digital television created opportunities for broadcasters to transmit multiple programming channels using additional digital subchannels.

Instead of limiting themselves to one primary television channel, broadcasters could offer more specialized programming to their audiences.

Third, partnerships played an important role.

Weigel has collaborated with other major media companies and television groups to expand its programming and distribution opportunities.

These relationships have helped bring different entertainment libraries and television brands to viewers nationwide.

Finally, Weigel understands that television is about more than simply putting content on a screen.

It's about creating programming experiences that viewers recognize, appreciate, and return to.`,
  },
  {
    id: "portfolio",
    kicker: "03 • THE NETWORK PORTFOLIO",
    title: "A CHANNEL FOR EVERY KIND OF NOSTALGIA",
    deck: "Specialized brands make room for sitcoms, films, westerns, drama, history, and more.",
    image: "tv-control-room-1958.jpg",
    imageCredit: "Yle television control room, 1958 • Public domain",
    graphic: "portfolio",
    narration: `Now, let's take a look at some of the television networks associated with Weigel Broadcasting.

First, there's MeTV, one of the company's most recognizable brands.

MeTV celebrates classic television with sitcoms, westerns, dramas, science fiction, and other memorable programs.

Then there's Heroes & Icons, which focuses on action, adventure, crime, and other genre programming.

Catchy Comedy celebrates classic sitcoms and comedy programming.

Movies! brings feature films to television audiences.

Start TV focuses on dramatic programming.

Story Television offers documentary and historical programming.

Dabl features lifestyle and reality-oriented programming.

And MeTV+ provides another destination for classic television enthusiasts.

Weigel has also expanded into specialized programming through WEST, which focuses on western entertainment.

But there's one network that deserves special attention from animation fans.

And that is MeTV Toons!`,
  },
  {
    id: "toons",
    kicker: "04 • CLASSIC ANIMATION",
    title: "A DEDICATED HOME FOR CARTOONS",
    deck: "MeTV Toons launched June 25, 2024, through a collaboration involving Weigel and Warner Bros. Discovery.",
    image: "tv-set-early-1950s.jpg",
    imageCredit: "Early 1950s television • John Atherton • CC BY-SA 2.0",
    graphic: "toons",
    narration: `Launched on June 25, 2024, MeTV Toons is a dedicated classic animation television network developed through a collaboration involving Weigel Broadcasting and Warner Bros. Discovery.

The network celebrates generations of animation, including classic theatrical cartoons and beloved television animation.

For people who grew up watching cartoons from Warner Bros., Hanna-Barbera, and other animation studios, MeTV Toons provides a dedicated destination for this kind of entertainment.

What's particularly interesting is that MeTV Toons represents something that many modern television lineups don't emphasize as much: a dedicated home for classic animation.

Instead of having to search across multiple streaming services, viewers can tune into a channel specifically designed around cartoons.

And that's something worth celebrating!`,
  },
  {
    id: "wichita",
    kicker: "05 • WICHITA-HUTCHINSON",
    title: "A NATIONAL NETWORK. A LOCAL QUESTION.",
    deck: "The official market directory lists several providers, but not YouTube TV or a local over-the-air affiliate.",
    image: "wichita-skyline.jpg",
    imageCredit: "Wichita skyline • Quintin Soloviev • CC BY 4.0",
    graphic: "wichita",
    narration: `However, having a great television network is only part of the equation.

Viewers also need convenient ways to access it.

Let's talk about Wichita, Kansas.

Here in the Wichita-Hutchinson television market, MeTV Toons has several listed distribution options, including Mediacom, DISH, DIRECTV, Frndly TV, Philo, Fubo, and DIRECTV Stream.

However, there are still opportunities to expand its availability.

For example, YouTube TV is not currently listed as a Wichita-Hutchinson distribution option on MeTV Toons' official provider directory.

Additionally, the directory does not list a local Wichita-Hutchinson over-the-air affiliate for the network.

This is particularly interesting because the original MeTV network already has a presence in Wichita through local broadcasting.

So why shouldn't viewers have more opportunities to access MeTV Toons as well?

There is also an encouraging development worth mentioning.

In November 2026, MeTV Toons announced its arrival on YouTube TV in the Seattle area.

That demonstrates that expanded streaming distribution is possible.

However, availability can vary depending on the television market.

And that's why I believe Wichita deserves consideration for future expansion!`,
  },
  {
    id: "viewers",
    kicker: "06 • WHAT VIEWERS CAN DO",
    title: "MAKE YOUR VIEWER VOICE HEARD",
    deck: "Requests, respectful outreach, and word of mouth can help providers understand what viewers want.",
    image: "tv-antenna.jpg",
    imageCredit: "UHF TV antenna • Tennen-Gas • CC BY-SA 3.0",
    graphic: "viewers",
    narration: `So, what can viewers do?

First, make your preferences known!

If you subscribe to YouTube TV, consider contacting its support team and requesting MeTV Toons.

Second, encourage local broadcasters and television providers to explore opportunities to carry the network.

Third, share information about the network with other animation enthusiasts.

And finally, support the companies and programming that continue to make classic entertainment available.

Remember, audience feedback can help demonstrate that there is demand for programming that might otherwise be overlooked.

This isn't about criticizing television providers or demanding that every network appear on every platform overnight.

It's about encouraging more choices and greater accessibility for viewers.`,
  },
  {
    id: "conclusion",
    kicker: "07 • THE TAKEAWAY",
    title: "WICHITA HAS AN AUDIENCE TOO",
    deck: "Classic entertainment still matters. The next step is making it easier for fans to find.",
    image: "wichita-aerial.jpg",
    imageCredit: "Wichita skyline aerial view • Quintin Soloviev • CC BY 4.0",
    graphic: "conclusion",
    narration: `Weigel Broadcasting Company has demonstrated that classic entertainment still has a place in modern television.

From its beginnings in Chicago to its growing collection of specialized television networks, the company has built a business around programming that connects generations of viewers.

And MeTV Toons is an excellent example of how classic animation can continue finding new audiences.

But the story doesn't end here.

Whether you're watching through an antenna, cable, satellite, or a streaming service, viewers deserve more opportunities to enjoy the entertainment they love.

Wichita, Kansas, has an audience too!

Let's continue encouraging television providers and broadcasters to expand access to MeTV Toons and other specialized programming.

Now, I have a few questions for you!

Have you requested MeTV Toons on YouTube TV?

Would you like to see MeTV Toons available through a local over-the-air television station in Wichita?

And what other television networks would you like to see become more widely available?

Let me know in the comments!

Thank you for watching Trace The Rater, where media, entertainment, and lifestyle journalism come together.

And as always...

DING DING DING! It's Trace The Rater time!

See you next time!`,
  },
];

const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length;

function splitCaptionText(text) {
  const sentences = text.replace(/\n+/g, " ").match(/[^.!?]+[.!?]*/g) || [text];
  const chunks = [];
  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/).filter(Boolean);
    for (let index = 0; index < words.length; index += 12) {
      chunks.push(words.slice(index, index + 12).join(" "));
    }
  }
  return chunks.filter(Boolean);
}

const totalNarrationWords = SCENES.reduce((total, scene) => total + countWords(scene.narration), 0);
let wordOffset = 0;
const TIMELINE = SCENES.map((scene) => {
  const sceneWordCount = countWords(scene.narration);
  const start = (wordOffset / totalNarrationWords) * AUDIO_SECONDS;
  wordOffset += sceneWordCount;
  const end = (wordOffset / totalNarrationWords) * AUDIO_SECONDS;
  const captions = splitCaptionText(scene.narration);
  const captionWords = captions.map(countWords);
  const totalCaptionWords = captionWords.reduce((total, count) => total + count, 0);
  let captionOffset = 0;
  const cues = captions.map((text, index) => {
    const cueStart = start + (captionOffset / totalCaptionWords) * (end - start);
    captionOffset += captionWords[index];
    const cueEnd = start + (captionOffset / totalCaptionWords) * (end - start);
    return {start: cueStart, end: cueEnd, text};
  });
  return {...scene, start, end, cues};
});

function PaperBackdrop() {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        backgroundImage:
          "radial-gradient(ellipse at 18% 18%, rgba(255,255,255,.82), transparent 44%), repeating-linear-gradient(0deg, rgba(28,22,12,.035) 0px, rgba(28,22,12,.035) 1px, transparent 1px, transparent 5px)",
      }}
    >
      <div style={{position: "absolute", inset: 18, border: "2px solid rgba(17,17,22,.24)"}} />
      <div style={{position: "absolute", top: 92, left: 28, right: 28, height: 2, background: COLORS.ink, opacity: 0.45}} />
      <div style={{position: "absolute", top: 98, left: 28, right: 28, height: 1, background: COLORS.ink, opacity: 0.3}} />
    </AbsoluteFill>
  );
}

function BrandHeader() {
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 30,
        top: 0,
        left: 0,
        right: 0,
        height: 82,
        display: "flex",
        alignItems: "center",
        padding: "0 30px",
        boxSizing: "border-box",
        background: COLORS.ink,
        borderBottom: `7px solid ${COLORS.yellow}`,
      }}
    >
      <Img
        src={staticFile("trace-the-rater-logo.png")}
        style={{width: 174, height: 68, objectFit: "contain", padding: "4px 8px", boxSizing: "border-box", background: "white"}}
      />
      <div style={{marginLeft: 22, color: "white", fontFamily: "Arial, sans-serif", fontSize: 16, fontWeight: 900, letterSpacing: 1.5}}>
        TRACE THE RATER
        <div style={{color: "#D6D3C9", fontSize: 11, letterSpacing: 2, marginTop: 4}}>MEDIA &amp; LIFESTYLE JOURNALISM</div>
      </div>
      <div style={{marginLeft: "auto", color: COLORS.yellow, fontFamily: "Georgia, serif", fontSize: 15, letterSpacing: 2}}>
        WEIGEL BROADCASTING • LANDSCAPE REPORT
      </div>
    </div>
  );
}

function PhotoLayer({scene, frame}) {
  const startFrame = scene.start * FPS;
  const endFrame = scene.end * FPS;
  const zoom = interpolate(frame, [startFrame, endFrame], [1.01, 1.09], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const drift = interpolate(frame, [startFrame, endFrame], [0, -22], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <>
      <div style={{position: "absolute", top: 82, right: 0, bottom: 40, width: 780, overflow: "hidden", borderLeft: `5px solid ${COLORS.ink}`}}>
        <Img
          src={staticFile(`images/${scene.image}`)}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom}) translateY(${drift}px)`,
            filter: "saturate(.88) contrast(1.05)",
          }}
        />
        <div style={{position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(244,240,227,.84) 0%, rgba(244,240,227,.28) 25%, rgba(17,17,22,.06) 76%, rgba(17,17,22,.28) 100%)"}} />
        <div style={{position: "absolute", right: 22, top: 18, padding: "7px 11px", background: COLORS.ink, color: COLORS.yellow, font: "900 11px Arial, sans-serif", letterSpacing: 1.4}}>
          CONTEXTUAL ARCHIVE
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          zIndex: 4,
          top: 128,
          right: 28,
          maxWidth: 690,
          padding: "7px 10px",
          color: "white",
          background: "rgba(17,17,22,.82)",
          font: "700 11px Arial, sans-serif",
          letterSpacing: 0.2,
        }}
      >
        {scene.imageCredit}
      </div>
    </>
  );
}

function SceneCopy({scene, frame}) {
  const {fps} = useVideoConfig();
  const localFrame = Math.max(0, frame - scene.start * fps);
  const enter = spring({frame: localFrame, fps, config: {damping: 17, stiffness: 125}});
  const offset = interpolate(enter, [0, 1], [-42, 0]);
  const titleSize = scene.id === "opening" ? 48 : 44;
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 7,
        left: 44,
        top: 151,
        width: 445,
        transform: `translateX(${offset}px)`,
        opacity: enter,
      }}
    >
      <div style={{display: "inline-flex", padding: "9px 13px", background: COLORS.ink, color: COLORS.yellow, font: "900 14px Arial, sans-serif", letterSpacing: 1.3, boxShadow: `5px 5px 0 ${COLORS.blue}`}}>
        {scene.kicker}
      </div>
      <h1
        style={{
          margin: "27px 0 15px",
          color: COLORS.ink,
          fontFamily: "Impact, 'Arial Narrow', sans-serif",
          fontSize: titleSize,
          lineHeight: 0.98,
          letterSpacing: 0.2,
          textTransform: "uppercase",
          textShadow: "2px 3px 0 rgba(255,255,255,.5)",
        }}
      >
        {scene.title}
      </h1>
      <div style={{width: 462, height: 9, background: COLORS.blue, margin: "19px 0 17px"}} />
      <p style={{maxWidth: 430, margin: 0, color: "#292830", font: "700 21px/1.25 Georgia, serif"}}>
        {scene.deck}
      </p>
    </div>
  );
}

function GraphicCard({title, children, frame, start}) {
  const {fps} = useVideoConfig();
  const enter = spring({frame: Math.max(0, frame - start * fps - 7), fps, config: {damping: 15, stiffness: 150}});
  const translate = interpolate(enter, [0, 1], [34, 0]);
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 8,
        right: 42,
        top: 151,
        width: 574,
        minHeight: 330,
        padding: "20px 22px 22px",
        boxSizing: "border-box",
        border: `4px solid ${COLORS.ink}`,
        background: "rgba(250,248,238,.96)",
        boxShadow: "10px 12px 0 rgba(17,17,22,.3)",
        transform: `translateY(${translate}px)`,
        opacity: enter,
      }}
    >
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `2px solid ${COLORS.ink}`, paddingBottom: 10, marginBottom: 15}}>
        <div style={{font: "900 12px Arial, sans-serif", color: COLORS.blue, letterSpacing: 1.7}}>THE TRACE THE RATER DESK</div>
        <div style={{font: "900 11px Arial, sans-serif", color: COLORS.ink}}>FIELD NOTES</div>
      </div>
      <div style={{font: "900 28px/1.05 Impact, 'Arial Narrow', sans-serif", color: COLORS.ink, marginBottom: 17}}>{title}</div>
      {children}
    </div>
  );
}

function TimelineGraphic({frame, start}) {
  const events = [
    ["1964", "WCIU-TV roots in Chicago"],
    ["2003", "MeTV begins as a programming block"],
    ["2005", "Chicago station brand"],
    ["2010", "National network expansion"],
  ];
  return (
    <GraphicCard title="FROM LOCAL SIGNAL TO NATIONAL BRAND" frame={frame} start={start}>
      <div style={{position: "relative", display: "grid", gap: 12, paddingLeft: 22}}>
        <div style={{position: "absolute", left: 7, top: 15, bottom: 15, width: 3, background: COLORS.blue}} />
        {events.map(([year, text], index) => (
          <div key={year} style={{position: "relative", display: "flex", alignItems: "center", gap: 17, padding: "8px 11px", background: index === 3 ? COLORS.yellow : "white", border: `2px solid ${COLORS.ink}`, boxShadow: "3px 3px 0 rgba(17,17,22,.12)"}}>
            <div style={{position: "absolute", left: -22, width: 13, height: 13, borderRadius: "50%", background: COLORS.red, border: `2px solid ${COLORS.ink}`}} />
            <div style={{minWidth: 72, color: COLORS.blue, font: "900 24px Impact, sans-serif"}}>{year}</div>
            <div style={{color: COLORS.ink, font: "800 16px/1.15 Arial, sans-serif"}}>{text}</div>
          </div>
        ))}
      </div>
    </GraphicCard>
  );
}

function SignalGraphic({frame, start}) {
  const pulse = 0.92 + Math.sin(frame / 10) * 0.06;
  return (
    <GraphicCard title="ONE SIGNAL CAN CARRY MORE" frame={frame} start={start}>
      <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12}}>
        <div style={{width: 150, textAlign: "center", padding: 14, color: "white", background: COLORS.ink, border: `3px solid ${COLORS.blue}`}}>
          <svg width="66" height="73" viewBox="0 0 66 73" aria-hidden="true">
            <path d="M33 31v36M18 67h30M33 32 9 10M33 32 57 10M17 25h32" fill="none" stroke="#FFE800" strokeWidth="4" strokeLinecap="round" />
            <path d="M24 7c5-5 13-5 18 0M18 1c8-8 22-8 30 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div style={{font: "900 14px Arial, sans-serif", letterSpacing: 1}}>ONE STATION</div>
        </div>
        <div style={{font: "900 34px Arial, sans-serif", color: COLORS.blue, transform: `scale(${pulse})`}}>→</div>
        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9, flex: 1}}>
          {["CLASSICS", "MOVIES", "WESTERNS", "CARTOONS"].map((item, index) => (
            <div key={item} style={{minHeight: 63, display: "grid", placeItems: "center", padding: 7, textAlign: "center", color: COLORS.ink, background: index % 2 ? COLORS.yellow : "white", border: `2px solid ${COLORS.ink}`, font: "900 14px Arial, sans-serif", letterSpacing: 0.8}}>
              {item}
            </div>
          ))}
        </div>
      </div>
      <div style={{marginTop: 15, padding: "9px 12px", background: COLORS.blue, color: "white", font: "800 14px Arial, sans-serif", textAlign: "center", letterSpacing: 0.6}}>
        DIGITAL SUBCHANNELS • MORE SPECIALIZED PROGRAMMING
      </div>
    </GraphicCard>
  );
}

function PortfolioGraphic({frame, start}) {
  const networks = ["MeTV", "Heroes & Icons", "Movies!", "Start TV", "Story", "Catchy Comedy", "WEST", "Dabl", "MeTV+"];
  return (
    <GraphicCard title="A PORTFOLIO BUILT AROUND INTERESTS" frame={frame} start={start}>
      <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 9}}>
        {networks.map((network, index) => (
          <div key={network} style={{height: 68, display: "grid", placeItems: "center", padding: "5px 8px", boxSizing: "border-box", background: [COLORS.blue, COLORS.ink, COLORS.yellow][index % 3], color: index % 3 === 2 ? COLORS.ink : "white", border: `3px solid ${COLORS.ink}`, boxShadow: "3px 3px 0 rgba(17,17,22,.16)", font: "900 16px/1.04 Arial, sans-serif", textAlign: "center"}}>
            {network}
          </div>
        ))}
      </div>
      <div style={{marginTop: 14, color: "#55545A", font: "700 12px Arial, sans-serif", letterSpacing: 0.9}}>
        CLASSIC TV • COMEDY • FILM • DRAMA • DOCUMENTARY • ANIMATION
      </div>
    </GraphicCard>
  );
}

function ToonsGraphic({frame, start}) {
  const bounce = Math.sin((frame - start * FPS) / 8) * 7;
  const logo = assetManifest.assets.find((asset) => asset.subject === "MeTV Toons official network logo");
  const hasLogo = logo?.status === "ready";
  return (
    <GraphicCard title="A WHOLE CHANNEL FOR CLASSIC CARTOONS" frame={frame} start={start}>
      <div style={{display: "flex", alignItems: "center", gap: 16, padding: 16, background: COLORS.ink, border: `3px solid ${COLORS.blue}`}}>
        {hasLogo ? (
          <Img src={staticFile(logo.path)} style={{width: 182, height: 116, objectFit: "contain", background: "white"}} />
        ) : (
          <div style={{width: 182, minHeight: 116, display: "grid", placeItems: "center", boxSizing: "border-box", padding: 12, background: COLORS.paper, border: `2px solid ${COLORS.yellow}`, color: COLORS.ink, font: "900 22px Arial, sans-serif", textAlign: "center"}}>
            MeTV Toons
            <span style={{font: "700 9px Arial, sans-serif", letterSpacing: 1}}>TEXT LABEL • NOT OFFICIAL LOGO</span>
          </div>
        )}
        <div style={{flex: 1, color: "white"}}>
          <div style={{color: COLORS.yellow, font: "900 21px/1.1 Arial, sans-serif", letterSpacing: 1}}>A DEDICATED DESTINATION FOR ANIMATION</div>
          <div style={{marginTop: 8, font: "800 15px/1.2 Arial, sans-serif"}}>A home for generations of classic cartoons.</div>
          <div style={{marginTop: 12, color: "#E6E3D8", font: "700 12px Arial, sans-serif", letterSpacing: 1}}>LAUNCHED JUNE 25, 2024</div>
        </div>
      </div>
      <div style={{display: "flex", gap: 9, marginTop: 14}}>
        {["THEATRICAL SHORTS", "TV ANIMATION", "FAMILIAR CHARACTERS"].map((label, index) => (
          <div key={label} style={{flex: 1, transform: `translateY(${index === 1 ? bounce : -bounce}px)`, padding: "8px 6px", textAlign: "center", background: index === 1 ? COLORS.yellow : "white", border: `2px solid ${COLORS.ink}`, font: "900 11px Arial, sans-serif"}}>
            {label}
          </div>
        ))}
      </div>
    </GraphicCard>
  );
}

function WichitaGraphic({frame, start}) {
  const {fps} = useVideoConfig();
  const enter = spring({frame: Math.max(0, frame - start * fps - 9), fps, config: {damping: 14, stiffness: 145}});
  return (
    <GraphicCard title="WICHITA-HUTCHINSON PROVIDER SNAPSHOT" frame={frame} start={start}>
      <div style={{display: "flex", gap: 15, alignItems: "stretch"}}>
        <div style={{width: 174, minHeight: 172, display: "grid", placeItems: "center", padding: 10, background: "#E6E4DC", border: `2px solid ${COLORS.ink}`}}>
          <svg width="138" height="132" viewBox="0 0 138 132" aria-label="Illustrative map of Kansas with Wichita marked">
            <path d="M14 13 123 12 128 111 19 118 16 83 11 82Z" fill="#F4F0E3" stroke="#111116" strokeWidth="4" />
            <path d="M34 70h56" stroke="#1423FF" strokeWidth="3" strokeDasharray="5 5" />
            <circle cx="70" cy="70" r="11" fill="#DB342F" stroke="#111116" strokeWidth="3" transform={`scale(${0.9 + enter * 0.1})`} />
            <text x="69" y="98" textAnchor="middle" fill="#111116" fontSize="13" fontFamily="Arial" fontWeight="bold">WICHITA</text>
          </svg>
          <div style={{font: "900 11px Arial, sans-serif", letterSpacing: 1, color: COLORS.blue}}>KANSAS • MARKET VIEW</div>
        </div>
        <div style={{flex: 1}}>
          <div style={{marginBottom: 9, color: COLORS.ink, font: "900 13px Arial, sans-serif", letterSpacing: 0.7}}>LISTED OPTIONS</div>
          <div style={{display: "flex", flexWrap: "wrap", gap: 7}}>
            {["Mediacom", "DISH", "DIRECTV", "Frndly TV", "Philo", "Fubo", "DIRECTV Stream"].map((provider) => (
              <div key={provider} style={{padding: "7px 9px", background: "white", border: `2px solid ${COLORS.ink}`, color: COLORS.ink, font: "800 12px Arial, sans-serif"}}>
                {provider}
              </div>
            ))}
          </div>
          <div style={{marginTop: 12, padding: "10px 12px", background: COLORS.red, color: "white", font: "900 15px Arial, sans-serif", letterSpacing: 0.4}}>
            NOT LISTED LOCALLY: YOUTUBE TV
          </div>
          <div style={{marginTop: 7, color: "#56545A", font: "700 11px Arial, sans-serif"}}>
            Provider options can change. Check the official directory.
          </div>
        </div>
      </div>
    </GraphicCard>
  );
}

function ViewerGraphic({frame, start}) {
  const actions = [
    ["01", "Request the channel"],
    ["02", "Contact local providers"],
    ["03", "Tell other animation fans"],
    ["04", "Support classic programming"],
  ];
  return (
    <GraphicCard title="FOUR WAYS TO ASK FOR MORE ACCESS" frame={frame} start={start}>
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11}}>
        {actions.map(([number, text], index) => (
          <div key={number} style={{minHeight: 80, display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: index === 0 ? COLORS.yellow : "white", border: `2px solid ${COLORS.ink}`, boxShadow: "3px 3px 0 rgba(17,17,22,.12)"}}>
            <div style={{font: "900 31px Impact, sans-serif", color: COLORS.blue}}>{number}</div>
            <div style={{font: "900 15px/1.15 Arial, sans-serif", color: COLORS.ink}}>{text}</div>
          </div>
        ))}
      </div>
      <div style={{marginTop: 14, padding: "9px 11px", background: COLORS.ink, color: "white", font: "700 13px Arial, sans-serif", textAlign: "center"}}>
        Respectful feedback helps providers see what viewers value.
      </div>
    </GraphicCard>
  );
}

function ConclusionGraphic({frame, start}) {
  const {fps} = useVideoConfig();
  const enter = spring({frame: Math.max(0, frame - start * fps - 10), fps, config: {damping: 12, stiffness: 140}});
  const rotation = interpolate(enter, [0, 1], [-4, 0]);
  return (
    <GraphicCard title="WHAT WOULD YOU LIKE TO SEE NEXT?" frame={frame} start={start}>
      <div style={{transform: `rotate(${rotation}deg)`, padding: "24px 23px", background: COLORS.yellow, border: `3px solid ${COLORS.ink}`, boxShadow: `6px 7px 0 ${COLORS.blue}`}}>
        <div style={{font: "900 24px/1.2 Georgia, serif", color: COLORS.ink}}>Have you requested MeTV Toons?</div>
        <div style={{marginTop: 14, font: "900 20px/1.2 Arial, sans-serif", color: COLORS.blue}}>Should Wichita have a local over-the-air option?</div>
        <div style={{marginTop: 14, font: "900 19px/1.2 Arial, sans-serif", color: COLORS.ink}}>Tell us in the comments.</div>
      </div>
      <div style={{marginTop: 17, textAlign: "center", color: COLORS.red, font: "900 25px Impact, sans-serif", letterSpacing: 1}}>
        DING DING DING! IT'S TRACE THE RATER TIME!
      </div>
    </GraphicCard>
  );
}

function SceneGraphic({scene, frame}) {
  if (scene.graphic === "history") return <TimelineGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "success") return <SignalGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "portfolio") return <PortfolioGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "toons") return <ToonsGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "wichita") return <WichitaGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "viewers") return <ViewerGraphic frame={frame} start={scene.start} />;
  if (scene.graphic === "conclusion") return <ConclusionGraphic frame={frame} start={scene.start} />;
  return (
    <GraphicCard title="MORE THAN SIX DECADES OF LOCAL TELEVISION" frame={frame} start={scene.start}>
      <div style={{display: "flex", alignItems: "center", gap: 18}}>
        <div style={{minWidth: 165, padding: "13px 15px", background: COLORS.blue, color: "white", border: `3px solid ${COLORS.ink}`, textAlign: "center"}}>
          <div style={{font: "900 44px Impact, sans-serif"}}>1964</div>
          <div style={{font: "900 11px Arial, sans-serif", letterSpacing: 1}}>CHICAGO ROOTS</div>
        </div>
        <div style={{font: "900 33px Arial, sans-serif", color: COLORS.red}}>→</div>
        <div>
          <div style={{font: "900 27px Impact, sans-serif", color: COLORS.ink}}>LOCAL SIGNAL</div>
          <div style={{font: "900 26px Impact, sans-serif", color: COLORS.blue}}>NATIONAL NETWORKS</div>
          <div style={{marginTop: 8, font: "700 13px Arial, sans-serif", color: "#56545A"}}>A legacy built around familiar programming.</div>
        </div>
      </div>
      <div style={{marginTop: 20, height: 8, background: `linear-gradient(90deg, ${COLORS.blue} 0 62%, ${COLORS.yellow} 62% 100%)`}} />
    </GraphicCard>
  );
}

function SceneLayer({scene, frame}) {
  const seconds = frame / FPS;
  const fade = 0.45;
  const opacity = interpolate(seconds, [scene.start - fade, scene.start + 0.22, scene.end - 0.22, scene.end + fade], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  if (seconds < scene.start - fade || seconds > scene.end + fade) return null;
  return (
    <AbsoluteFill style={{zIndex: 3, opacity, overflow: "hidden"}}>
      <PhotoLayer scene={scene} frame={frame} />
      <SceneCopy scene={scene} frame={frame} />
      <SceneGraphic scene={scene} frame={frame} />
    </AbsoluteFill>
  );
}

function CaptionBox({frame}) {
  const seconds = frame / FPS;
  const active = TIMELINE.flatMap((scene) => scene.cues).find((cue) => seconds >= cue.start && seconds < cue.end);
  if (!active) return null;
  const age = frame - active.start * FPS;
  const rise = interpolate(age, [0, 9], [15, 0], {extrapolateRight: "clamp"});
  return (
    <div
      style={{
        position: "absolute",
        zIndex: 42,
        left: 280,
        right: 280,
        top: 563,
        minHeight: 81,
        boxSizing: "border-box",
        padding: "14px 20px",
        transform: `translateY(${rise}px)`,
        background: "rgba(17,17,22,.96)",
        borderLeft: `9px solid ${COLORS.yellow}`,
        color: "white",
        textAlign: "center",
        font: "800 22px/1.2 Arial, sans-serif",
        boxShadow: "0 7px 20px rgba(0,0,0,.24)",
      }}
    >
      {active.text}
    </div>
  );
}

function ChapterWipe({frame}) {
  const seconds = frame / FPS;
  const boundary = TIMELINE.slice(1).find((scene) => seconds >= scene.start - 0.25 && seconds <= scene.start + 0.25);
  if (!boundary) return null;
  const width = interpolate(seconds, [boundary.start - 0.25, boundary.start, boundary.start + 0.25], [0, 1280, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <div style={{position: "absolute", zIndex: 36, top: 355, left: 0, width, height: 22, background: COLORS.yellow, borderTop: `4px solid ${COLORS.ink}`, borderBottom: `4px solid ${COLORS.ink}`}} />
  );
}

function ProgressFooter({frame}) {
  const progress = frame / DURATION_IN_FRAMES;
  const current = TIMELINE.find((scene) => frame / FPS >= scene.start && frame / FPS < scene.end);
  return (
    <div style={{position: "absolute", zIndex: 50, bottom: 0, left: 0, right: 0, height: 40, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", boxSizing: "border-box", background: COLORS.ink, borderTop: `5px solid ${COLORS.yellow}`, color: "white", font: "900 12px Arial, sans-serif", letterSpacing: 1}}>
      <span>TRACE THE RATER • CLASSIC TV, CULTURE &amp; ACCESS</span>
      <span>{current ? current.kicker.replace(/^\d+\s*•\s*/, "") : "IMAGE CREDITS"} · {Math.floor(progress * 100)}%</span>
      <div style={{position: "absolute", left: 0, top: -5, width: `${progress * 100}%`, height: 5, background: COLORS.blue}} />
    </div>
  );
}

const IMAGE_CREDITS = [
  "Bush TV62, 1956 — electromechanic812291 — CC BY 2.0",
  "Chicago, 1964 — Vincent Desjardins — CC BY 2.0",
  "Chicago skyline, 2026 — Norbert Nagel — CC BY-SA 4.0",
  "Yle television control room, 1958 — public domain",
  "Early 1950s television — John Atherton — CC BY-SA 2.0",
  "Wichita skyline — Quintin Soloviev — CC BY 4.0",
  "UHF TV antenna — Tennen-Gas — CC BY-SA 3.0",
  "Wichita skyline aerial view — Quintin Soloviev — CC BY 4.0",
];

function EndSlate({frame}) {
  const seconds = frame / FPS;
  if (seconds < AUDIO_SECONDS) return null;
  const opacity = interpolate(seconds, [AUDIO_SECONDS, AUDIO_SECONDS + 0.45], [0, 1], {extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{zIndex: 60, opacity, padding: "96px 70px 58px", boxSizing: "border-box", background: COLORS.paper, color: COLORS.ink}}>
      <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 83, display: "flex", alignItems: "center", padding: "0 38px", boxSizing: "border-box", background: COLORS.ink, borderBottom: `7px solid ${COLORS.yellow}`}}>
        <div style={{font: "900 29px Impact, sans-serif", color: COLORS.yellow, letterSpacing: 1.5}}>IMAGE CREDITS &amp; SOURCES</div>
        <div style={{marginLeft: "auto", color: "white", font: "700 14px Arial, sans-serif"}}>Trace The Rater • Weigel Broadcasting</div>
      </div>
      <div style={{marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 44, rowGap: 14}}>
        {IMAGE_CREDITS.map((credit, index) => (
          <div key={credit} style={{display: "flex", gap: 12, alignItems: "center", minHeight: 75, padding: "8px 12px", background: index % 2 === 0 ? "white" : "#ECE8DC", border: `2px solid ${COLORS.ink}`, boxShadow: "3px 3px 0 rgba(17,17,22,.1)", font: "700 15px/1.25 Arial, sans-serif"}}>
            <span style={{color: COLORS.blue, font: "900 21px Impact, sans-serif"}}>{String(index + 1).padStart(2, "0")}</span>
            <span>{credit}</span>
          </div>
        ))}
      </div>
      <div style={{marginTop: 17, textAlign: "center", color: "#57555B", font: "700 12px Arial, sans-serif"}}>
        Full source links and license details are listed in the project README. All photos are illustrative context.
      </div>
    </AbsoluteFill>
  );
}

export function WeigelBroadcasting() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: "hidden", background: COLORS.paper, fontFamily: "Arial, sans-serif"}}>
      <Audio src={staticFile("narration.m4a")} />
      <PaperBackdrop />
      {TIMELINE.map((scene) => <SceneLayer key={scene.id} scene={scene} frame={frame} />)}
      <BrandHeader />
      <CaptionBox frame={frame} />
      <ChapterWipe frame={frame} />
      <ProgressFooter frame={frame} />
      <EndSlate frame={frame} />
    </AbsoluteFill>
  );
}
