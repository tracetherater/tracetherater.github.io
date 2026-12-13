import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";

const C = {
  ink: "#071426",
  midnight: "#06101e",
  blue: "#0878dc",
  ice: "#c5eaff",
  yellow: "#ffd84d",
  white: "#fffaf0",
  red: "#e95656",
  green: "#5ecaa6",
};

const snow = Array.from({length: 48}, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  top: `${(index * 71 + 9) % 100}%`,
  size: 2 + (index % 4),
  opacity: 0.22 + (index % 5) * 0.09,
}));

function WinterTelevision() {
  return (
    <svg
      viewBox="0 0 540 500"
      style={{position: "absolute", right: 12, top: 132, width: 530, height: 490}}
      role="img"
      aria-label="Original illustration of a vintage television showing a snowy forest"
    >
      <defs>
        <linearGradient id="tv-screen" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#0d6ca8" />
          <stop offset="1" stopColor="#071c35" />
        </linearGradient>
        <linearGradient id="tv-case" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f4e9d1" />
          <stop offset="1" stopColor="#b6c8d0" />
        </linearGradient>
        <filter id="tv-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="20" stdDeviation="13" floodColor="#000" floodOpacity=".42" />
        </filter>
      </defs>
      <g transform="rotate(3 270 270)" filter="url(#tv-shadow)">
        <path d="M92 96 53 35M405 103l52-58" fill="none" stroke="#d8e6e8" strokeWidth="8" strokeLinecap="round" />
        <rect x="38" y="91" width="458" height="321" rx="45" fill="url(#tv-case)" stroke={C.white} strokeWidth="10" />
        <rect x="62" y="114" width="335" height="275" rx="34" fill={C.ink} stroke="#9eafb8" strokeWidth="8" />
        <rect x="78" y="130" width="303" height="244" rx="24" fill="url(#tv-screen)" />
        <circle cx="305" cy="188" r="31" fill={C.yellow} opacity=".92" />
        <path d="M78 310 176 211l68 73 59-57 78 79v68H78z" fill="#204e69" />
        <path d="M78 333q82-38 153 0t150 0v41H78z" fill="#eaf7ff" />
        <path d="m140 310 36-72 36 72zm105 11 30-58 30 58z" fill="#287b70" stroke="#d5f1e7" strokeWidth="4" />
        <path d="M176 306v21m99-8v22" stroke="#80543f" strokeWidth="9" />
        <path d="M157 275h38m-19-19v37M261 292h29m-14-14v28" stroke={C.yellow} strokeWidth="4" strokeLinecap="round" />
        <circle cx="430" cy="181" r="24" fill="#23394a" stroke="#f8f2df" strokeWidth="7" />
        <circle cx="430" cy="254" r="15" fill="#23394a" stroke="#f8f2df" strokeWidth="6" />
        <circle cx="430" cy="303" r="15" fill="#23394a" stroke="#f8f2df" strokeWidth="6" />
        <path d="M140 412v21m252-21v21" stroke="#d9e3dd" strokeWidth="17" strokeLinecap="round" />
        <path d="M113 441h77m168 0h77" stroke="#a9b9be" strokeWidth="12" strokeLinecap="round" />
      </g>
      <path d="m480 69 11 24 26 3-20 17 6 25-23-14-22 14 6-25-20-17 26-3z" fill={C.yellow} stroke={C.ink} strokeWidth="5" />
      <circle cx="89" cy="59" r="12" fill={C.red} stroke={C.white} strokeWidth="4" />
      <circle cx="466" cy="398" r="10" fill={C.green} stroke={C.white} strokeWidth="4" />
    </svg>
  );
}

