import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";

export const BoomerangThumbnail = () => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      background: "radial-gradient(ellipse at 70% 38%, #304e7e 0%, #101a35 64%, #091126 100%)",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div
      style={{
        position: "absolute",
        width: 650,
        height: 650,
        right: -245,
        top: -245,
        border: "3px solid rgba(88,214,209,.68)",
        borderRadius: "50%",
      }}
    />
    <div
      style={{
        position: "absolute",
        width: 470,
        height: 470,
        left: -205,
        bottom: -255,
        border: "3px solid rgba(255,209,102,.6)",
        borderRadius: "50%",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 46,
        padding: 8,
        borderRadius: 8,
        background: "#fff8e9",
        boxShadow: "7px 7px 0 #ff6f61",
      }}
    >
      <Img src={staticFile("trace-logo-horizontal.png")} style={{width: 190, height: 88, objectFit: "contain"}} />
    </div>
    <div style={{position: "absolute", left: 74, top: 210, color: "#58d6d1", fontSize: 27, fontWeight: 900, letterSpacing: 5}}>
      A REPORTED 2027 PROGRAMMING SHIFT
    </div>
    <div style={{position: "absolute", left: 68, top: 282, color: "#fff8e9", fontSize: 100, fontWeight: 950, letterSpacing: -4, lineHeight: 0.98, textShadow: "0 8px 25px rgba(0,0,0,.34)"}}>
      BOOMERANG
    </div>
    <div style={{position: "absolute", left: 76, top: 415, width: 900, color: "#ffd166", fontSize: 76, fontWeight: 950, letterSpacing: -2, lineHeight: 1.05}}>
      LOSING ITS<br />CLASSICS?!
    </div>
    <div
      style={{
        position: "absolute",
        right: 76,
        top: 264,
        width: 390,
        height: 350,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 18,
        padding: 25,
        border: "7px solid #fff8e9",
        borderRadius: 34,
        background: "#080f20",
        boxShadow: "13px 13px 0 #ff6f61",
      }}
    >
      <div style={{padding: "17px 12px", color: "#fff8e9", background: "#16294b", border: "2px solid #ffd166", borderRadius: 12, fontSize: 31, fontWeight: 900, textAlign: "center"}}>
        SCOOBY-DOO
      </div>
      <div style={{padding: "17px 12px", color: "#fff8e9", background: "#16294b", border: "2px solid #58d6d1", borderRadius: 12, fontSize: 31, fontWeight: 900, textAlign: "center"}}>
        TOM AND JERRY
      </div>
      <div style={{padding: "17px 12px", color: "#fff8e9", background: "#16294b", border: "2px solid #b69aff", borderRadius: 12, fontSize: 31, fontWeight: 900, textAlign: "center"}}>
        LOONEY TUNES
      </div>
    </div>
    <div style={{position: "absolute", left: 78, bottom: 48, color: "#bdc9dc", fontSize: 22, fontWeight: 850, letterSpacing: 3}}>
      TRACE THE RATER · MEDIA &amp; LIFESTYLE JOURNALISM
    </div>
  </AbsoluteFill>
);
