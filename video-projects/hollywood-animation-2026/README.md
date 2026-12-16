# Hollywood's Animation Experiment — Trace The Rater

A 16:9, 1920×1080, 30 fps Remotion commentary video using the supplied narration. Its editorial graphics, transitions, captions, and low-volume music bed are generated locally. Named entertainment properties are represented with typography and contextual diagrams rather than unlicensed key art or imitation posters.

## Local media

Put the supplied recording at `private-media/narration.m4a`. The preparation script measures its duration, converts it to WAV for rendering, copies the existing Trace The Rater logo, and creates an original ambient music bed. The recording and generated media are ignored by Git.

## Preview and render

```powershell
npm install
npm run render:preview
npm run render:thumbnail
npm run render
```

The final H.264 MP4 is `out/hollywood-animation.mp4`; the 1280×720 thumbnail is `out/hollywood-animation-thumbnail.png`. Caption and chapter timing is estimated proportionally from the supplied script and the measured narration duration; review timing in the preview before publishing.

## Editorial asset policy

The only image asset is the existing creator-owned Trace The Rater logo. Graphics are original editorial diagrams and typography, not character art, promotional artwork, or studio logos. No third-party recordings or external services are used.
