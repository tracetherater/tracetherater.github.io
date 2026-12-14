# Clipse's *Hell Hath No Fury* — Trace The Rater

A 9:16 Remotion album review using the supplied presenter recording, animated editorial cutouts, script-led captions, chapter transitions, a locally generated hip-hop-inspired score and sound effects, and original album-inspired cover artwork.

## Local media

Put the supplied recording at `private-media/body.mp4`. The recording was made indoors, not against a green screen, so the presenter is isolated with the locally bundled MediaPipe selfie-segmentation model rather than a literal chroma key. The source recording and generated media remain local and are excluded from Git.

The review image is Erik Abderhalden's 2007 photograph of Pusha T at the Pitchfork Music Festival, downloaded from Wikimedia Commons. It is cropped and color-treated for the video; attribution and the CC BY 2.0 license are shown in the closing slate and below. Presenter isolation uses Google's MediaPipe Selfie Segmentation model and Tasks Vision runtime.

## Preview and render

```bash
npm install
npm start
npm run render
```

`npm start` and `npm run render` prepare a 720×1280 presenter proxy, extract the narration, install local segmentation assets, and generate an original score and transition effects. The rendered file is `out/clipse-hell-hath-no-fury.mp4` (720×1280, 30 fps). Caption and chapter timing is estimated proportionally from the supplied script; review against the recording before publishing.

## Image credit

- Erik Abderhalden, “Pusha T,” photograph of Pusha T of Clipse at the Pitchfork Music Festival (July 14, 2007), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pusha_T.jpg), sourced from [Flickr](https://www.flickr.com/photos/soundfromwayout/844947215). Cropped and color-treated.
- Google MediaPipe Selfie Segmentation model and Tasks Vision runtime, [Apache License 2.0](https://github.com/google-ai-edge/mediapipe/blob/master/LICENSE).

The custom cover-style artwork is original typography and shapes, not a reproduction of the commercial album cover.
