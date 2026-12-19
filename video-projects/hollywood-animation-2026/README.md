# Trace The Rater video production

This existing Remotion project now includes a reusable, JSON-driven 16:9 production composition alongside the original Hollywood-animation edit. Both render at 1920×1080 and 30 fps. It uses the supplied voice recording, creator-owned logo, local generated score and sound cues, animated editorial graphics, timed captions, chapter pacing, and League Spartan typography. It does not generate characters or treat search results as approved artwork.

## Make a video

1. Replace `private-media/narration.m4a` with your own recording, keeping that filename, or change `narration` in `production.json`.
2. Edit `production.json`: title, subtitle, script paragraphs grouped into chapters, timing, and each chapter's `visualSearch` query. Use an optional `image` path only after adding that local image to `asset-manifest.json` with its verified source, license, and attribution.
3. Check the configuration and asset manifest, then render a 10-second MP4 preview:

   ```powershell
   npm install
   npm run production:check
   npm run render:preview
   ```

4. Inspect the preview. Render the full MP4 and an SRT subtitle sidecar when ready:

   ```powershell
   npm run render
   ```

   Outputs are `out/trace-the-rater.mp4` and `out/trace-the-rater.srt`. `npm run start` opens Remotion Studio with the original edit, thumbnail, and reusable production composition.

The preparation step measures the replacement narration automatically, converts it locally, calculates chapter pacing, updates timed captions, and synthesizes a quiet original score plus restrained transition bells. The music uses a fixed, low mix under the full-level narration (not sidechain ducking). Re-run the same preview/render command after changing the config or recording.

## Captions

The default captions and chapter boundaries are estimated from the supplied script and measured audio duration, so they work without an AI service but should be reviewed against the recording. For accurate word timings and script-to-audio chapter alignment, install the optional open-source local Whisper transcription dependency and run it on your machine:

```powershell
python -m pip install -r requirements-transcription.txt
npm run captions:local
npm run render:preview
```

The first local transcription downloads the selected `small` Whisper model; it runs on CPU and requires no API key or paid service. A SHA-256 check prevents captions from a previous recording being reused after the narration changes. Local transcription is optional; the default script-based captions continue to work offline.

## Find visual material responsibly

`npm run assets:discover` searches Wikimedia Commons using the chapter queries in `production.json`, keeping only results that declare public-domain, CC0, CC BY, or CC BY-SA terms and attribution details. It saves links and license metadata to `out/commons-candidates.json`; candidates are **not** downloaded or used automatically. Review the original file page and license, then download approved media into `public/`, add its provenance to `asset-manifest.json`, and set the matching chapter's `image` field. The current edit uses a verified CC0 archival photograph of a 1978 *Grease* audience queue, clearly labeled on screen. Copy any required source/license credits into the YouTube description; CC BY-SA assets may carry share-alike obligations. Do not treat movie stills, promotional images, or search-result thumbnails as reusable without permission. Official press-kit images may be used only when their actual terms authorize the intended use.

Without an approved image, the production uses original moving geometric graphics and typography. The logo is copied from the repository's creator-owned brand asset. Music and transition effects are synthesized locally; no paid API, stock service, voice generation, or third-party audio recording is required.

## Existing episode and files

The original `HollywoodAnimation` composition and thumbnail remain available. Edit `src/production.jsx` to change the reusable visual template; use `production.json` for per-video content and timing. Put source narration in `private-media/`; generated WAV, captions JSON, preview, subtitle, and final render files stay local/ignored.
