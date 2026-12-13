import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";

const INK = "#101016";
const PAPER = "#F4F0E3";
const BLUE = "#1423FF";
const YELLOW = "#FFE800";
const RED = "#DB342F";

export function WeigelThumbnail() {
  return (
    <AbsoluteFill style={{overflow: "hidden", background: INK, fontFamily: "Arial, sans-serif"}}>
      <Img
        src={staticFile("images/tv-set-1956.jpg")}
        style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "58% 50%", filter: "saturate(.88) contrast(1.05)"}}
      />
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(13,13,20,.98) 0%, rgba(13,13,20,.96) 34%, rgba(13,13,20,.63) 54%, rgba(13,13,20,.10) 100%)"}} />
      <div style={{position: "absolute", inset: 18, border: `3px solid ${YELLOW}`, boxShadow: "0 0 0 8px rgba(16,16,22,.55)"}} />

      <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 94, display: "flex", alignItems: "center", padding: "0 36px", background: INK, borderBottom: `8px solid ${YELLOW}`}}>
        <Img
          src={staticFile("trace-the-rater-logo.png")}
          style={{width: 186, height: 74, objectFit: "contain", padding: "5px 8px", boxSizing: "border-box", background: "white"}}
        />
        <div style={{marginLeft: 21, color: "white", font: "900 17px/1.1 Arial, sans-serif", letterSpacing: 1.3}}>
          TRACE THE RATER
          <div style={{marginTop: 6, color: "#D6D3C9", font: "800 10px Arial, sans-serif", letterSpacing: 1.6}}>MEDIA &amp; LIFESTYLE JOURNALISM</div>
        </div>
        <div style={{marginLeft: "auto", padding: "10px 14px", color: YELLOW, border: `2px solid ${YELLOW}`, font: "900 13px Arial, sans-serif", letterSpacing: 1.5}}>
          WEIGEL BROADCASTING
        </div>
      </div>

      <div style={{position: "absolute", left: 56, top: 142, width: 590}}>
        <div style={{display: "inline-flex", alignItems: "center", gap: 9, padding: "9px 13px", color: "white", background: RED, border: `2px solid ${INK}`, boxShadow: `5px 5px 0 ${YELLOW}`, font: "900 13px Arial, sans-serif", letterSpacing: 1.5}}>
          THE CLASSIC TV PLAYBOOK
        </div>
        <div style={{marginTop: 26, color: PAPER, font: "900 88px/.88 Impact, 'Arial Narrow', sans-serif", letterSpacing: -1, textShadow: `4px 5px 0 ${BLUE}`}}>
          CLASSIC TV
        </div>
        <div style={{marginTop: 7, color: YELLOW, font: "900 91px/.9 Impact, 'Arial Narrow', sans-serif", letterSpacing: -1, textShadow: `5px 5px 0 ${RED}`}}>
          ISN'T DEAD!
        </div>
        <div style={{width: 510, height: 10, marginTop: 21, background: BLUE, border: `2px solid ${PAPER}`}} />
        <div style={{marginTop: 17, color: "white", font: "700 24px/1.2 Georgia, serif", textShadow: "1px 2px 3px rgba(0,0,0,.7)"}}>
          How Weigel built a home for generations of television.
        </div>
        <div style={{display: "inline-flex", alignItems: "center", marginTop: 25, padding: "11px 16px", color: INK, background: YELLOW, border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${BLUE}`, font: "900 15px Arial, sans-serif", letterSpacing: 1}}>
          METV TOONS • WICHITA WANTS ACCESS
        </div>
      </div>

      <div style={{position: "absolute", right: 60, top: 143, width: 280, padding: "14px 16px", transform: "rotate(3deg)", color: INK, background: PAPER, border: `4px solid ${INK}`, boxShadow: `8px 9px 0 ${BLUE}`}}>
        <div style={{color: BLUE, font: "900 12px Arial, sans-serif", letterSpacing: 1.6}}>FROM CHICAGO TO NATIONWIDE</div>
        <div style={{display: "flex", alignItems: "baseline", gap: 10, marginTop: 5}}>
          <span style={{color: RED, font: "900 57px/.9 Impact, sans-serif"}}>1964</span>
          <span style={{font: "900 13px Arial, sans-serif"}}>LOCAL ROOTS<br />NATIONAL NETWORKS</span>
        </div>
      </div>

      <div style={{position: "absolute", right: 63, bottom: 116, width: 300, padding: "15px 16px 14px", transform: "rotate(-2deg)", color: "white", background: INK, border: `4px solid ${YELLOW}`, boxShadow: `8px 8px 0 ${RED}`}}>
        <div style={{color: YELLOW, font: "900 12px Arial, sans-serif", letterSpacing: 1.4}}>ONE COMPANY • MANY DESTINATIONS</div>
        <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 7, marginTop: 10}}>
          {["MeTV", "Movies!", "WEST", "H&I", "Toons"].map((item, index) => (
            <span key={item} style={{padding: "6px 4px", color: index % 2 === 0 ? INK : "white", background: index % 2 === 0 ? YELLOW : BLUE, border: "1px solid white", textAlign: "center", font: "900 12px Arial, sans-serif"}}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div style={{position: "absolute", right: 25, bottom: 27, maxWidth: 610, padding: "5px 8px", color: "white", background: "rgba(16,16,22,.88)", font: "700 10px Arial, sans-serif"}}>
        Photo: Bush TV62 (1956), electromechanic812291 • CC BY 2.0
      </div>
      <div style={{position: "absolute", left: 35, bottom: 27, color: YELLOW, font: "900 11px Arial, sans-serif", letterSpacing: 1.2}}>
        TRACE THE RATER • MEDIA &amp; LIFESTYLE
      </div>
    </AbsoluteFill>
  );
}
