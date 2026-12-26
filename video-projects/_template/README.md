# Remotion video template

Copy this directory to a new folder under `video-projects/` to start a video. It includes a zero-cost Wikimedia image fetcher, a reusable animated `FetchedImage` component, and a minimal Remotion composition.

## Fetch scene images

Edit `src/data/image-topics.json` with one stable key and Wikipedia article title per scene:

```json
{
  "topics": [
    { "key": "space-exploration", "title": "Space exploration" },
    { "key": "television-animation", "title": "Television animation" }
  ]
}
```

Then run:

```powershell
npm install
npm run fetch-images
```

The script uses the Wikipedia REST media-list and summary endpoints to find an article image, then checks Wikimedia licensing metadata. It downloads at most one suitably large, non-SVG photo or artwork file for each topic into `public/fetched-images/` and writes the local paths and attribution to `src/data/fetched-images.json`. Only public-domain, CC0, CC BY, and CC BY-SA files with attribution metadata are accepted; verify each file page and comply with its terms before publishing. If no eligible image is available, the manifest records that topic as missing and the component shows its placeholder.

Use the topic key in a scene:

```tsx
import {FetchedImage} from "./components/FetchedImage";

<FetchedImage topic="space-exploration" />
```

Image and license metadata stay with the generated manifest so credits can be carried into the video description or on-screen credits.

The included sample image is `public/fetched-images/space-exploration-1.jpg`, “A V-2 Rocket in the Peenemünde Museum in Germany,” by AElfwine, licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The manifest includes this attribution and the source file page.

## Preview

```powershell
npm start
```

Edit `src/Root.tsx` and replace the sample topic with your own scene. Keep downloaded assets and the generated manifest with the project so renders do not depend on a network connection.
