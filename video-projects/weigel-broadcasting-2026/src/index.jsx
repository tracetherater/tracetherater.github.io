import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

export const FPS = 30;
export const AUDIO_SECONDS = 140.8;
export const END_SLATE_SECONDS = 8;
export const DURATION_IN_FRAMES = Math.ceil((AUDIO_SECONDS + END_SLATE_SECONDS) * FPS);

const C = {
  ink: "#111116",
  paper: "#F7F5EF",
  blue: "#1423FF",
  yellow: "#FFE800",
  red: "#DB342F",
  cyan: "#6ED8FF",
};

const SCRIPT = [
  {id:"opening",kicker:"TRACE THE RATER • MEDIA & LIFESTYLE JOURNALISM",title:"DING DING DING!",deck:"It's Trace The Rater time!",image:"attached-01.png",accent:C.yellow,copy:"DING DING DING! It's Trace The Rater time!\n\nToday, I have an interesting television concept to pitch.\n\nWhat if Weigel Broadcasting expanded its cartoon network portfolio beyond MeTV Toons?"},
  {id:"brand",kicker:"01 • THE IDEA",title:"ONE PORTFOLIO.\nMORE WORLDS.",deck:"Distinct Weigel brands could inspire distinct animation destinations.",image:"attached-02.png",accent:C.cyan,copy:"Weigel already has several television brands with distinct identities.\n\nSo what if those brands inspired their own animation destinations?\n\nIntroducing the hypothetical Weigel Cartoon Channel Expansion!"},
  {id:"west",kicker:"HYPOTHETICAL FAN CONCEPT",title:"WEST TOONS",deck:"Western animation • Cowboy adventures • Frontier comedy",image:"attached-04.png",accent:"#C74C35",logo:"WEST",channel:"TOONS",copy:"First, WEST Toons!\n\nImagine a television destination dedicated to western animation, cowboy adventures, frontier stories, and animated western comedy."},
  {id:"hi",kicker:"HYPOTHETICAL FAN CONCEPT",title:"H&I ANIMATED",deck:"Superheroes • Action • Science fiction • Adventure",image:"attached-07.png",accent:C.cyan,logo:"H&I",channel:"ANIMATED",copy:"Next, H&I Animated!\n\nThis would be a home for animated superheroes, science-fiction adventures, action series, and imaginative worlds."},
  {id:"catchy",kicker:"HYPOTHETICAL FAN CONCEPT",title:"CATCHY CARTOONS",deck:"Animated sitcoms • Slapstick • Generational comedy",image:"attached-15.png",accent:"#FF6B8A",logo:"CATCHY",channel:"CARTOONS",copy:"Then there's Catchy Cartoons!\n\nA dedicated destination for animated sitcoms, slapstick, classic cartoon shorts, and comedy from different generations."},
  {id:"start",kicker:"HYPOTHETICAL FAN CONCEPT",title:"START TOONS",deck:"Female-led drama • Mysteries • Detective stories",image:"attached-09.png",accent:"#9F6BFF",logo:"START",channel:"TOONS",copy:"What about Start Toons?\n\nThis concept would explore female-led animated dramas, mysteries, detective adventures, and compelling character-driven storytelling."},
  {id:"story",kicker:"HYPOTHETICAL FAN CONCEPT",title:"STORY TOONS",deck:"History • Biographies • Education • Real stories",image:"attached-13.png",accent:"#54A86B",logo:"STORY",channel:"TOONS",copy:"Story Toons could bring history, biographies, educational adventures, and real-world stories into animation."},
  {id:"movies",kicker:"HYPOTHETICAL FAN CONCEPT",title:"MOVIES! ANIMATION",deck:"Feature films • Theatrical collections • TV specials",image:"attached-14.png",accent:"#FF9F43",logo:"MOVIES!",channel:"ANIMATION",copy:"Movies! Animation could focus on animated feature films, theatrical cartoon collections, and television specials."},
  {id:"dabl",kicker:"HYPOTHETICAL FAN CONCEPT",title:"DABL TOONS",deck:"Black voices • Animated comedy • Original characters",image:"attached-16.png",accent:"#2DC3C8",logo:"DABL",channel:"TOONS",copy:"And finally, Dabl Toons!\n\nA destination for animated comedy, original characters, animated sitcoms, and programming featuring Black creators, performers, and storytelling."},
  {id:"phased",kicker:"02 • THE PROGRAMMING STRATEGY",title:"START SMALL.\nTEST THE DEMAND.",deck:"Programming blocks • Digital experiments • Free streaming",image:"attached-18.png",accent:C.yellow,copy:"Now, I'm not proposing that Weigel launch seven full-time television networks overnight.\n\nThis could begin with programming blocks, digital experiments, or free streaming channels to determine what audiences actually want."},
  {id:"potential",kicker:"03 • EXPAND WITH EVIDENCE",title:"PROVE THE IDEA.\nTHEN GROW.",deck:"Licensing, audience demand, and distribution could guide expansion.",image:"attached-17.png",accent:C.red,copy:"If the concepts demonstrate enough potential, further expansion could be explored."},
  {id:"complement",kicker:"04 • PORTFOLIO DESIGN",title:"COMPLEMENT.\nDON'T DUPLICATE.",deck:"A shared family of brands can serve distinct audiences.",image:"attached-03.png",accent:C.blue,copy:"The goal would be to complement MeTV Toons rather than duplicate it.\n\nEach channel would have its own identity, programming philosophy, and audience appeal."},
  {id:"family",kicker:"05 • THE BIG VISION",title:"AN ENTIRE\nANIMATION FAMILY",deck:"More genres, more identities, more destinations.",image:"attached-08.png",accent:C.yellow,copy:"Imagine a television company where animation isn't limited to one dedicated network, but becomes an entire family of entertainment destinations!"},
  {id:"disclaimer",kicker:"HYPOTHETICAL • NOT AN ANNOUNCEMENT",title:"A FAN-CONCEPT\nPROPOSAL",deck:"No announced Weigel project • No partnership • No licensing agreement",image:"attached-01.png",accent:C.red,copy:"This is a hypothetical programming proposal from Trace The Rater, not an announced Weigel Broadcasting project.\n\nBut I think it's an interesting concept worth exploring."},
  {id:"question",kicker:"WHAT DO YOU THINK?",title:"SHOULD WEIGEL\nEXPAND?",deck:"Could animation become a broader part of the television identity?",image:"attached-18.png",accent:C.yellow,copy:"What do you think? Should Weigel Broadcasting consider expanding its cartoon channel portfolio?\n\nDING DING DING! It's Trace The Rater time!"},
];

