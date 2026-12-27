import React from "react";
import {AbsoluteFill, Sequence, useCurrentFrame} from "remotion";
import {FPS, AUDIO_SECONDS, END_SLATE_SECONDS, DURATION_SECONDS, DURATION_IN_FRAMES, OUTRO_START, SCENES, CUES} from "./timeline";
import {C, BrandHeader, ProgressBar, Caption, PresenterPanel, SceneEnter} from "./ui";
import {Tradition, Question, Dedicated, Lineup, Programming, Landscape, Accessibility, Audience, Ahead, Hook, Outro, EndSlate} from "./scenes";

export {DURATION_IN_FRAMES, FPS};

const SCENE_COMPONENTS = {
  tradition: Tradition,
  question: Question,
  dedicated: Dedicated,
  lineup: Lineup,
  programming: Programming,
  landscape: Landscape,
  accessibility: Accessibility,
  audience: Audience,
  ahead: Ahead,
};

export function MetvToonsReview() {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{overflow: "hidden", background: C.paper, fontFamily: "Arial, Helvetica, sans-serif"}}>
      {/* Background texture */}
      <div style={{position: "absolute", inset: 0, background: "radial-gradient(circle at 88% 8%, rgba(110,216,255,.24) 0%, transparent 38%), radial-gradient(circle at 6% 96%, rgba(255,232,0,.26) 0%, transparent 34%)"}} />
      <div style={{position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(17,17,22,.028) 0, rgba(17,17,22,.028) 1px, transparent 1px, transparent 6px)"}} />

      {/* Presenter recording with narration audio */}
      <PresenterPanel />

      {/* Opening hook */}
      <Hook />

      {/* Right-column chapters */}
      {SCENES.map((scene) => {
        const Component = SCENE_COMPONENTS[scene.id];
        return (
          <Sequence key={scene.id} from={Math.round(scene.start * FPS)} durationInFrames={Math.round((scene.end - scene.start) * FPS)}>
            <SceneEnter dur={scene.end - scene.start}>
              <Component s={scene.start} />
            </SceneEnter>
          </Sequence>
        );
      })}

      {/* Full-width outro */}
      <Sequence from={Math.round(OUTRO_START * FPS)} durationInFrames={Math.round((AUDIO_SECONDS - OUTRO_START + 0.05) * FPS)}>
        <Outro s={OUTRO_START} />
      </Sequence>

      {/* Closing credits slate */}
      <Sequence from={Math.round(AUDIO_SECONDS * FPS)} durationInFrames={Math.ceil(END_SLATE_SECONDS * FPS)}>
        <EndSlate />
      </Sequence>

      <BrandHeader t={t} />
      <Caption cues={CUES} />
      <ProgressBar t={t} duration={DURATION_SECONDS} />
    </AbsoluteFill>
  );
}
