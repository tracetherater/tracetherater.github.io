# Coyote vs. Acme — Trace The Rater

A 16:9, 1920×1080 Remotion movie review at 30 fps. It uses the supplied narration, Trace The Rater's logo and colors, League Spartan typography, original animated editorial graphics, captions, a locally synthesized music bed, and restrained transition bells. No movie stills, promotional art, or fabricated character scenes are included; add film artwork only after independently verifying permission and recording its provenance.

## Narration

The source recording is `private-media/narration.m4a`. Replace that file to swap in a new voice recording, then run the same preview or render command again. The preparation script converts it locally to `public/narration.wav` and regenerates the music, sound effects, estimated scene timing, and captions. Private source media and generated assets are ignored by Git.

## Preview and render

```bash
npm install
npm start
npm run render:preview
npm run render
npm run render:thumbnail
```

`npm start` opens Remotion Studio. `npm run render:preview` exports the complete composition to `out/coyote-vs-acme-preview.mp4`; `npm run render` exports a higher-quality version to `out/coyote-vs-acme.mp4`. The generated `out/coyote-vs-acme.srt` captions can be used as a starting point and should be checked against the recording before publishing.

`npm run render:thumbnail` exports the editable 1280×720 branded video thumbnail to `../../assets/coyote-vs-acme-review-thumbnail.png`.

## Editing and assets

Edit the scene copy, narration script, title, and sound-bed settings in `production.json`; edit scene artwork and animation in `src/index.jsx`. Edit the review thumbnail in `src/thumbnail.jsx`. Scene timings and captions are estimated from the script's word counts, so verify them against the recording before publishing. The preparation script regenerates `public/production-timing.json`; for precise timing, adjust `scripts/prepare-review.cjs` and rerun preparation.

`asset-manifest.json` records the creator-owned logo used in the composition. Other visuals are native Remotion graphics in source, not downloaded images. Run `npm run assets:check` before preview or render; both scripts run it automatically.
