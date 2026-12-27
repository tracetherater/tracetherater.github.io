# MeTV Toons: The Last Great Home? — Trace The Rater

A finished 16:9, 1920×1080, 30 fps Remotion edit of the Trace The Rater MeTV Toons journalism review. It replaces the earlier 720p working edit (`media/metv-toons-video-review.mp4`, kept unchanged) with chaptered motion graphics, licensed contextual photographs, animated data cards, tighter scene pacing, burned-in captions, and a closing sources-and-credits slate.

The narration and presenter footage come from the creator's supplied recording (`Detail_20261226140426.mp4`, 1080×1920, 177.6 s). The edit uses the recording's own audio and hides the presenter panel before the closing outro, so the source clip's end placeholder never appears.

## Preview and render

```bash
cd video-projects/metv-toons-review-2026
npm install
npm start          # Remotion Studio preview
npm run render     # out/metv-toons-review-2026.mp4 (1920×1080, 30 fps)
npm run thumbnail  # out/metv-toons-youtube-thumbnail.png (1280×720)
```

Put the supplied recording at `private-media/presenter-source.mp4`, or pass another path: `node scripts/prepare-media.cjs "C:/path/to/recording.mp4"`. The preparation step makes a 810×1440 H.264/AAC working copy at the ignored `public/presenter.mp4` (FFmpeg is needed for the smaller copy; otherwise the original is copied). The render is 186.6 s: the 177.6 s narration plus a 9 s credits slate.

Everything is free and local. No paid APIs, AI credits, stock subscriptions, or generated voices are used.

## Chapters and pacing

Timing follows the speech-line timestamps of the supplied recording (`src/timeline.js`). Captions are grouped from those same timestamps. Check them in preview before publishing.

1. **Opening** (0:00) — bell hook: "Ding, ding, ding! It's Trace The Rater time!"
2. **The Tradition** (0:05) — classic cartoons on TV, rotating archive photographs, show chips
3. **The Question** (0:18) — streaming reshapes TV; "Will classic cartoons continue to have a dedicated home?"
4. **A Dedicated Home** (0:26) — MeTV Toons: launched June 25, 2024, Weigel Broadcasting, 24-hour classic animation
5. **The Lineup** (0:41) — animated show chips appear as each title is named
6. **Programming** (0:57) — curated blocks, Toon In With Me, identity
7. **The Landscape** (1:04) — Max, Boomerang channel, Boomerang streaming shutdown; fragmented landscape
8. **Accessibility** (1:25) — provider types, November 2026 YouTube TV Seattle addition, Wichita-Hutchinson listing with no local over-the-air affiliate, nationwide-access question
9. **The Audience** (2:00) — animated ≈80,000 average primetime viewers counter (2025, Nielsen via industry reporting)
10. **Looking Ahead** (2:15) — distribution, access, library; opportunity; "more than nostalgia"; generations young and old; final question
11. **What Do You Think?** (2:46) — full-screen outro and Trace The Rater sign-off
12. **Sources & Credits** (2:58) — reporting sources, image credits, rights note

## Visual system

Black ink, paper, broadcast blue, and yellow, matching the Trace The Rater video system used in the other projects in this repository. The presenter sits in a framed 9:16 panel on the left with an on-screen name plate. The right column carries chapter headers, photographs, fact cards, show chips, provider lists, and animated counters. A header shows the current chapter; the footer shows chapter ticks and progress.

## Images and attribution

All photographs are contextual editorial images from Wikimedia Commons under public-domain, CC0, CC BY, or CC BY-SA terms; no cartoon characters, network logos, or promotional artwork are used. MeTV Toons and other services are named in plain text. The image credits also appear on screen in the closing slate. Full source links are in `asset-manifest.json`.

