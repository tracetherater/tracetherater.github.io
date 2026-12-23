# Boomerang's Classic Cartoons — Trace The Rater

A 16:9, 1920×1080 Remotion video using the supplied 1:53 narration recording, original animated editorial graphics, script-based captions, and Trace The Rater branding. The scene timing is estimated proportionally from the narration script and recording length.

## Local media and visual rights

Put the supplied recording at `private-media/narration.m4a`. The preparation script measures its duration, converts it to a browser-compatible WAV in the ignored `public/` folder, and generates estimated caption timings. The source recording, converted audio, and render outputs are excluded from Git.

The video uses original typography and abstract broadcast graphics; it does not reproduce cartoon characters, logos, show artwork, or other unlicensed promotional material. The Trace The Rater logo is the existing site brand asset. Caption timings are estimates and should be checked against the narration before any further distribution.

## Preview, render, and publish

```powershell
npm install
npm start
npm run render:thumbnail
npm run render
npm run publish:assets
```

`npm start` opens Remotion Studio. The thumbnail is `out/boomerang-classics-2026-thumbnail.png`; the H.264 video is `out/boomerang-classics-2026.mp4`. The publishing script copies only the rendered video, thumbnail, and WebVTT captions into the website's `assets/` directories.

Edit `production.json` to adjust the story sections and script. The composition derives its scene timing and estimated caption cues from that content and the measured narration length.

## Reporting note

The article and video describe the January 2027 schedule change as a report, not a confirmed network announcement. Cord Cutters News reported the possible lineup shift; TheStreet later noted schedule listings that still included classic cartoons in some slots.
