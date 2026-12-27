export const FPS = 30;
export const AUDIO_SECONDS = 177.64;
export const END_SLATE_SECONDS = 9;
export const DURATION_SECONDS = AUDIO_SECONDS + END_SLATE_SECONDS;
export const DURATION_IN_FRAMES = Math.ceil(DURATION_SECONDS * FPS);
export const PANEL_IN = 4.8;
export const PANEL_OUT = 165.6;
export const OUTRO_START = 165.6;

// Chapter markers used by the header, footer progress bar, and scene list.
export const CHAPTERS = [
  {name: "Opening", start: 0},
  {name: "The Tradition", start: 5.05},
  {name: "The Question", start: 17.85},
  {name: "A Dedicated Home", start: 26.05},
  {name: "The Lineup", start: 41.29},
  {name: "Programming", start: 56.57},
  {name: "The Landscape", start: 63.87},
  {name: "Accessibility", start: 85.05},
  {name: "The Audience", start: 119.93},
  {name: "Looking Ahead", start: 134.91},
  {name: "What Do You Think?", start: 165.6},
  {name: "Sources & Credits", start: 177.64},
];

// Right-column scenes. Times are seconds in the composition and follow the
// narration timestamps from the supplied presenter recording.
export const SCENES = [
  {id: "tradition", start: 5.05, end: 17.85},
  {id: "question", start: 17.85, end: 26.05},
  {id: "dedicated", start: 26.05, end: 41.29},
  {id: "lineup", start: 41.29, end: 56.57},
  {id: "programming", start: 56.57, end: 63.87},
  {id: "landscape", start: 63.87, end: 85.05},
  {id: "accessibility", start: 85.05, end: 119.93},
  {id: "audience", start: 119.93, end: 134.91},
  {id: "ahead", start: 134.91, end: 165.6},
];

// Narration, split at the speech-line timestamps of the supplied recording.
// Lightly corrected for speech-recognition spelling (MeTV Toons, Weigel, etc.).
export const LINES = [
  {t: 0, text: "Ding, ding, ding. It's Trace The Rater time."},
  {t: 5.01, text: "For generations, classic cartoons have been a major part of television entertainment."},
  {t: 8.67, text: "From Bugs Bunny and Tom and Jerry to Scooby-Doo to The Flintstones and The Jetsons,"},
  {t: 13.37, text: "these animated favorites have entertained audiences of all ages."},
  {t: 17.85, text: "But as television evolves and streaming platforms continue to reshape entertainment, one important question comes to mind."},
  {t: 22.25, text: "Will classic cartoons continue to have a dedicated home on television?"},
  {t: 26.05, text: "Well, there's one network making a strong case: MeTV Toons."},
  {t: 31.23, text: "Launched in June 2024 by Weigel Broadcasting, MeTV Toons was created as a 24-hour destination for classic animation."},
  {t: 36.21, text: "Its programming brings together theatrical cartoon shorts and animated television favorites spanning multiple generations."},
  {t: 41.29, text: "We're talking about Bugs Bunny, Woody Woodpecker,"},
  {t: 47.51, text: "Popeye, Tom and Jerry, Scooby-Doo, Yogi Bear, The Jetsons, The Flintstones,"},
  {t: 52.99, text: "and many more. And that's not all."},
  {t: 56.57, text: "With curated programming blocks and original presentations such as Toon In With Me, the network has developed an"},
  {t: 60.45, text: "identity that has helped celebrate the history of animation."},
  {t: 63.87, text: "So is MeTV Toons really the last great home for classic cartoons? Not exactly. Other destinations"},
  {t: 67.99, text: "still exist. Max offers selections of classic animation, and the Boomerang television"},
  {t: 72.51, text: "channel continues to operate. However, the standalone Boomerang streaming service was"},
  {t: 76.21, text: "shut down in 2024, with much of its content moving to Max."},
  {t: 79.47, text: "This demonstrates just how fragmented the classic cartoon landscape can become."},
  {t: 85.05, text: "And there's another important issue: accessibility."},
  {t: 87.99, text: "MeTV Toons is available through several cable, satellite, and streaming providers, as"},
  {t: 92.71, text: "well as local broadcast stations in participating markets. In November 2026, the"},
  {t: 98.21, text: "network made an important move by joining YouTube TV in the Seattle"},
  {t: 101.65, text: "area. However, viewers elsewhere are still waiting for broader availability. Even here"},
  {t: 107.07, text: "in Wichita, Kansas, the official availability list shows several providers that don't"},
  {t: 111.97, text: "currently identify a local over-the-air affiliate. That raises an important"},
  {t: 115.87, text: "question: how can a network become a nationwide destination if so many"},
  {t: 119.93, text: "viewers still have difficulty accessing it? Nevertheless, there are encouraging signs. Industry"},
  {t: 125.59, text: "reporting citing Nielsen figures placed MeTV Toons at approximately 80,000 average"},
  {t: 130.69, text: "primetime viewers during 2025. That suggests there is still an audience for"},
  {t: 134.91, text: "dedicated classic animation. Going forward, broader distribution, accessible viewing options, and a"},
  {t: 141.55, text: "commitment to preserving a diverse selection of cartoons will be essential. MeTV"},
  {t: 146.55, text: "Toons has the opportunity to become one of television's most recognizable destinations"},
  {t: 150.27, text: "for classic animation, but its future depends on more than nostalgia. It"},
  {t: 154.93, text: "depends on whether the network can make these cartoons accessible to generations"},
  {t: 158.61, text: "both young and old. So, will MeTV Toons become the last great"},
  {t: 162.25, text: "home for classic cartoons? Only time will tell. What do you"},
  {t: 165.97, text: "think? Which cartoons, classic cartoons deserve a permanent home on television? Let"},
  {t: 170.39, text: "us know in the comments. This has been Trace The Rater."},
];

// Caption cues are built from the speech-line timestamps. Words inside a line
// are spread evenly across that line's time span, then grouped into short cues
// at sentence breaks, commas, and an eight-word maximum.
export const CUES = (() => {
  const words = [];
  LINES.forEach((line, i) => {
    const next = i < LINES.length - 1 ? LINES[i + 1].t : AUDIO_SECONDS;
    const parts = line.text.trim().split(/\s+/);
    parts.forEach((word, j) => {
      words.push({
        w: word,
        start: line.t + (j / parts.length) * (next - line.t),
        end: line.t + ((j + 1) / parts.length) * (next - line.t),
      });
    });
  });
  const cues = [];
  let current = [];
  const flush = () => {
    if (!current.length) return;
    const text = current.map((x) => x.w).join(" ").replace(/^([a-z])/, (m, c) => c.toUpperCase());
    cues.push({text, start: current[0].start, end: current[current.length - 1].end});
    current = [];
  };
  words.forEach((word) => {
    current.push(word);
    const sentenceEnd = /[.!?]["')]?$/.test(word.w);
    const comma = /[,;:]$/.test(word.w);
    if (sentenceEnd && current.length >= 3) flush();
    else if (current.length >= 8) flush();
    else if (comma && current.length >= 5) flush();
  });
  flush();
  return cues;
})();
