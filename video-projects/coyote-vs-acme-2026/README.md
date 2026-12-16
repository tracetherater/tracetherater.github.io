# Coyote vs. Acme — Trace The Rater

A 9:16 Remotion edit styled after the WSU AI Club's newspaper explainer, with animated editorial cards, transitions, captions, and a presenter cutout that slides in and out of frame. Until cleared key art is supplied, the Coyote vs. Acme segment uses a clearly labeled editorial title card rather than a fabricated poster. Corporate and service names are presented as plain text, not simulated logos.

## Local media setup

Put the presenter recording at `private-media/body.mp4`. The recording was not shot on a green screen, so the composition uses MediaPipe's on-device selfie-segmentation model to remove the room background. The video itself stays local; the Remotion render uses a compact 720×1280 proxy and a separate audio track.

The WSU AI Club reference clip can be kept in `private-media/` for reference. It is not included in the exported video.

## Preview and render

```bash
npm install
npm start
npm run render
```

`npm start` and `npm run render` create the local video/audio proxies from `private-media/body.mp4` before opening Remotion or rendering. The final file is written to `out/coyote-vs-acme.mp4`.

The attached video, generated proxies, and voice track are excluded from Git. Only publish the final edit if the presenter has approved it for public release.

## Visual assets and rights

`asset-manifest.json` records the movie key art and official network/company logos that still need rights-cleared files, plus their scene mappings and typography fallbacks. Add only assets you are authorized to use, fill in their verified source, license, and attribution, then change the entry to `ready`. Run `npm run assets:check` before preview or render; the render scripts run it automatically. Remotion's `<Img>` waits for registered images to load.