const words = (text) => text.trim().split(/\s+/).filter(Boolean).length;
const totalWords = SCRIPT.reduce((sum, scene) => sum + words(scene.copy), 0);
let offset = 0;
const TIMELINE = SCRIPT.map((scene) => {
  const count = words(scene.copy);
  const start = offset / totalWords * AUDIO_SECONDS;
  offset += count;
  const end = offset / totalWords * AUDIO_SECONDS;
  const sentences = scene.copy.replace(/\n+/g," ").match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [scene.copy];
  const cues = [];
  let cueOffset = 0;
  sentences.forEach((sentence) => {
    const chunks = sentence.trim().split(/\s+/);
    for(let i=0;i<chunks.length;i+=8){
      const text = chunks.slice(i,i+8).join(" ");
      const wc = words(text);
      cues.push({text,start:start+(cueOffset/words(scene.copy))*(end-start),end:start+((cueOffset+wc)/words(scene.copy))*(end-start)});
      cueOffset += wc;
    }
  });
  return {...scene,start,end,cues};
});

function Caption({frame}) {
  const seconds = frame / FPS;
  const cue = TIMELINE.flatMap(s=>s.cues).find(c=>seconds>=c.start&&seconds<c.end);
  if(!cue)return null;
  const age = frame-cue.start*FPS;
  return <div style={{position:"absolute",zIndex:40,left:360,right:360,bottom:86,transform:`translateY(${interpolate(age,[0,10],[18,0],{extrapolateRight:"clamp"})}px)`,padding:"16px 24px",background:"rgba(17,17,22,.95)",borderLeft:`10px solid ${C.yellow}`,color:"white",textAlign:"center",font:"800 24px/1.22 Arial, sans-serif",boxShadow:"0 10px 30px rgba(0,0,0,.35)"}}>{cue.text}</div>;
}

function BrandHeader({scene}) {
  return <div style={{position:"absolute",zIndex:30,top:0,left:0,right:0,height:94,display:"flex",alignItems:"center",padding:"0 38px",boxSizing:"border-box",background:C.ink,borderBottom:`8px solid ${C.yellow}`}}>
    <Img src={staticFile("trace-the-rater-logo.png")} style={{width:205,height:76,objectFit:"contain",padding:"5px 9px",boxSizing:"border-box",background:"white"}}/>
    <div style={{marginLeft:24,color:"white",font:"900 19px Arial, sans-serif",letterSpacing:1.4}}>TRACE THE RATER<div style={{marginTop:5,color:"#D8D5CB",font:"800 11px Arial, sans-serif",letterSpacing:2.2}}>MEDIA &amp; LIFESTYLE JOURNALISM</div></div>
    <div style={{marginLeft:"auto",color:C.yellow,font:"900 15px Arial, sans-serif",letterSpacing:1.8}}>HYPOTHETICAL WEIGEL EXPANSION</div>
  </div>;
}

