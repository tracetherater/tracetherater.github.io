import React from "react";
import "@fontsource/league-spartan/700.css";
import {AbsoluteFill, Img, staticFile} from "remotion";

const colors = {
  blue: "#1423FF",
  yellow: "#FFE800",
  black: "#080910",
  white: "#FAF9F4",
  muted: "#AEB5C8",
};

const labelStyle = {
  fontFamily: "League Spartan, Arial, sans-serif",
  fontWeight: 700,
  letterSpacing: 2,
};

export const CoyoteVsAcmeThumbnail = () => (
  <AbsoluteFill
    style={{
      backgroundColor: colors.black,
      color: colors.white,
      fontFamily: "League Spartan, Arial, sans-serif",
      overflow: "hidden",
    }}
  >
    <svg
      aria-hidden="true"
      width="1280"
      height="720"
      viewBox="0 0 1280 720"
      style={{position: "absolute", inset: 0}}
    >
      <defs>
        <radialGradient id="backgroundGlow" cx="73%" cy="48%" r="67%">
          <stop offset="0" stopColor="#1828FF" stopOpacity=".55" />
          <stop offset="1" stopColor={colors.black} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rightPanel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#101A62" />
          <stop offset=".58" stopColor="#0A102A" />
          <stop offset="1" stopColor="#080910" />
        </linearGradient>
        <linearGradient id="parcelFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF16A" />
          <stop offset="1" stopColor="#E6B900" />
        </linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF16A" />
          <stop offset=".45" stopColor="#F4BE25" />
          <stop offset="1" stopColor="#AD5E17" />
        </linearGradient>
        <pattern id="halftone" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.7" fill="#8090FF" opacity=".48" />
        </pattern>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="11" />
          <feOffset dy="12" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".45" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1280" height="720" fill={colors.black} />
      <rect width="1280" height="720" fill="url(#backgroundGlow)" />
      <path d="M748 0H1280V720H666L879 487 780 301Z" fill="url(#rightPanel)" />
      <path d="M804 0 662 720" stroke={colors.blue} strokeWidth="2" opacity=".5" />
      <path d="M866 0 724 720" stroke={colors.yellow} strokeWidth="2" opacity=".3" />
      <circle cx="1030" cy="358" r="255" fill="none" stroke={colors.blue} strokeWidth="3" opacity=".72" />
      <circle cx="1030" cy="358" r="215" fill="none" stroke={colors.yellow} strokeWidth="2" strokeDasharray="5 13" opacity=".52" />
      <path d="M813 598c96-61 170-67 238-41s122 20 201-41" fill="none" stroke={colors.blue} strokeWidth="5" strokeDasharray="12 15" opacity=".72" />
      <path d="M858 141h360v168H858z" fill="url(#halftone)" opacity=".72" />

      <g filter="url(#shadow)">
        <path d="m1010 432 151-23 81 41-155 27z" fill="#FFF18A" stroke={colors.black} strokeWidth="5" />
        <path d="m1006 432 81 45v137l-81-46z" fill="#D9A900" stroke={colors.black} strokeWidth="5" />
        <path d="m1087 477 155-27v136l-155 28z" fill="url(#parcelFace)" stroke={colors.black} strokeWidth="5" />
        <path d="m1115 507 96-17v68l-96 17z" fill={colors.black} opacity=".93" />
        <text
          x="1162"
          y="548"
          fill={colors.yellow}
          fontFamily="League Spartan, Arial, sans-serif"
          fontSize="31"
          fontWeight="700"
          letterSpacing="2"
          textAnchor="middle"
          transform="rotate(-10 1162 548)"
        >
          ACME
        </text>
        <path d="m1131 577 57-10" stroke={colors.black} strokeWidth="4" opacity=".62" />
      </g>

      <g transform="rotate(-33 957 375)" filter="url(#shadow)">
        <rect x="939" y="365" width="43" height="228" rx="18" fill="url(#wood)" stroke={colors.black} strokeWidth="6" />
        <path d="M949 391v160" stroke="#FFF6C2" strokeWidth="7" strokeLinecap="round" opacity=".58" />
        <rect x="832" y="285" width="258" height="86" rx="23" fill="url(#wood)" stroke={colors.black} strokeWidth="7" />
        <rect x="855" y="298" width="30" height="60" rx="11" fill="#FFF5B7" opacity=".78" />
        <rect x="1039" y="298" width="30" height="60" rx="11" fill="#9A521B" opacity=".8" />
        <path d="M897 298h112" stroke="#FFF7CF" strokeWidth="8" strokeLinecap="round" opacity=".55" />
      </g>

      <path d="M31 24h1218v672H31z" fill="none" stroke="#FFFFFF" strokeOpacity=".13" strokeWidth="2" />
      <path d="M52 678h612" stroke={colors.yellow} strokeWidth="5" />
      <path d="M677 678h48" stroke={colors.blue} strokeWidth="5" />
    </svg>

    <Img
      src={staticFile("trace-the-rater-logo.png")}
      style={{
        position: "absolute",
        left: 52,
        top: 43,
        width: 194,
        height: 90,
        objectFit: "contain",
        backgroundColor: colors.white,
        borderRadius: 3,
      }}
    />

    <div
      style={{
        ...labelStyle,
        position: "absolute",
        top: 66,
        left: 274,
        color: colors.yellow,
        fontSize: 24,
      }}
    >
      MOVIE REVIEW
    </div>
    <div
      style={{
        ...labelStyle,
        position: "absolute",
        top: 111,
        left: 275,
        color: colors.muted,
        fontSize: 16,
        letterSpacing: 3,
      }}
    >
      A TRACE THE RATER TAKE
    </div>

    <div
      style={{
        ...labelStyle,
        position: "absolute",
        top: 177,
        right: 68,
        padding: "13px 20px 11px",
        color: colors.black,
        backgroundColor: colors.yellow,
        border: `3px solid ${colors.white}`,
        fontSize: 23,
        transform: "rotate(3deg)",
        boxShadow: "0 8px 0 rgba(0,0,0,.4)",
      }}
    >
      COURTROOM CHAOS
    </div>

    <div
      style={{
        position: "absolute",
        left: 54,
        top: 226,
        color: colors.white,
        fontSize: 124,
        fontWeight: 700,
        letterSpacing: -3,
        lineHeight: 0.9,
        textShadow: "0 7px 0 rgba(0,0,0,.42)",
      }}
    >
      COYOTE
    </div>
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 354,
        display: "flex",
        alignItems: "baseline",
        gap: 23,
        textShadow: "0 7px 0 rgba(0,0,0,.42)",
      }}
    >
      <span style={{fontSize: 55, fontWeight: 700, color: colors.white}}>vs.</span>
      <span style={{fontSize: 139, lineHeight: 0.88, fontWeight: 700, color: colors.yellow, letterSpacing: -2}}>
        ACME
      </span>
    </div>

    <div
      style={{
        position: "absolute",
        left: 53,
        top: 542,
        width: 657,
        height: 96,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingLeft: 19,
        borderLeft: `7px solid ${colors.yellow}`,
        background: "linear-gradient(90deg, rgba(20,35,255,.62), rgba(20,35,255,0))",
      }}
    >
      <div style={{...labelStyle, fontSize: 24, color: colors.white, letterSpacing: 1.4}}>
        A LOONEY TUNES MOVIE THAT
      </div>
      <div style={{fontSize: 54, fontWeight: 700, color: colors.yellow, lineHeight: 0.98, letterSpacing: 1}}>
        DELIVERS!
      </div>
    </div>

    <div
      style={{
        ...labelStyle,
        position: "absolute",
        right: 93,
        bottom: 45,
        color: colors.white,
        fontSize: 23,
        letterSpacing: 3,
        textShadow: "0 3px 8px #000",
      }}
    >
      TRACE THE RATER • 2026
    </div>
  </AbsoluteFill>
);