export function ChristmasThumbnail() {
  return (
    <AbsoluteFill style={{
      overflow: "hidden",
      background: `radial-gradient(ellipse at 82% 47%, #11466f 0%, ${C.ink} 53%, ${C.midnight} 100%)`,
      fontFamily: "Arial, Helvetica, sans-serif",
    }}>
      <div style={{position: "absolute", inset: 0, background: "linear-gradient(112deg,rgba(8,120,220,.2),transparent 52%,rgba(94,202,166,.12))"}} />
      <div style={{position: "absolute", inset: 15, border: `3px solid ${C.yellow}`, boxShadow: "0 0 0 7px rgba(4,13,25,.5)"}} />

      <svg viewBox="0 0 1280 720" style={{position: "absolute", inset: 0, width: "100%", height: "100%"}} aria-hidden="true">
        <path d="M0 148 Q260 116 520 150 T1030 125 T1280 146" fill="none" stroke="#d5eaf2" strokeWidth="3" opacity=".58" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((index) => {
          const x = 25 + index * 77;
          const y = 144 + Math.sin(index * 0.9) * 11;
          const colors = [C.red, C.yellow, C.green, C.blue];
          return <g key={index}>
            <path d={`M${x} ${y - 6}v14`} stroke="#b8c5c6" strokeWidth="3" />
            <circle cx={x} cy={y + 16} r="7" fill={colors[index % colors.length]} stroke={C.white} strokeWidth="2" />
          </g>;
        })}
        <path d="M0 648q120-70 240 0t240 0 240 0 240 0 320 0v72H0z" fill="#0b2943" opacity=".8" />
      </svg>

      {snow.map((flake, index) => (
        <span key={index} style={{
          position: "absolute",
          left: flake.left,
          top: flake.top,
          width: flake.size,
          height: flake.size,
          borderRadius: "50%",
          background: C.white,
          opacity: flake.opacity,
        }} />
      ))}

      <div style={{
        position: "absolute", top: 38, left: 48, width: 228, height: 96,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "8px 12px", background: C.white, border: `3px solid ${C.yellow}`,
        boxShadow: `7px 7px 0 ${C.blue}`,
      }}>
        <Img src={staticFile("trace-the-rater-logo.png")} style={{width: "100%", height: "100%", objectFit: "contain"}} />
      </div>

      <div style={{
        position: "absolute", top: 54, right: 54, padding: "11px 16px",
        color: C.yellow, background: "rgba(7,20,38,.85)", border: `2px solid ${C.yellow}`,
        font: "900 15px/1 Arial, sans-serif", letterSpacing: 2,
      }}>
        TRACE THE RATER
      </div>

      <div style={{position: "absolute", left: 58, top: 194, width: 738}}>
        <div style={{
          display: "inline-flex", padding: "9px 13px", color: C.white,
          background: C.red, border: `2px solid ${C.ink}`, boxShadow: `5px 5px 0 ${C.yellow}`,
          font: "900 14px/1 Arial, sans-serif", letterSpacing: 2,
        }}>
          THE HOLIDAY MAGIC THAT NEVER GETS OLD
        </div>
        <div style={{
          marginTop: 24, color: C.white,
          font: "900 78px/.92 Impact, 'Arial Narrow', sans-serif",
          letterSpacing: 1, textShadow: `4px 5px 0 ${C.blue}`,
        }}>
          CARTOON
        </div>
        <div style={{
          marginTop: 1, color: C.yellow,
          font: "900 98px/.94 Impact, 'Arial Narrow', sans-serif",
          letterSpacing: -1, textShadow: `5px 6px 0 ${C.red}`,
        }}>
          CHRISTMAS
        </div>
        <div style={{
          marginTop: 0, color: C.white,
          font: "900 91px/.93 Impact, 'Arial Narrow', sans-serif",
          letterSpacing: 1, textShadow: `4px 5px 0 ${C.blue}`,
        }}>
          SPECIALS
        </div>
        <div style={{display: "flex", alignItems: "center", gap: 14, marginTop: 25}}>
          <div style={{width: 105, height: 8, background: C.yellow, border: `1px solid ${C.white}`}} />
          <div style={{color: C.ice, font: "800 18px/1.1 Arial, sans-serif", letterSpacing: 1.8}}>
            CLASSICS • NOSTALGIA • CHRISTMAS
          </div>
        </div>
      </div>

      <WinterTelevision />

      <div style={{
        position: "absolute", right: 50, bottom: 38, padding: "10px 14px",
        color: C.ink, background: C.yellow, border: `3px solid ${C.ink}`,
        boxShadow: `5px 5px 0 ${C.red}`, font: "900 14px/1 Arial, sans-serif", letterSpacing: 1.5,
      }}>
        1965 → TODAY
      </div>
    </AbsoluteFill>
  );
}
