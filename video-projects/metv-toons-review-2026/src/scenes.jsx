import React from "react";
import {AbsoluteFill, Img, Easing, interpolate, staticFile, useCurrentFrame} from "remotion";
import {FPS, AUDIO_SECONDS, CHAPTERS} from "./timeline";
import {C, CLAMP, img, easeOut, pop, Rise, Phase, SceneHeader, PhotoCard, Bell} from "./ui";

const TITLE_FONT = "Impact, 'Arial Narrow', 'Arial Black', sans-serif";

/* ---------------------------------- 01 · TRADITION ---------------------------------- */

const TRADITION_SHOTS = [
  {name: "rca-tv-1946.jpg", at: 5.3, cap: "The television set enters the home"},
  {name: "tv-set-early-1950s.jpg", at: 8.35, cap: "Cartoons become a TV tradition"},
  {name: "movie-palace.jpg", at: 11.45, cap: "From movie palaces to living rooms"},
  {name: "old-tv-set.jpg", at: 14.4, cap: "Audiences of all ages"},
];

export function Tradition({s}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  const idx = TRADITION_SHOTS.reduce((acc, sh, i) => (t >= sh.at ? i : acc), 0);
  const active = TRADITION_SHOTS[idx];
  const p = easeOut(t, active.at, 0.5);
  const age = t - active.at;
  const scale = 1.05 + Math.min(age, 10) * 0.007;
  const eras = [
    {label: "SATURDAY MORNINGS", at: 5.7, bg: C.yellow, fg: C.ink},
    {label: "AFTER-SCHOOL AFTERNOONS", at: 8.2, bg: C.cyan, fg: C.ink},
    {label: "FAMILY TV TIME", at: 13.5, bg: C.ink, fg: C.yellow},
  ];
  const shows = [
    {name: "Bugs Bunny", at: 9.0},
    {name: "Tom & Jerry", at: 9.7},
    {name: "Scooby-Doo", at: 10.7},
    {name: "The Flintstones", at: 11.7},
    {name: "The Jetsons", at: 12.5},
  ];
  return (
    <>
      <SceneHeader kicker="CHAPTER 01 • FOR GENERATIONS" title={"A TELEVISION\nTRADITION"} accent={C.yellow} width={660} size={80} />
      <div style={{position: "absolute", left: 0, top: 262, width: 660}}>
        {eras.map((era) => (
          <Rise key={era.label} at={era.at} s={s} style={{marginBottom: 11}}>
            <div style={{display: "inline-flex", alignItems: "center", padding: "12px 20px", background: era.bg, color: era.fg, border: `3px solid ${C.ink}`, boxShadow: "7px 8px 0 rgba(17,17,22,.18)", font: "900 25px Arial, Helvetica, sans-serif", letterSpacing: 0.6}}>
              <span style={{display: "inline-block", width: 14, height: 14, background: era.bg === C.ink ? C.yellow : C.ink, marginRight: 12}} />
              {era.label}
            </div>
          </Rise>
        ))}
      </div>
      <div style={{position: "absolute", left: 0, top: 512, width: 660, display: "flex", flexWrap: "wrap", gap: 9}}>
        {shows.map((show) => (
          <Rise key={show.name} at={show.at} s={s} from={14}>
            <div style={{padding: "9px 15px", background: "white", color: C.ink, border: `3px solid ${C.ink}`, font: "900 21px Arial, Helvetica, sans-serif"}}>{show.name}</div>
          </Rise>
        ))}
      </div>
      <Rise at={13.7} s={s} style={{position: "absolute", left: 0, top: 626, width: 660, padding: "16px 20px", boxSizing: "border-box", background: C.deep, color: "white", border: `3px solid ${C.ink}`, boxShadow: "7px 8px 0 rgba(17,17,22,.18)"}}>
        <div style={{color: C.yellow, font: "900 27px/1.05 " + TITLE_FONT, letterSpacing: 0.4}}>ENTERTAINING AUDIENCES OF ALL AGES</div>
      </Rise>

      <div style={{position: "absolute", left: 712, top: 18, width: 544, height: 430, opacity: p, transform: `translateY(${(1 - p) * 26}px) rotate(-1.6deg)`, zIndex: 4}}>
        <div style={{position: "absolute", inset: 0, background: "white", border: "8px solid white", boxShadow: "12px 14px 0 rgba(17,17,22,.24)", overflow: "hidden", boxSizing: "content-box"}}>
          <Img src={img(active.name)} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${scale})`}} />
          <div style={{position: "absolute", left: 0, right: 0, bottom: 0, padding: "9px 14px", background: "rgba(11,29,73,.9)", color: "white", font: "800 17px Arial, Helvetica, sans-serif", letterSpacing: 0.6}}>{active.cap}</div>
        </div>
      </div>
      <Rise at={5.4} s={s} style={{position: "absolute", left: 720, top: 486, width: 548, height: 104, boxSizing: "border-box", padding: "14px 22px", background: C.blue, color: "white", border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
        <div style={{font: "900 16px Arial, Helvetica, sans-serif", letterSpacing: 2, color: C.yellow}}>TV FAVORITES</div>
        <div style={{marginTop: 6, font: "900 38px/1 " + TITLE_FONT, letterSpacing: 0.4}}>GENERATIONS OF CARTOONS</div>
      </Rise>
      <Rise at={14.2} s={s} style={{position: "absolute", left: 720, top: 612, width: 548, height: 104, boxSizing: "border-box", padding: "14px 22px", background: C.yellow, color: C.ink, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
        <div style={{font: "900 16px Arial, Helvetica, sans-serif", letterSpacing: 2, color: C.deep}}>STILL PART OF TELEVISION</div>
        <div style={{marginTop: 6, font: "900 38px/1 " + TITLE_FONT, letterSpacing: 0.4}}>A SHARED TRADITION</div>
      </Rise>
    </>
  );
}

/* ---------------------------------- 02 · QUESTION ---------------------------------- */

export function Question({s}) {
  return (
    <>
      <SceneHeader kicker="CHAPTER 01 • THE BIG QUESTION" title={"ONE BIG\nQUESTION"} accent={C.cyan} width={820} size={84} />
      <Rise at={18.5} s={s} style={{position: "absolute", left: 0, top: 268, width: 800, display: "flex", gap: 12}}>
        {["STREAMING", "CABLE", "BROADCAST"].map((label, i) => (
          <div key={label} style={{padding: "9px 16px", background: i === 0 ? C.blue : "white", color: i === 0 ? "white" : C.ink, border: `3px solid ${C.ink}`, font: "900 20px Arial, Helvetica, sans-serif", letterSpacing: 1.2}}>{label}</div>
        ))}
      </Rise>
      <Rise at={19.9} s={s} from={16} style={{position: "absolute", left: 0, top: 334, width: 800, color: C.slate, font: "700 24px/1.3 Georgia, serif"}}>
        Streaming continues to reshape how people watch entertainment.
      </Rise>
      <Rise at={22.3} s={s} style={{position: "absolute", left: 0, top: 408, width: 820, height: 310, boxSizing: "border-box", padding: "30px 34px", background: C.ink, border: `4px solid ${C.ink}`, boxShadow: `12px 13px 0 ${C.cyan}`}}>
        <div style={{font: `900 118px/0.7 Georgia, serif`, color: C.yellow, height: 62}}>&ldquo;</div>
        <div style={{font: "900 40px/1.18 Georgia, 'Times New Roman', serif", color: "white"}}>
          Will classic cartoons continue to have a <span style={{color: C.yellow}}>dedicated home</span> on television?
        </div>
      </Rise>
      <PhotoCard name="tv-set-1956.jpg" x={866} y={408} w={416} h={310} rot={1.6} caption="A home on the TV dial" s={s} appearAt={18.2} />
    </>
  );
}

/* ---------------------------------- 03 · DEDICATED ---------------------------------- */

export function Dedicated({s}) {
  const facts = [
    {n: "01", k: "LAUNCHED", v: "JUNE 25, 2024", at: 27.8, bg: C.yellow, fg: C.ink},
    {n: "02", k: "PARENT COMPANY", v: "WEIGEL BROADCASTING", at: 31.3, bg: "white", fg: C.ink},
    {n: "03", k: "FORMAT", v: "24-HOUR CLASSIC ANIMATION", at: 34.4, bg: C.cyan, fg: C.ink},
  ];
  return (
    <>
      <SceneHeader kicker="CHAPTER 02 • THE NETWORK" title="MeTV TOONS" accent={C.yellow} width={920} size={102} sub="One network is making a strong case for classic cartoons." />
      <PhotoCard name="chicago-1964.jpg" x={982} y={6} w={294} h={222} rot={1.6} caption="Chicago • Weigel Broadcasting" s={s} appearAt={31.5} />
      <div style={{position: "absolute", left: 0, top: 300, width: 1284, height: 170, display: "flex", gap: 36}}>
        {facts.map((f) => (
          <Rise key={f.n} at={f.at} s={s} style={{position: "relative", width: 404, height: 170, boxSizing: "border-box", padding: "16px 20px", background: f.bg, color: f.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
            <div style={{position: "absolute", right: 14, top: 6, font: `900 54px/1 ${TITLE_FONT}`, opacity: 0.16}}>{f.n}</div>
            <div style={{font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8, color: C.deep}}>{f.k}</div>
            <div style={{marginTop: 16, font: `900 ${f.v.length > 18 ? 31 : f.v.length > 14 ? 35 : 41}px/0.98 ${TITLE_FONT}`, letterSpacing: 0.3}}>{f.v}</div>
          </Rise>
        ))}
      </div>
      <PhotoCard name="movie-palace.jpg" x={0} y={500} w={300} h={238} rot={-1.4} caption="Theatrical cartoon shorts" s={s} appearAt={36.0} />
      <PhotoCard name="tv-set-1956.jpg" x={322} y={500} w={300} h={238} rot={1.4} caption="Animated TV favorites" s={s} appearAt={36.7} />
      <Rise at={36.4} s={s} style={{position: "absolute", left: 646, top: 500, width: 638, height: 238, boxSizing: "border-box", padding: "22px 26px", background: C.ink, color: "white", border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
        <div style={{color: C.yellow, font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8}}>WHAT IT BRINGS TOGETHER</div>
        <div style={{marginTop: 12, font: `900 44px/0.98 ${TITLE_FONT}`, letterSpacing: 0.3}}>THEATRICAL SHORTS<br />+ TV FAVORITES</div>
        <div style={{marginTop: 14, color: C.cyan, font: "800 21px Arial, Helvetica, sans-serif"}}>Spanning multiple generations.</div>
      </Rise>
    </>
  );
}

/* ---------------------------------- 04 · LINEUP ---------------------------------- */

const SHOWS = [
  {name: "Bugs Bunny", at: 41.9, bg: C.blue, fg: "white"},
  {name: "Woody Woodpecker", at: 43.5, bg: C.yellow, fg: C.ink},
  {name: "Popeye", at: 47.6, bg: C.ink, fg: C.yellow},
  {name: "Tom and Jerry", at: 48.4, bg: C.red, fg: "white"},
  {name: "Scooby-Doo", at: 50.0, bg: C.cyan, fg: C.ink},
  {name: "Yogi Bear", at: 51.2, bg: C.blue, fg: "white"},
  {name: "The Jetsons", at: 52.0, bg: C.yellow, fg: C.ink},
  {name: "The Flintstones", at: 53.1, bg: C.ink, fg: "white"},
];

export function Lineup({s}) {
  return (
    <>
      <SceneHeader kicker="CHAPTER 03 • THE LINEUP" title="THE LINEUP" accent={C.cyan} width={1200} size={86} sub="From theatrical cartoon shorts to animated TV favorites." />
      {SHOWS.map((show, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <div key={"slot-" + show.name} style={{position: "absolute", left: col * 324, top: 262 + row * 146, width: 300, height: 126, boxSizing: "border-box", border: "3px dashed rgba(17,17,22,.3)", background: "rgba(255,255,255,.5)", transform: `rotate(${i % 2 ? 1.3 : -1.3}deg)`, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(17,17,22,.2)", font: `900 56px/1 ${TITLE_FONT}`}}>{String(i + 1).padStart(2, "0")}</div>
        );
      })}
      <div style={{position: "absolute", left: 0, top: 556, width: 1284, height: 92, boxSizing: "border-box", border: "3px dashed rgba(17,17,22,.3)", background: "rgba(255,255,255,.5)"}} />
      {SHOWS.map((show, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const size = show.name.length > 14 ? 30 : show.name.length > 10 ? 35 : 42;
        return (
          <Rise key={show.name} at={show.at} s={s} style={{position: "absolute", left: col * 324, top: 262 + row * 146, width: 300, height: 126, transform: `rotate(${i % 2 ? 1.3 : -1.3}deg)`, zIndex: 4}}>
            <div style={{position: "relative", width: "100%", height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 12px", background: show.bg, color: show.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)", textAlign: "center", font: `900 ${size}px/1.0 ${TITLE_FONT}`, letterSpacing: 0.3, textTransform: "uppercase"}}>
              <span style={{position: "absolute", left: 10, top: 8, font: "900 13px Arial, Helvetica, sans-serif", letterSpacing: 1.2, opacity: 0.6}}>{String(i + 1).padStart(2, "0")}</span>
              {show.name}
            </div>
          </Rise>
        );
      })}
      <Rise at={54.6} s={s} style={{position: "absolute", left: 0, top: 556, width: 1284, height: 92, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", background: C.yellow, color: C.ink, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
        <div style={{font: `900 46px/1 ${TITLE_FONT}`, letterSpacing: 0.5}}>...AND MANY MORE</div>
        <div style={{font: "900 20px Arial, Helvetica, sans-serif", letterSpacing: 1.2, color: C.deep}}>MULTIPLE GENERATIONS • ONE CHANNEL</div>
      </Rise>
      <div style={{position: "absolute", left: 0, top: 680, width: 1284, display: "flex", gap: 14}}>
        {[
          {label: "CURATED BLOCKS", at: 55.1, bg: C.ink, fg: C.yellow},
          {label: "ORIGINAL PRESENTATIONS", at: 55.5, bg: "white", fg: C.ink},
          {label: "TOON IN WITH ME", at: 55.9, bg: C.blue, fg: "white"},
        ].map((tag) => (
          <Rise key={tag.label} at={tag.at} s={s} from={14}>
            <div style={{padding: "9px 16px", background: tag.bg, color: tag.fg, border: `3px solid ${C.ink}`, font: "900 18px Arial, Helvetica, sans-serif", letterSpacing: 1}}>{tag.label}</div>
          </Rise>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------- 05 · PROGRAMMING ---------------------------------- */

export function Programming({s}) {
  const rows = [
    {main: "CURATED PROGRAMMING BLOCKS", note: "Programming with a point of view", at: 57.1, bg: "white", fg: C.ink, bar: C.blue},
    {main: "TOON IN WITH ME", note: "An original presentation", at: 59.1, bg: C.yellow, fg: C.ink, bar: C.ink},
    {main: "A RECOGNIZABLE IDENTITY", note: "Celebrating animation history", at: 60.8, bg: C.ink, fg: "white", bar: C.yellow},
  ];
  return (
    <>
      <SceneHeader kicker="CHAPTER 04 • PROGRAMMING" title="MORE THAN RERUNS" accent={C.yellow} width={1200} size={82} sub="Curated blocks help the channel build an identity of its own." />
      <PhotoCard name="rca-tv-1946.jpg" x={0} y={306} w={408} h={368} rot={-1.5} caption="Television, 1946" s={s} appearAt={56.8} />
      <div style={{position: "absolute", left: 462, top: 306, width: 822}}>
        {rows.map((row) => (
          <Rise key={row.main} at={row.at} s={s} style={{position: "relative", height: 110, marginBottom: 16, boxSizing: "border-box", padding: "16px 24px 16px 34px", background: row.bg, color: row.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)", overflow: "hidden"}}>
            <div style={{position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: row.bar}} />
            <div style={{font: `900 40px/1.0 ${TITLE_FONT}`, letterSpacing: 0.4}}>{row.main}</div>
            <div style={{marginTop: 8, font: "700 21px Georgia, serif", opacity: 0.9}}>{row.note}</div>
          </Rise>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------- 06 · LANDSCAPE ---------------------------------- */

const HOMES = [
  {name: "MAX", small: false, badge: "STREAMING", line: "Offers selections of classic animation.", at: 68.3, bg: "white", fg: C.ink, bar: C.blue},
  {name: "BOOMERANG", small: false, badge: "TV CHANNEL", line: "The Boomerang television channel continues to operate.", at: 72.5, bg: C.yellow, fg: C.ink, bar: C.ink},
  {name: "BOOMERANG STREAMING", small: true, badge: "STREAMING SERVICE", line: "Shut down in 2024. Much of its content moved to Max.", at: 74.9, bg: C.ink, fg: "white", bar: C.red, stamp: {at: 76.4, text: "SHUT DOWN IN 2024"}},
];

export function Landscape({s}) {
  const tiles = [
    {x: 50, y: 330, w: 330, h: 150, rot: -3, bg: C.blue, fg: "white", a: "MAX", b: "some classics", at: 80.1},
    {x: 520, y: 398, w: 330, h: 150, rot: 2, bg: C.yellow, fg: C.ink, a: "BOOMERANG TV", b: "still on the air", at: 80.4},
    {x: 930, y: 330, w: 330, h: 150, rot: -2, bg: "white", fg: C.ink, a: "BOOMERANG STREAMING", b: "closed in 2024", at: 80.7},
    {x: 460, y: 566, w: 370, h: 112, rot: -1.5, bg: C.ink, fg: C.yellow, a: "ONE CARTOON = ?", b: "where do you look?", at: 81.4},
  ];
  return (
    <>
      <Phase start={63.87} end={79.47} s={s}>
        <SceneHeader kicker="CHAPTER 05 • THE LANDSCAPE" title="OTHER HOMES EXIST" accent={C.cyan} width={1260} size={84} sub="Is MeTV Toons really the last great home? Not exactly." />
        {[0, 1, 2].map((i) => (
          <div key={"lslot" + i} style={{position: "absolute", left: i * 440, top: 292, width: 404, height: 258, boxSizing: "border-box", border: "3px dashed rgba(17,17,22,.3)", background: "rgba(255,255,255,.5)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(17,17,22,.2)", font: `900 80px/1 ${TITLE_FONT}`}}>{String(i + 1).padStart(2, "0")}</div>
        ))}
        <div style={{position: "absolute", left: 0, top: 292, width: 1284, display: "flex", gap: 36}}>
          {HOMES.map((home) => (
            <Rise key={home.name} at={home.at} s={s} style={{position: "relative", width: 404, height: 258, boxSizing: "border-box", padding: "22px 20px 16px", background: home.bg, color: home.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)", overflow: "hidden"}}>
              <div style={{position: "absolute", left: 0, top: 0, right: 0, height: 12, background: home.bar}} />
              <div style={{display: "inline-block", padding: "4px 9px", background: home.bg === C.ink ? C.yellow : C.ink, color: home.bg === C.ink ? C.ink : "white", font: "900 11px Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>{home.badge}</div>
              <div style={{marginTop: 12, font: `900 ${home.small ? 33 : 46}px/0.96 ${TITLE_FONT}`, color: home.bg === C.ink ? C.yellow : home.fg, letterSpacing: 0.3}}>{home.name}</div>
              <div style={{marginTop: 10, width: "94%", font: "700 20px/1.28 Georgia, serif"}}>{home.line}</div>
              {home.stamp ? (
                <Rise at={home.stamp.at} s={s} from={10} style={{position: "absolute", right: 14, bottom: 16}}>
                  <div style={{padding: "6px 12px", border: `4px solid ${C.red}`, background: "white", color: C.red, font: `900 22px/1 ${TITLE_FONT}`, letterSpacing: 0.6, transform: "rotate(-5deg)"}}>{home.stamp.text}</div>
                </Rise>
              ) : null}
            </Rise>
          ))}
        </div>
        <Rise at={67.4} s={s} style={{position: "absolute", left: 0, top: 586, width: 1284, height: 116, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 28px", background: "white", border: `4px solid ${C.ink}`, borderLeft: `18px solid ${C.red}`, boxShadow: "9px 10px 0 rgba(17,17,22,.16)"}}>
          <div>
            <div style={{font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8, color: C.red}}>THE BIG PICTURE</div>
            <div style={{marginTop: 6, font: "900 33px/1.1 Georgia, serif", color: C.ink}}>MeTV Toons is not the only destination for classic cartoons.</div>
          </div>
        </Rise>
      </Phase>

      <Phase start={79.47} end={85.05} s={s}>
        <SceneHeader kicker="CHAPTER 05 • THE LANDSCAPE" title="A FRAGMENTED LANDSCAPE" accent={C.red} width={1260} size={74} sub="Finding one cartoon can mean searching several services." />
        {tiles.map((tile) => (
          <Rise key={tile.a} at={tile.at} s={s} style={{position: "absolute", left: tile.x, top: tile.y, width: tile.w, height: tile.h, transform: `rotate(${tile.rot}deg)`, zIndex: 4}}>
            <div style={{width: "100%", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 12, background: tile.bg, color: tile.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.22)", textAlign: "center"}}>
              <div style={{font: `900 ${tile.a.length > 14 ? 30 : 40}px/1 ${TITLE_FONT}`, letterSpacing: 0.4}}>{tile.a}</div>
              <div style={{marginTop: 8, font: "800 19px Arial, Helvetica, sans-serif", opacity: 0.9}}>{tile.b}</div>
            </div>
          </Rise>
        ))}
        <div style={{position: "absolute", left: 0, top: 700, width: 1284, height: 72, overflow: "hidden", border: `4px solid ${C.ink}`, boxSizing: "border-box"}}>
          <Img src={img("chicago-skyline-2026.jpg")} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 55%"}} />
          <div style={{position: "absolute", inset: 0, background: "rgba(11,29,73,.72)"}} />
          <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "white", font: "900 28px Arial, Helvetica, sans-serif", letterSpacing: 1.2}}>CLASSIC CARTOONS ARE SPREAD ACROSS SERVICES</div>
        </div>
      </Phase>
    </>
  );
}

/* ---------------------------------- 07 · ACCESSIBILITY ---------------------------------- */

export function Accessibility({s}) {
  const ways = [
    {label: "CABLE TV", at: 88.4, bg: C.blue, fg: "white"},
    {label: "SATELLITE", at: 89.2, bg: C.ink, fg: C.yellow},
    {label: "STREAMING", at: 90.0, bg: C.yellow, fg: C.ink},
    {label: "LOCAL BROADCAST", at: 92.8, bg: C.cyan, fg: C.ink, note: "in participating markets"},
  ];
  const providers = [
    {name: "DISH", at: 108.5},
    {name: "MEDIACOM", at: 109.1},
    {name: "DIRECTV", at: 109.7},
    {name: "FRNDLY TV", at: 110.3},
    {name: "PHILO", at: 110.9},
  ];
  return (
    <>
      <Phase start={85.05} end={95.6} s={s}>
        <SceneHeader kicker="CHAPTER 06 • ACCESSIBILITY" title="CAN EVERYONE TUNE IN?" accent={C.cyan} width={1260} size={82} sub="Another important issue: accessibility." />
        <div style={{position: "absolute", left: 0, top: 292, width: 1284, display: "flex", gap: 28}}>
          {ways.map((way) => (
            <Rise key={way.label} at={way.at} s={s} style={{width: 300, height: 112, boxSizing: "border-box", padding: "14px 16px", background: way.bg, color: way.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
              <div style={{font: `900 ${way.label.length > 13 ? 31 : 37}px/1.05 ${TITLE_FONT}`, letterSpacing: 0.3}}>{way.label}</div>
              {way.note ? <div style={{marginTop: 8, font: "800 14px Arial, Helvetica, sans-serif", letterSpacing: 0.3}}>{way.note}</div> : null}
            </Rise>
          ))}
        </div>
        <PhotoCard name="tv-remote.jpg" x={0} y={448} w={548} h={250} rot={-1.4} caption="Several ways to watch" s={s} appearAt={88.0} />
        <Rise at={88.8} s={s} style={{position: "absolute", left: 592, top: 448, width: 692, height: 250, boxSizing: "border-box", padding: "22px 26px", background: "white", border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.18)"}}>
          <div style={{font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8, color: C.blue}}>AVAILABLE THROUGH</div>
          <div style={{marginTop: 4, font: `900 40px/1.02 ${TITLE_FONT}`, color: C.ink}}>CABLE, SATELLITE &amp; STREAMING</div>
          <div style={{marginTop: 14, display: "flex", alignItems: "center", gap: 12}}>
            <span style={{display: "inline-block", width: 16, height: 16, background: C.yellow, border: `3px solid ${C.ink}`}} />
            <span style={{font: "800 22px Arial, Helvetica, sans-serif", color: C.ink}}>Plus local broadcast stations in participating markets.</span>
          </div>
        </Rise>
      </Phase>

      <Phase start={95.6} end={106.2} s={s}>
        <SceneHeader kicker="CHAPTER 06 • ACCESSIBILITY" title="A STEP FORWARD" accent={C.yellow} width={1260} size={84} sub="In November 2026, the network made an important move." />
        <Rise at={96.8} s={s} style={{position: "absolute", left: 0, top: 300, width: 856, height: 392, boxSizing: "border-box", padding: "28px 32px", background: C.yellow, color: C.ink, border: `4px solid ${C.ink}`, boxShadow: "12px 13px 0 rgba(17,17,22,.2)"}}>
          <div style={{display: "inline-block", padding: "7px 13px", background: C.ink, color: C.yellow, font: "900 17px Arial, Helvetica, sans-serif", letterSpacing: 1.8}}>NOVEMBER 2026</div>
          <div style={{marginTop: 16, font: "700 30px/1.2 Georgia, serif", color: C.deep}}>MeTV Toons joins</div>
          <div style={{marginTop: 2, font: `900 86px/0.95 ${TITLE_FONT}`, color: C.ink, letterSpacing: 0.3}}>YOUTUBE TV</div>
          <div style={{marginTop: 12, font: "900 36px/1.1 Georgia, serif", color: C.ink}}>in the Seattle area.</div>
          <Rise at={101.8} s={s} from={12} style={{marginTop: 18}}>
            <div style={{display: "inline-block", padding: "11px 16px", background: "white", borderLeft: `12px solid ${C.red}`, border: `3px solid ${C.ink}`, borderLeftWidth: 12, borderLeftColor: C.red, font: "800 21px Arial, Helvetica, sans-serif"}}>Viewers elsewhere are still waiting for broader availability.</div>
          </Rise>
        </Rise>
        <PhotoCard name="tv-antenna.jpg" x={900} y={300} w={384} h={222} rot={1.6} caption="Seattle area addition" s={s} appearAt={96.5} />
        <Rise at={102.1} s={s} style={{position: "absolute", left: 900, top: 548, width: 384, height: 144, boxSizing: "border-box", padding: "18px 20px", background: C.ink, color: "white", border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
          <div style={{color: C.cyan, font: "900 14px Arial, Helvetica, sans-serif", letterSpacing: 1.7}}>ONE MARKET AT A TIME</div>
          <div style={{marginTop: 8, font: "900 26px/1.15 " + TITLE_FONT, color: "white"}}>NOT NATIONWIDE YET</div>
        </Rise>
      </Phase>

      <Phase start={106.2} end={115.87} s={s}>
        <SceneHeader kicker="CHAPTER 06 • ACCESSIBILITY" title="EVEN HERE IN WICHITA" accent={C.yellow} width={1260} size={76} sub="What the official availability list shows for the Wichita-Hutchinson market." />
        <Rise at={107.2} s={s} style={{position: "absolute", left: 0, top: 300, width: 744, height: 380, boxSizing: "border-box", padding: "22px 26px", background: "white", border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.18)"}}>
          <div style={{font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.8, color: C.blue}}>PROVIDERS LISTED FOR WICHITA-HUTCHINSON</div>
          <div style={{marginTop: 16, display: "flex", flexWrap: "wrap", gap: 12}}>
            {providers.map((p) => (
              <Rise key={p.name} at={p.at} s={s} from={12} style={{width: 322}}>
                <div style={{display: "flex", alignItems: "center", height: 50, boxSizing: "border-box", padding: "0 14px", background: C.mist, border: `3px solid ${C.ink}`, font: "900 23px Arial, Helvetica, sans-serif", letterSpacing: 0.8}}>
                  <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, background: C.blue, color: "white", fontSize: 18, marginRight: 12}}>✓</span>
                  {p.name}
                </div>
              </Rise>
            ))}
          </div>
          <Rise at={112.2} s={s} from={14} style={{marginTop: 20}}>
            <div style={{display: "flex", alignItems: "center", padding: "14px 16px", background: "#FBE4E2", border: `4px solid ${C.red}`, color: C.red, font: "900 22px/1.25 Arial, Helvetica, sans-serif"}}>
              <span style={{display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, background: C.red, color: "white", marginRight: 14, fontSize: 28, flexShrink: 0}}>!</span>
              No local over-the-air affiliate currently listed.
            </div>
          </Rise>
        </Rise>
        <PhotoCard name="wichita-skyline.jpg" x={778} y={300} w={506} h={300} rot={1.6} caption="Wichita, Kansas" s={s} appearAt={107.0} />
        <Rise at={112.9} s={s} style={{position: "absolute", left: 778, top: 628, width: 506, height: 82, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 20px", background: C.yellow, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
          <div style={{font: "900 22px Arial, Helvetica, sans-serif", color: C.ink}}>A viewer question from the Wichita-Hutchinson area.</div>
        </Rise>
      </Phase>

      <Phase start={115.87} end={119.93} s={s}>
        <SceneHeader kicker="CHAPTER 06 • THE BIG QUESTION" title={"NATIONWIDE DESTINATION.\nLIMITED ACCESS?"} accent={C.cyan} width={1260} size={66} />
        <Rise at={116.3} s={s} style={{position: "absolute", left: 0, top: 300, width: 1284, height: 330, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 46px", background: C.ink, border: `4px solid ${C.ink}`, boxShadow: `12px 13px 0 ${C.yellow}`}}>
          <div style={{font: "900 43px/1.28 Georgia, 'Times New Roman', serif", color: "white"}}>
            How can a network become a <span style={{color: C.yellow}}>nationwide destination</span> if so many viewers still have <span style={{color: C.yellow}}>difficulty accessing it</span>?
          </div>
        </Rise>
      </Phase>
    </>
  );
}

/* ---------------------------------- 08 · AUDIENCE ---------------------------------- */

export function Audience({s}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  const countP = interpolate(t, [121.6, 129.2], [0, 1], {...CLAMP, easing: Easing.out(Easing.cubic)});
  const value = Math.round(80000 * countP).toLocaleString("en-US");
  return (
    <>
      <SceneHeader kicker="CHAPTER 07 • ENCOURAGING SIGNS" title="THERE IS AN AUDIENCE" accent={C.yellow} width={1260} size={82} sub="Industry reporting citing Nielsen figures." />
      <Rise at={121.0} s={s} style={{position: "absolute", left: 0, top: 306, width: 808, height: 408, boxSizing: "border-box", padding: "26px 32px", background: C.blue, color: "white", border: `4px solid ${C.ink}`, boxShadow: "12px 13px 0 rgba(17,17,22,.24)"}}>
        <div style={{font: "900 17px Arial, Helvetica, sans-serif", letterSpacing: 2, color: C.yellow}}>APPROXIMATE AVERAGE PRIMETIME VIEWERS</div>
        <div style={{marginTop: 4, font: `900 136px/1.0 ${TITLE_FONT}`, color: C.yellow, textShadow: "7px 7px 0 rgba(11,29,73,.85)", letterSpacing: 0.5}}>≈ {value}</div>
        <div style={{marginTop: 8, font: "900 31px/1.1 Arial, Helvetica, sans-serif", color: "white", letterSpacing: 0.6}}>MeTV TOONS • PRIMETIME</div>
        <Rise at={130.8} s={s} from={12} style={{marginTop: 14, color: C.cyan, font: "900 21px Arial, Helvetica, sans-serif", letterSpacing: 0.4}}>2025 • FIRST FULL YEAR OF NIELSEN MEASUREMENT</Rise>
        <Rise at={131.6} s={s} from={10} style={{marginTop: 8, color: "#CBD5F5", font: "700 17px Arial, Helvetica, sans-serif"}}>Source: industry reporting citing Nielsen figures.</Rise>
      </Rise>
      <PhotoCard name="tv-control-room-1958.jpg" x={850} y={306} w={434} h={408} rot={1.6} caption="Behind the broadcast" s={s} appearAt={120.4} />
      <Rise at={132.6} s={s} style={{position: "absolute", left: 0, top: 712, width: 1284}}>
        <div style={{display: "inline-block", padding: "8px 16px", background: C.ink, color: C.yellow, font: "900 21px Arial, Helvetica, sans-serif", letterSpacing: 0.8}}>THERE IS STILL AN AUDIENCE FOR DEDICATED CLASSIC ANIMATION.</div>
      </Rise>
    </>
  );
}

/* ---------------------------------- 09 · AHEAD ---------------------------------- */

export function Ahead({s}) {
  const pillars = [
    {n: "01", title: "BROADER DISTRIBUTION", line: "Reach more homes and more markets.", at: 136.3, bg: C.blue, fg: "white", sub: C.cyan},
    {n: "02", title: "ACCESSIBLE VIEWING OPTIONS", line: "Make the network easier to watch.", at: 139.3, bg: C.yellow, fg: C.ink, sub: C.deep},
    {n: "03", title: "DIVERSE CARTOON LIBRARY", line: "Preserve a wide selection of classics.", at: 142.5, bg: C.cyan, fg: C.ink, sub: C.deep},
  ];
  return (
    <>
      <Phase start={134.91} end={146.5} s={s}>
        <SceneHeader kicker="CHAPTER 08 • LOOKING AHEAD" title="WHAT COMES NEXT?" accent={C.yellow} width={1260} size={84} sub="Three things will be essential going forward." />
        <div style={{position: "absolute", left: 0, top: 300, width: 1284, display: "flex", gap: 36}}>
          {pillars.map((p) => (
            <Rise key={p.n} at={p.at} s={s} style={{position: "relative", width: 404, height: 286, boxSizing: "border-box", padding: "20px 22px", background: p.bg, color: p.fg, border: `4px solid ${C.ink}`, boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
              <div style={{font: `900 72px/0.9 ${TITLE_FONT}`, color: p.sub, opacity: 0.9}}>{p.n}</div>
              <div style={{marginTop: 12, font: `900 35px/1.0 ${TITLE_FONT}`, letterSpacing: 0.3}}>{p.title}</div>
              <div style={{marginTop: 12, font: "700 20px/1.3 Georgia, serif"}}>{p.line}</div>
            </Rise>
          ))}
        </div>
        <Rise at={144.2} s={s} style={{position: "absolute", left: 0, top: 610, width: 1284, height: 92, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 28px", background: "white", border: `4px solid ${C.ink}`, borderLeft: `18px solid ${C.blue}`, boxShadow: "9px 10px 0 rgba(17,17,22,.16)"}}>
          <div style={{font: "900 32px/1.1 Georgia, serif", color: C.ink}}>A commitment to preserving animation history will be essential.</div>
        </Rise>
      </Phase>

      <Phase start={146.5} end={154.93} s={s}>
        <SceneHeader kicker="CHAPTER 08 • THE OPPORTUNITY" title="MORE THAN NOSTALGIA" accent={C.cyan} width={1260} size={80} sub="MeTV Toons could become a recognizable destination for classic animation." />
        <div style={{position: "absolute", left: 0, top: 300, width: 1284, height: 288, overflow: "hidden", border: `4px solid ${C.ink}`, boxSizing: "border-box", boxShadow: "9px 10px 0 rgba(17,17,22,.2)"}}>
          <Img src={img("wichita-aerial.jpg")} style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />
          <div style={{position: "absolute", inset: 0, background: "rgba(11,29,73,.78)"}} />
          <div style={{position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 34px"}}>
            <div style={{maxWidth: 1200}}>
              <Rise at={147.1} s={s}>
                <div style={{font: "900 16px Arial, Helvetica, sans-serif", letterSpacing: 2, color: C.cyan}}>THE OPPORTUNITY</div>
                <div style={{marginTop: 8, font: `900 51px/1.02 ${TITLE_FONT}`, color: "white", letterSpacing: 0.3, whiteSpace: "nowrap"}}>ONE OF TELEVISION&apos;S MOST RECOGNIZABLE DESTINATIONS</div>
                <div style={{marginTop: 6, font: "900 36px/1.1 Georgia, serif", color: C.yellow}}>for classic animation.</div>
              </Rise>
            </div>
          </div>
        </div>
        <Rise at={150.6} s={s} style={{position: "absolute", left: 0, top: 618, width: 1284, height: 96, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 28px", background: C.ink, border: `4px solid ${C.ink}`, boxShadow: `10px 11px 0 ${C.yellow}`}}>
          <div style={{font: `900 42px/1 ${TITLE_FONT}`, color: C.yellow, letterSpacing: 0.5}}>BUT ITS FUTURE DEPENDS ON MORE THAN NOSTALGIA.</div>
        </Rise>
      </Phase>

      <Phase start={154.93} end={160.35} s={s}>
        <SceneHeader kicker="CHAPTER 08 • LOOKING AHEAD" title="FOR EVERY GENERATION" accent={C.yellow} width={1260} size={82} sub="Can the network make these cartoons accessible to generations both young and old?" />
        <PhotoCard name="old-tv-set.jpg" x={0} y={316} w={610} h={386} rot={-1.5} caption="Young viewers discovering the classics" s={s} appearAt={155.2} />
        <PhotoCard name="rca-tv-1946.jpg" x={674} y={316} w={610} h={386} rot={1.5} caption="Lifelong fans revisiting favorites" s={s} appearAt={156.1} />
      </Phase>

      <Phase start={160.35} end={165.6} s={s}>
        <SceneHeader kicker="CHAPTER 08 • THE FINAL QUESTION" title="THE LAST GREAT HOME?" accent={C.yellow} width={1260} size={86} />
        <Rise at={160.9} s={s} style={{position: "absolute", left: 0, top: 286, width: 1284, height: 430, overflow: "hidden", border: `4px solid ${C.ink}`, boxSizing: "border-box", boxShadow: "12px 13px 0 rgba(17,17,22,.24)"}}>
          <Img src={img("movie-palace.jpg")} style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover"}} />
          <div style={{position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(11,29,73,.96) 0%, rgba(11,29,73,.86) 55%, rgba(11,29,73,.55) 100%)"}} />
          <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 60px", textAlign: "center"}}>
            <div style={{font: "900 30px Arial, Helvetica, sans-serif", letterSpacing: 2, color: C.cyan}}>SO, WILL MeTV TOONS BECOME...</div>
            <div style={{marginTop: 12, font: "900 54px/1.14 Georgia, 'Times New Roman', serif", color: "white"}}>The last great home for classic cartoons?</div>
            <Rise at={163.3} s={s} from={14} style={{marginTop: 26}}>
              <div style={{display: "inline-block", padding: "10px 24px", border: `5px solid ${C.yellow}`, color: C.yellow, font: `900 56px/1 ${TITLE_FONT}`, letterSpacing: 0.8, transform: "rotate(-2deg)", background: "rgba(17,17,22,.72)"}}>ONLY TIME WILL TELL.</div>
            </Rise>
          </div>
        </Rise>
      </Phase>
    </>
  );
}

/* ---------------------------------- HOOK ---------------------------------- */

export function Hook() {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fadeOut = interpolate(t, [4.78, 5.05], [1, 0], CLAMP);
  if (t > 5.06) return null;
  const bells = [
    {x: 470, y: 130, size: 210, at: 0.12, rot: -12, label: "DING!"},
    {x: 900, y: 88, size: 250, at: 0.44, rot: 8, label: "DING!"},
    {x: 1330, y: 140, size: 210, at: 0.76, rot: 14, label: "DING!"},
  ];
  const headP = pop(frame, 1.32);
  const chipP = easeOut(t, 3.4, 0.5);
  return (
    <div style={{position: "absolute", zIndex: 22, left: 0, top: 88, width: 1920, height: 936, overflow: "hidden", opacity: fadeOut, background: "radial-gradient(circle at 50% 42%, #142a6e 0%, #0b1d49 52%, #070f27 100%)"}}>
      <div style={{position: "absolute", inset: -200, background: "repeating-conic-gradient(from 0deg at 50% 46%, rgba(110,216,255,.08) 0deg 8deg, transparent 8deg 20deg)", transform: `rotate(${t * 7}deg)`}} />
      {bells.map((b, i) => {
        const p = pop(frame, b.at);
        const wiggle = t > b.at ? Math.sin((t - b.at) * 26) * 14 * Math.exp(-(t - b.at) * 2.2) : 0;
        return (
          <div key={i} style={{position: "absolute", left: b.x, top: b.y, opacity: p, transform: `scale(${0.4 + 0.6 * p})`}}>
            <Bell size={b.size} rot={b.rot + wiggle} />
            <div style={{position: "absolute", left: b.size * 0.58, top: 0, padding: "5px 12px", background: C.yellow, color: C.ink, border: `4px solid ${C.ink}`, font: `900 34px/1 ${TITLE_FONT}`, transform: `rotate(${i === 1 ? 9 : -7}deg)`, boxShadow: "5px 5px 0 rgba(17,17,22,.6)"}}>{b.label}</div>
          </div>
        );
      })}
      <div style={{position: "absolute", left: 0, right: 0, top: 352, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, headP), transform: `scale(${0.72 + 0.28 * headP})`}}>
        <div style={{font: "900 58px Arial Black, Arial, sans-serif", color: C.cyan, letterSpacing: 4, textShadow: "4px 4px 0 #071230"}}>IT&apos;S</div>
        <div style={{marginTop: 4, font: `900 168px/0.9 ${TITLE_FONT}`, color: "white", letterSpacing: 1, textShadow: `9px 9px 0 ${C.blue}, 14px 14px 0 rgba(0,0,0,.35)`}}>TRACE THE RATER</div>
        <div style={{marginTop: 14, display: "flex", alignItems: "center", gap: 18}}>
          <div style={{padding: "8px 28px 12px", background: C.yellow, color: C.ink, border: `6px solid ${C.ink}`, font: `900 104px/0.9 ${TITLE_FONT}`, transform: "rotate(-1.6deg)", boxShadow: "8px 9px 0 rgba(0,0,0,.4)"}}>TIME!</div>
          <div style={{color: "white", font: "900 25px Arial, Helvetica, sans-serif", letterSpacing: 2.4, textAlign: "left"}}>A NEW<br />JOURNALISM<br />REVIEW</div>
        </div>
      </div>
      <div style={{position: "absolute", left: 0, right: 0, top: 726, display: "flex", justifyContent: "center", opacity: chipP, transform: `translateY(${(1 - chipP) * 20}px)`}}>
        <div style={{padding: "13px 26px", background: "rgba(247,245,239,.97)", color: C.ink, border: `4px solid ${C.ink}`, boxShadow: `9px 10px 0 ${C.yellow}`, font: "900 31px Arial, Helvetica, sans-serif", letterSpacing: 1}}>
          MeTV TOONS: THE LAST GREAT HOME FOR CLASSIC CARTOONS?
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- OUTRO ---------------------------------- */

export function Outro({s}) {
  const frame = useCurrentFrame();
  const t = s + frame / FPS;
  return (
    <>
      <Phase start={165.6} end={170.4} s={s}>
        <div style={{position: "absolute", zIndex: 25, left: 0, top: 88, width: 1920, height: 936, overflow: "hidden", background: "radial-gradient(circle at 50% 42%, #142a6e 0%, #0b1d49 54%, #070f27 100%)"}}>
          <div style={{position: "absolute", left: 120, top: 110, opacity: 0.9}}><Bell size={150} rot={-14} /></div>
          <div style={{position: "absolute", right: 120, bottom: 80, opacity: 0.9}}><Bell size={150} rot={12} /></div>
          <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center"}}>
            <Rise at={165.75} s={s}>
              <div style={{display: "inline-block", padding: "9px 20px", background: C.yellow, color: C.ink, font: "900 22px Arial, Helvetica, sans-serif", letterSpacing: 2.2}}>THE QUESTION IS YOURS</div>
            </Rise>
            <Rise at={166.0} s={s} from={36}>
              <div style={{marginTop: 18, font: `900 172px/0.9 ${TITLE_FONT}`, color: C.yellow, textShadow: `9px 9px 0 ${C.blue}, 15px 15px 0 rgba(0,0,0,.35)`}}>WHAT DO<br />YOU THINK?</div>
            </Rise>
            <Rise at={166.9} s={s} from={18}>
              <div style={{marginTop: 26, color: "white", font: "900 40px/1.25 Georgia, 'Times New Roman', serif"}}>Which cartoons deserve a permanent home on television?</div>
            </Rise>
            <Rise at={170.05} s={s} from={14}>
              <div style={{marginTop: 20, color: C.cyan, font: "900 26px Arial, Helvetica, sans-serif", letterSpacing: 2}}>LET US KNOW IN THE COMMENTS</div>
            </Rise>
          </div>
        </div>
      </Phase>
      <Phase start={170.4} end={AUDIO_SECONDS + 0.01} s={s}>
        <div style={{position: "absolute", zIndex: 25, left: 0, top: 88, width: 1920, height: 936, overflow: "hidden", background: "radial-gradient(circle at 50% 46%, #142a6e 0%, #0b1d49 54%, #070f27 100%)"}}>
          <div style={{position: "absolute", left: 110, top: 620, opacity: 0.85}}><Bell size={140} rot={-12} /></div>
          <div style={{position: "absolute", right: 110, top: 120, opacity: 0.85}}><Bell size={140} rot={14} /></div>
          <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center"}}>
            <Rise at={170.5} s={s} from={18}>
              <div style={{display: "inline-block", background: "white", padding: "10px 22px", borderRadius: 6, boxShadow: "0 14px 34px rgba(0,0,0,.4)"}}>
                <Img src={staticFile("trace-the-rater-logo.png")} style={{height: 132, objectFit: "contain", display: "block"}} />
              </div>
            </Rise>
            <Rise at={170.85} s={s} from={14}>
              <div style={{marginTop: 20, color: C.yellow, font: "900 32px Arial, Helvetica, sans-serif", letterSpacing: 3}}>LET US KNOW IN THE COMMENTS</div>
            </Rise>
            <Rise at={174.2} s={s} from={30}>
              <div style={{marginTop: 22, font: `900 126px/0.95 ${TITLE_FONT}`, color: "white", letterSpacing: 1, textShadow: `8px 8px 0 ${C.blue}`}}>THIS HAS BEEN TRACE THE RATER</div>
            </Rise>
            <div style={{marginTop: 30, display: "flex", gap: 16}}>
              {[
                {label: "LIKE", at: 174.9, bg: C.blue, fg: "white"},
                {label: "SUBSCRIBE", at: 175.15, bg: C.yellow, fg: C.ink},
                {label: "COMMENT", at: 175.4, bg: C.cyan, fg: C.ink},
              ].map((b) => (
                <Rise key={b.label} at={b.at} s={s} from={12}>
                  <div style={{padding: "11px 26px", background: b.bg, color: b.fg, border: `4px solid ${C.ink}`, boxShadow: "7px 8px 0 rgba(0,0,0,.4)", font: "900 25px Arial, Helvetica, sans-serif", letterSpacing: 1.8}}>{b.label}</div>
                </Rise>
              ))}
            </div>
            <Rise at={175.8} s={s} from={10}>
              <div style={{marginTop: 26, color: "#B9C4E6", font: "800 22px Arial, Helvetica, sans-serif", letterSpacing: 1.2}}>tracetherater.github.io • Media &amp; Lifestyle Journalism</div>
            </Rise>
          </div>
        </div>
      </Phase>
    </>
  );
}

/* ---------------------------------- END SLATE ---------------------------------- */

const CREDITS = [
  "Warnors Theatre movie-palace ceiling — David Prasad, CC BY-SA 2.0",
  "Television remote control — espensorvik, CC BY 2.0",
  "RCA 630TS television receiver (1946) — Marcin Wichary, CC BY 2.0",
  "Old TV set — tomislav medak, CC BY 2.0",
  "Wichita skyline + aerial view — Quintin Soloviev, CC BY 4.0",
  "Chicago skyline, August 2026 — Norbert Nagel, CC BY-SA 4.0",
  "Chicago River North, 1964 — Vincent Desjardins, CC BY 2.0",
  "UHF TV antenna — Tennen-Gas, CC BY-SA 3.0",
  "Bush TV62 television set (1956) — electromechanic812291, CC BY 2.0",
  "Early 1950s television set — John Atherton, CC BY-SA 2.0",
  "Television studio control room (1958) — Yle Archives, public domain",
];

const SOURCES = [
  "MeTV Toons official Where to Watch directory and Wichita-Hutchinson market listing",
  "MeTV Toons: now airing on YouTube TV in the Seattle area (November 2026 announcement)",
  "Cord Cutters News: Nielsen primetime viewership reporting for MeTV Toons (2025)",
  "NewscastStudio: Boomerang streaming service shutdown reporting (2024)",
  "Trace The Rater: Will MeTV Toons Become the Last Great Home for Classic Cartoons? (Dec. 26, 2026)",
];

export function EndSlate() {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 18], [0, 1], CLAMP);
  return (
    <AbsoluteFill style={{zIndex: 60, background: C.paper, opacity}}>
      <div style={{position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(17,17,22,.03) 0, rgba(17,17,22,.03) 1px, transparent 1px, transparent 6px)"}} />
      <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 104, background: C.ink, borderBottom: `8px solid ${C.yellow}`, display: "flex", alignItems: "center", padding: "0 56px"}}>
        <div style={{color: C.yellow, font: `900 46px/1 ${TITLE_FONT}`, letterSpacing: 1.2}}>SOURCES &amp; IMAGE CREDITS</div>
        <div style={{marginLeft: "auto", display: "flex", alignItems: "center", gap: 16}}>
          <div style={{color: "white", font: "900 15px Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>TRACE THE RATER • MeTV TOONS REVIEW</div>
          <Img src={staticFile("trace-the-rater-logo.png")} style={{height: 54, objectFit: "contain", background: "white", padding: "4px 8px", boxSizing: "border-box", borderRadius: 4}} />
        </div>
      </div>

      <div style={{position: "absolute", left: 56, top: 138, width: 610}}>
        <div style={{display: "inline-block", padding: "6px 12px", background: C.blue, color: "white", font: "900 17px Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>REPORTING &amp; SOURCES</div>
        {SOURCES.map((src, i) => (
          <div key={i} style={{display: "flex", marginTop: 17, font: "700 21px/1.32 Georgia, 'Times New Roman', serif", color: C.ink}}>
            <span style={{color: C.blue, font: "900 20px Arial, Helvetica, sans-serif", marginRight: 12}}>{String(i + 1).padStart(2, "0")}</span>
            <span>{src}</span>
          </div>
        ))}
        <div style={{marginTop: 26, padding: "14px 16px", background: C.ink, color: "white", borderLeft: `10px solid ${C.yellow}`, font: "800 18px/1.4 Arial, Helvetica, sans-serif"}}>
          Image links, license URLs, and attribution are recorded in asset-manifest.json and README.md.
        </div>
      </div>

      <div style={{position: "absolute", left: 716, top: 138, width: 1148}}>
        <div style={{display: "inline-block", padding: "6px 12px", background: C.ink, color: C.yellow, font: "900 17px Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>IMAGES • CONTEXTUAL PHOTOGRAPHS FROM WIKIMEDIA COMMONS</div>
        <div style={{marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 30, rowGap: 15}}>
          {CREDITS.map((credit, i) => (
            <div key={i} style={{display: "flex", font: "700 18px/1.3 Arial, Helvetica, sans-serif", color: C.slate}}>
              <span style={{color: C.red, fontWeight: 900, marginRight: 9}}>■</span>
              <span>{credit}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{position: "absolute", left: 56, right: 56, bottom: 44, padding: "18px 24px", boxSizing: "border-box", background: C.mist, border: `3px solid ${C.ink}`, boxShadow: "8px 9px 0 rgba(17,17,22,.14)", color: C.ink, font: "700 18px/1.42 Arial, Helvetica, sans-serif"}}>
        These are contextual editorial photographs, not network footage, promotional artwork, or cartoon characters. MeTV Toons is named in plain text, without a network logo. This review is not affiliated with or endorsed by Weigel Broadcasting. Captions are timed from the supplied narration. Review all rights and credits before publishing.
      </div>
    </AbsoluteFill>
  );
}
