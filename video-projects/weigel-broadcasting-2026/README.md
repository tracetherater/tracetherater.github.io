# Weigel Broadcasting — Trace The Rater

A 16:9, 1920x1080 Remotion video pitch for the hypothetical Weigel cartoon-channel expansion. It uses original concept graphics, collages of the supplied visual references, animated text, script-derived captions, transitions, and a closing rights note.

## Local media

The original recording is kept outside the public asset set at `private-media/narration.m4a`. The render script copies it to the ignored `public/narration.m4a` path required by Remotion. Do not publish or commit the original recording without the creator's approval.

## Preview and render

```bash
npm install
npm start
npm run render
```

The rendered file is `out/weigel-broadcasting.mp4` (1920×1080, 30 fps). Scene and caption timing is estimated proportionally from the supplied script's word counts against the 140.8-second recording; verify timing in preview before publishing.

To prepare the website copy below GitHub's 100 MB file limit, install FFmpeg and run `npm run publish:web-video` after rendering. This creates a 1080p H.264/AAC web encode at `assets/videos/weigel-cartoon-channel-expansion-web.mp4`.

The YouTube thumbnail is rendered to `out/weigel-broadcasting-youtube-thumbnail.png` at 1280×720.

## Visual assets and rights

`asset-manifest.json` records the source, license, attribution, and scene for each existing image. These are licensed contextual photographs, not depictions of Weigel facilities or network programming. The MeTV Toons logo has not been supplied; the video uses a plain-text name rather than a simulated logo. Run `npm run assets:check` before previewing or rendering; the render scripts run this check automatically. Remotion's `<Img>` waits for images to load.

## Images and attribution

The downloaded photographs are illustrative contextual stills, not depictions of Weigel facilities, broadcasts, or network content unless the label says otherwise. They are cropped, color-treated, and animated in the edit and thumbnail. The image-credit slate and the fuller links below identify the source and license for each image.

| Asset | Credit | License and source |
| --- | --- | --- |
| `public/images/chicago-1964.jpg` | Vincent Desjardins, “Chicago (ILL) River North, Marina city, 1964” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chicago_(ILL)_River_North,_Marina_city,_1964.jpg) |
| `public/images/chicago-skyline-2026.jpg` | Norbert Nagel, “Chicago Skyline - August 2026 - 01” | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chicago_Skyline_-_August_2026_-_01.jpg) |
| `public/images/tv-set-1956.jpg` | electromechanic812291, “Bush TV62 television set, UK, 1956” | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bush_TV62_television_set,_UK,_1956.jpg) |
| `public/images/tv-control-room-1958.jpg` | Archives of the Finnish Broadcasting Company Yle, “Sound control room of television studio in 1958” | Public domain; [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sound_control_room_of_television_studio_in_1958_(29418547951).jpg) |
| `public/images/tv-antenna.jpg` | Tennen-Gas, “UHF TV Antenna 001” | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:UHF_TV_Antenna_001.JPG) |
| `public/images/wichita-skyline.jpg` | Quintin Soloviev, “Wichita, Kansas skyline” | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wichita,_Kansas_skyline.jpg) |
| `public/images/wichita-aerial.jpg` | Quintin Soloviev, “Wichita, Kansas skyline aerial view” | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wichita,_Kansas_skyline_aerial_view.jpg) |
| `public/images/tv-set-early-1950s.jpg` | John Atherton, “Early 1950s Television Set Eugene Oregon” | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Early_1950s_Television_Set_Eugene_Oregon.jpg) |

## Editorial references

- [Weigel Broadcasting — About](https://weigelbroadcasting.com/about/)
- [MeTV — MeTV Toons launch announcement](https://metv.com/stories/brand-new-classic-animation-network-metv-toons-launches-june-25th)
- [MeTV Toons — Wichita-Hutchinson provider directory](https://www.metvtoons.com/wheretowatch/affiliate/678)
- [MeTV Toons — Seattle YouTube TV announcement](https://www.metvtoons.com/stories/metv-toons-is-now-airing-on-youtube-tv-in-the-seattle-area)