function ChannelLogo({scene,frame}) {
  const enter = spring({frame:frame-scene.start*FPS,fps:FPS,config:{damping:14,stiffness:160}});
  return <div style={{position:"absolute",zIndex:14,left:86,top:160,width:620,height:410,display:"grid",placeItems:"center",transform:`rotate(-2deg) scale(${interpolate(enter,[0,1],[.72,1])})`,background:scene.accent,border:`7px solid ${C.ink}`,boxShadow:"18px 20px 0 rgba(17,17,22,.28)",opacity:enter}}>
    <div style={{position:"absolute",inset:18,border:`3px solid rgba(255,255,255,.75)`}}/>
    <div style={{textAlign:"center",color:"white",textShadow:`5px 6px 0 ${C.ink}`}}>
      <div style={{font:"900 72px/.9 Impact, 'Arial Narrow', sans-serif",letterSpacing:-2}}>{scene.logo}</div>
      <div style={{marginTop:8,font:"900 70px/.9 Impact, 'Arial Narrow', sans-serif",letterSpacing:-1,color:C.yellow,textShadow:`5px 6px 0 ${C.ink}`}}>{scene.channel}</div>
      <div style={{marginTop:18,padding:"8px 15px",background:C.ink,color:"white",font:"900 13px Arial, sans-serif",letterSpacing:2}}>HYPOTHETICAL FAN CONCEPT</div>
    </div>
  </div>;
}

function Collage({scene,frame}) {
  const start=scene.start*FPS,end=scene.end*FPS;
  const drift=interpolate(frame,[start,end],[-25,25],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const leftImages=["attached-05.png","attached-06.png","attached-10.png","attached-11.png","attached-12.png","attached-16.png","attached-17.png"];
  const imgs=[scene.image,...leftImages].filter((v,i,a)=>a.indexOf(v)==i).slice(0,4);
  return <div style={{position:"absolute",zIndex:5,right:0,top:94,bottom:56,width:1120,overflow:"hidden",borderLeft:`8px solid ${C.ink}`}}>
    <div style={{position:"absolute",inset:-20,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,transform:`translateX(${drift*.35}px) scale(1.04)`}}>
      {imgs.map((img,i)=><div key={img} style={{overflow:"hidden",border:`5px solid ${C.ink}`,filter:i===0?"contrast(1.05)":"saturate(.92) contrast(1.03)"}}><Img src={staticFile(`images/${img}`)} style={{width:"100%",height:"100%",objectFit:"cover",transform:`scale(${1.02+Math.sin((frame+i*30)/90)*.025})`}}/></div>)}
    </div>
    <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,rgba(17,17,22,.62),transparent 38%,rgba(17,17,22,.18))"}}/>
  </div>;
}

function SceneCopy({scene,frame}) {
  const local=frame-scene.start*FPS;
  const enter=spring({frame:local,fps:FPS,config:{damping:17,stiffness:125}});
  const channel=SCRIPT.indexOf(scene)>=2&&SCRIPT.indexOf(scene)<=8;
  if(channel)return <ChannelLogo scene={scene} frame={frame}/>;
  return <div style={{position:"absolute",zIndex:15,left:92,top:155,width:720,transform:`translateX(${interpolate(enter,[0,1],[-60,0])}px)`,opacity:enter}}>
    <div style={{display:"inline-flex",padding:"10px 16px",background:C.ink,color:scene.accent,font:"900 15px Arial, sans-serif",letterSpacing:1.6,boxShadow:`7px 7px 0 ${C.blue}`}}>{scene.kicker}</div>
    <h1 style={{margin:"28px 0 18px",color:C.ink,font:"900 76px/.92 Impact, 'Arial Narrow', sans-serif",letterSpacing:-1,textTransform:"uppercase",whiteSpace:"pre-line",textShadow:"3px 4px 0 rgba(255,255,255,.8)"}}>{scene.title}</h1>
    <div style={{width:620,height:12,background:scene.accent,border:`2px solid ${C.ink}`}}/>
    <p style={{width:650,margin:"22px 0 0",color:C.ink,font:"800 25px/1.28 Georgia, serif"}}>{scene.deck}</p>
  </div>;
}