| Asset | Credit | License and source |
| --- | --- | --- |
| `public/images/movie-palace.jpg` | David Prasad, “Warnors Theatre - Pantages Movie Palace Cieling in Red - 2014-10-16” | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warnors_Theatre_-_Pantages_Movie_Palace_Cieling_in_Red_-_2014-10-16.jpg) |
| `public/images/tv-remote.jpg` | espensorvik, “Remote Control, Television - TV-controller” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Remote_Control,_Television_-_TV-controller.jpg) |
| `public/images/rca-tv-1946.jpg` | Marcin Wichary, “RCA 630TS Television Receiver (1946), MoMI” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:RCA_630TS_Television_Receiver_(1946),_MoMI.jpg) |
| `public/images/old-tv-set.jpg` | tomislav medak, “Old TV set (3804053850)” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Old_TV_set_(3804053850).jpg) |
| `public/images/tv-set-1956.jpg` | electromechanic812291, “Bush TV62 television set, UK, 1956” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bush_TV62_television_set,_UK,_1956.jpg) |
| `public/images/tv-set-early-1950s.jpg` | John Atherton, “Early 1950s Television Set Eugene Oregon” | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Early_1950s_Television_Set_Eugene_Oregon.jpg) |
| `public/images/chicago-1964.jpg` | Vincent Desjardins, “Chicago (ILL) River North, Marina city, 1964” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chicago_(ILL)_River_North,_Marina_city,_1964.jpg) |
| `public/images/chicago-skyline-2026.jpg` | Norbert Nagel, “Chicago Skyline - August 2026 - 01” | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chicago_Skyline_-_August_2026_-_01.jpg) |
| `public/images/tv-control-room-1958.jpg` | Archives of the Finnish Broadcasting Company Yle, “Sound control room of television studio in 1958” | Public domain; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sound_control_room_of_television_studio_in_1958_(29418547951).jpg) |
| `public/images/tv-antenna.jpg` | Tennen-Gas, “UHF TV Antenna 001” | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:UHF_TV_Antenna_001.JPG) |
| `public/images/wichita-skyline.jpg` | Quintin Soloviev, “Wichita, Kansas skyline” | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wichita,_Kansas_skyline.jpg) |
| `public/images/wichita-aerial.jpg` | Quintin Soloviev, “Wichita, Kansas skyline aerial view” | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wichita,_Kansas_skyline_aerial_view.jpg) |

CC BY-SA images carry share-alike obligations for adapted versions; review them before publishing. Trade names and brands belong to their owners.

## Editorial references

- [MeTV Toons — Where to Watch (all markets)](https://www.metvtoons.com/wheretowatch/all-markets)
- [MeTV Toons — YouTube TV in the Seattle area](https://www.metvtoons.com/stories/metv-toons-is-now-airing-on-youtube-tv-in-the-seattle-area)
- [Cord Cutters News — MeTV Toons viewership reporting](https://cordcuttersnews.com/how-metv-toons-beat-cartoon-network-disney-jr-boomerang-more-in-viewership-in-just-2-a-half-years/)
- [NewscastStudio — Boomerang streaming shutdown](https://www.newscaststudio.com/2024/08/02/boomerang-streaming-shutdown/)
- [Trace The Rater — Will MeTV Toons Become the Last Great Home for Classic Cartoons?](https://tracetherater.github.io/metv-toons-review-accessibility.html)

## Files

- `src/timeline.js` — durations, chapter markers, scene timing, narration lines, generated caption cues
- `src/ui.jsx` — shared header, footer, presenter panel, captions, photo cards, motion helpers
- `src/scenes.jsx` — chapter scenes, hook, outro, credits slate
- `src/index.jsx`, `src/index-root.jsx` — composition `MetvToonsReview` (1920×1080, 30 fps)
- `src/thumbnail.jsx`, `src/thumbnail-root.jsx` — composition `MetvToonsThumbnail` (1280×720 YouTube thumbnail; a copy is kept at `assets/metv-toons-review-2026-youtube-thumbnail.png`)
- `scripts/prepare-media.cjs` — makes `public/presenter.mp4` from `private-media/presenter-source.mp4`
- `asset-manifest.json` — image provenance and licensing

Source recording, working media, and render outputs are excluded from Git.
