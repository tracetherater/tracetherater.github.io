# Cartoon Christmas Specials — Trace The Rater

A 1920×1080, 30 fps Remotion commentary video built around the supplied 339.456-second narration. The finished edit is six minutes long: a four-second animated opening, the full narration at its original speed, and a 16.544-second branded close.

The visual story is paced across the measured narration and covers the holiday specials and subjects in the brief. Topic boundaries are editorial estimates rather than word-level transcription cues. Named specials use authentic artwork only when it has been supplied with suitable rights; until then the composition uses editorial typography cards, not invented character art or faux posters.

## Local media and licensing

Put the narration recording at `private-media/narration.m4a`, or pass another file path to `scripts/prepare-media.cjs`. The project measures the recording duration, converts it locally to WAV for reliable audio analysis and rendering, and derives the composition length from that measurement. The narration, generated audio, render output, and preview are excluded from Git. The existing Trace The Rater logo is copied from the repository's `assets/` directory when preparing media.

The music bed and holiday sound effects are synthesized locally by `scripts/prepare-media.cjs` for this production. They use no third-party recordings, samples, or external services.

## Preview and render

```powershell
npm install
npm run render:preview
npm run render:thumbnail
npm run render
```

The final H.264 MP4 with AAC audio is `out/TTR-Cartoon-Christmas-Specials.mp4`. The editable composition is in `src/`; scene timing and visual-use notes are in `storyboard.json`.
The original 1280×720 YouTube thumbnail is `out/TTR-Cartoon-Christmas-Thumbnail.png`; its editable Remotion composition is `src/thumbnail.jsx`.

## Visual assets and rights

`asset-manifest.json` maps the named specials to scenes and records asset source, license, attribution, and status. Rights-cleared key art is not currently installed for the six named properties, so those scenes deliberately render typography fallbacks. If you provide cleared artwork, place it at the matching `expectedPath`, update its manifest entry with the actual source and license, and set it to `ready`. Run `npm run assets:check` before previewing or rendering; the render scripts run this check automatically. Remotion's `<Img>` waits for registered images to load.

Do not use TMDB images for commercial production without a separate written commercial agreement. TMDB's [API terms](https://www.themoviedb.org/api-terms-of-use) and [FAQ](https://github.com/TmdbAPI/TMDB/blob/master/docs/documentation/faq.mdx) explain the distinction between non-commercial use and commercial licensing. No TMDB API integration or API key is configured in this project.
