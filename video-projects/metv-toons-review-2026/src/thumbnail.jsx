import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {Bell} from "./ui";

const INK = "#111116";
const PAPER = "#F7F5EF";
const BLUE = "#1423FF";
const YELLOW = "#FFE800";
const RED = "#DB342F";
const CYAN = "#6ED8FF";

const IMPACT = "Impact, 'Arial Narrow', 'Arial Black', sans-serif";

export function MetvToonsThumbnail() {
  return (
    <AbsoluteFill style={{overflow: "hidden", background: "radial-gradient(circle at 40% 46%, #16307a 0%, #0b1d49 54%, #070f27 100%)", fontFamily: "Arial, Helvetica, sans-serif"}}>
      <div style={{position: "absolute", inset: -240, background: "repeating-conic-gradient(from 0deg at 45% 50%, rgba(110,216,255,.085) 0deg 8deg, transparent 8deg 20deg)"}} />
      <div style={{position: "absolute", inset: 18, border: `3px solid ${YELLOW}`, boxShadow: "0 0 0 8px rgba(7,15,39,.6)"}} />

      {/* Photo card */}
      <div style={{position: "absolute", left: 690, top: 156, width: 532, height: 388, transform: "rotate(2.2deg)", zIndex: 4}}>
        <div style={{position: "absolute", inset: 0, background: "white", border: "9px solid white", boxSizing: "content-box", boxShadow: `13px 15px 0 rgba(20,35,255,.6), 0 22px 40px rgba(0,0,0,.4)`, overflow: "hidden"}}>
          <Img
            src={staticFile("images/tv-set-early-1950s.jpg")}
            style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "44% 30%", filter: "contrast(1.06) saturate(.9)"}}
          />
        </div>
      </div>

      {/* Bell accent */}
      <div style={{position: "absolute", left: 1126, top: 104, zIndex: 6, transform: "rotate(13deg)"}}>
        <Bell size={118} color={YELLOW} />
      </div>

      {/* Stamp over the photo */}
      <div style={{position: "absolute", left: 626, top: 462, zIndex: 8, padding: "9px 18px", background: YELLOW, color: INK, border: `5px solid ${INK}`, boxShadow: `8px 9px 0 ${RED}`, transform: "rotate(-6deg)", font: `900 40px/1 ${IMPACT}`, letterSpacing: 0.6}}>
        CAN EVERYONE WATCH?
      </div>

      {/* Left column */}
      <div style={{position: "absolute", left: 54, top: 128, width: 620, zIndex: 9}}>
        <div style={{display: "inline-flex", padding: "8px 13px", background: RED, color: "white", border: `2px solid ${INK}`, boxShadow: `5px 5px 0 ${YELLOW}`, font: "900 14px/1 Arial, Helvetica, sans-serif", letterSpacing: 1.6}}>
          THE FUTURE OF CLASSIC CARTOONS
        </div>
        <div style={{marginTop: 22, color: "white", font: `900 102px/0.92 ${IMPACT}`, letterSpacing: 0.4, textShadow: `6px 6px 0 ${BLUE}`}}>
          MeTV TOONS
        </div>
        <div style={{marginTop: 4, color: YELLOW, font: `900 116px/0.9 ${IMPACT}`, letterSpacing: 0.4, textShadow: `6px 6px 0 ${RED}`}}>
          LAST GREAT
        </div>
        <div style={{marginTop: 2, color: CYAN, font: `900 124px/0.9 ${IMPACT}`, letterSpacing: 0.4, textShadow: `6px 6px 0 ${BLUE}`}}>
          HOME?
        </div>
        <div style={{display: "inline-flex", alignItems: "center", marginTop: 26, padding: "11px 16px 10px", background: PAPER, color: INK, border: `3px solid ${INK}`, boxShadow: `7px 7px 0 ${BLUE}`}}>
          <span style={{color: RED, font: `900 46px/0.9 ${IMPACT}`, letterSpacing: 0.5}}>≈ 80,000</span>
          <span style={{marginLeft: 14, font: "900 15px/1.2 Arial, Helvetica, sans-serif", letterSpacing: 1.1}}>
            PRIMETIME VIEWERS
            <div style={{marginTop: 4, color: "#4A5164", font: "700 11px/1.2 Arial, Helvetica, sans-serif", letterSpacing: 0.4}}>MeTV Toons • 2025 • Nielsen via industry reporting</div>
          </span>
        </div>
      </div>

      {/* Top brand bar */}
      <div style={{position: "absolute", zIndex: 20, top: 0, left: 0, right: 0, height: 88, display: "flex", alignItems: "center", padding: "0 34px", background: INK, borderBottom: `7px solid ${YELLOW}`}}>
        <Img src={staticFile("trace-the-rater-logo.png")} style={{height: 60, objectFit: "contain", background: "white", padding: "5px 10px", boxSizing: "border-box", borderRadius: 4}} />
        <div style={{marginLeft: 18, color: "white", font: "900 19px Arial, Helvetica, sans-serif", letterSpacing: 1.4}}>
          TRACE THE RATER
          <div style={{marginTop: 5, color: "#D6D3C9", font: "800 11px Arial, Helvetica, sans-serif", letterSpacing: 2}}>MEDIA &amp; LIFESTYLE JOURNALISM</div>
        </div>
        <div style={{marginLeft: "auto", padding: "10px 14px", color: YELLOW, border: `2px solid ${YELLOW}`, font: "900 13px Arial, Helvetica, sans-serif", letterSpacing: 1.5}}>
          MeTV TOONS REVIEW
        </div>
      </div>

      {/* Footer */}
      <div style={{position: "absolute", left: 36, bottom: 30, zIndex: 20, color: YELLOW, font: "900 11px Arial, Helvetica, sans-serif", letterSpacing: 1.2}}>
        TRACE THE RATER • MEDIA &amp; LIFESTYLE
      </div>
      <div style={{position: "absolute", right: 30, bottom: 27, zIndex: 20, padding: "5px 8px", color: "white", background: "rgba(7,15,39,.88)", font: "700 10px Arial, Helvetica, sans-serif"}}>
        Photo: Early 1950s television set, John Atherton • CC BY-SA 2.0
      </div>
    </AbsoluteFill>
  );
}
