# Coyote vs. Acme — Trace The Rater short

A vertical, narration-led TTR edit inspired by the WSU AI Club's NVIDIA explainer: editorial newspaper cards, bold kinetic headlines, paper panels, fast chapter changes, and a persistent brand frame.

## Edit design
- 9:16 vertical, 720×1280 delivery
- Original spoken camera recording and its audio remain the backbone
- TTR blue, yellow, black and white palette
- Supplied TTR logo in the header
- Newspaper-style editorial cards introduce the story beats
- No replacement narration or fabricated dialogue

## Render locally
Install FFmpeg and Pillow, then run:

```bash
python render.py --video source.mov --logo "Trace The Rater Logo.webp" --output ttr-coyote-vs-acme.mp4
```

The source recording and logo are intentionally not committed to this public repository. Keep them in a private working folder and pass their paths to the renderer.

## Important editorial note
The chapter-card timings are visual pacing markers, not verbatim captions. Review the final cut against the spoken recording before publishing. Confirm all streaming-date and corporate-history claims against current primary sources before release.