function SceneLayer({scene,frame}) {
  const seconds=frame/FPS;
  const opacity=interpolate(seconds,[scene.start-.35,scene.start+.18,scene.end-.18,scene.end+.35],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  if(seconds<scene.start-.35||seconds>scene.end+.35)return null;
  return <AbsoluteFill style={{zIndex:3,opacity}}>
    <div style={{position:"absolute",inset:94,background:C.paper}}/>
    <Collage scene={scene} frame={frame}/>
    <div style={{position:"absolute",zIndex:12,left:0,top:94,bottom:56,width:760,background:"linear-gradient(90deg,rgba(247,245,239,.99) 0%,rgba(247,245,239,.94) 78%,rgba(247,245,239,.25) 100%)"}}/>
    <SceneCopy scene={scene} frame={frame}/>
  </AbsoluteFill>;
}

function PortfolioStrip({frame}) {
  const start=TIMELINE.find(s=>s.id==="brand")?.start||0;
  if(frame/FPS<start+2||frame/FPS>start+16)return null;
  const names=["WEST TOONS","H&I ANIMATED","CATCHY CARTOONS","START TOONS","STORY TOONS","MOVIES! ANIMATION","DABL TOONS"];
  return <div style={{position:"absolute",zIndex:24,left:150,right:150,bottom:178,display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8}}>
    {names.map((name,i)=><div key={name} style={{height:76,display:"grid",placeItems:"center",padding:"6px",textAlign:"center",background:i%2?C.ink:C.yellow,color:i%2?"white":C.ink,border:`3px solid ${C.ink}`,boxShadow:"5px 5px 0 rgba(17,17,22,.2)",font:"900 13px Arial, sans-serif",letterSpacing:.5}}>{name}</div>)}
  </div>;
}

function Progress({frame}) {
  const seconds=frame/FPS;
  const progress=frame/DURATION_IN_FRAMES;
  const scene=TIMELINE.find(s=>seconds>=s.start&&seconds<s.end);
  return <div style={{position:"absolute",zIndex:50,bottom:0,left:0,right:0,height:56,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 38px",boxSizing:"border-box",background:C.ink,borderTop:`6px solid ${C.yellow}`,color:"white",font:"900 13px Arial, sans-serif",letterSpacing:1.2}}>
    <span>TRACE THE RATER • WEIGEL CARTOON EXPANSION</span>
    <span>{scene?.id==="disclaimer"?"HYPOTHETICAL FAN CONCEPT":scene?.kicker||"MEDIA PITCH"} • {Math.floor(progress*100)}%</span>
    <div style={{position:"absolute",left:0,top:-6,width:`${progress*100}%`,height:6,background:C.blue}}/>
  </div>;
}

function EndSlate({frame}) {
  if(frame/FPS<AUDIO_SECONDS)return null;
  const opacity=interpolate(frame/FPS,[AUDIO_SECONDS,AUDIO_SECONDS+.5],[0,1],{extrapolateRight:"clamp"});
  return <AbsoluteFill style={{zIndex:60,opacity,background:C.paper,padding:"112px 80px 70px",boxSizing:"border-box"}}>
    <div style={{position:"absolute",top:0,left:0,right:0,height:94,display:"flex",alignItems:"center",padding:"0 42px",background:C.ink,borderBottom:`8px solid ${C.yellow}`}}>
      <div style={{color:C.yellow,font:"900 34px Impact, sans-serif",letterSpacing:1.5}}>VISUAL SOURCES &amp; RIGHTS</div>
      <div style={{marginLeft:"auto",color:"white",font:"800 14px Arial, sans-serif"}}>TRACE THE RATER • HYPOTHETICAL PITCH</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      {[
        ["Official branding reference","Weigel Broadcasting, MeTV and MeTV Toons marks supplied by the creator for editorial reference."],
        ["Pasted reference images","18 attached visual references used as editorial and concept art inputs."],
        ["Hypothetical channels","WEST Toons, H&I Animated, Catchy Cartoons, Start Toons, Story Toons, Movies! Animation, and Dabl Toons are fan-concept designs."],
        ["Clearance note","Confirm all rights and network branding approvals before public distribution."],
      ].map((item,i)=><div key={item[0]} style={{minHeight:180,padding:"22px",boxSizing:"border-box",background:i%2?"white":"#ECE8DC",border:`3px solid ${C.ink}`,boxShadow:"7px 7px 0 rgba(17,17,22,.12)"}}><div style={{color:C.blue,font:"900 16px Arial, sans-serif",letterSpacing:1.2}}>{item[0]}</div><div style={{marginTop:15,color:C.ink,font:"700 20px/1.35 Georgia, serif"}}>{item[1]}</div></div>)}
    </div>
  </AbsoluteFill>;
}

export function WeigelBroadcasting() {
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{overflow:"hidden",background:C.paper,fontFamily:"Arial, sans-serif"}}>
    <Audio src={staticFile("narration.m4a")}/>
    <div style={{position:"absolute",inset:0,background:"repeating-linear-gradient(0deg,rgba(17,17,22,.025) 0,rgba(17,17,22,.025) 1px,transparent 1px,transparent 6px)"}}/>
    {TIMELINE.map(scene=><SceneLayer key={scene.id} scene={scene} frame={frame}/>)}
    <BrandHeader/>
    <PortfolioStrip frame={frame}/>
    <Caption frame={frame}/>
    <Progress frame={frame}/>
    <EndSlate frame={frame}/>
  </AbsoluteFill>;
}
