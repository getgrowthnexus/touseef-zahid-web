import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { EndScene, NameScene, ProjectScene, projects, StackScene, StudioScene, TimelineScene } from "./Scenes";

const T = 15; // cross-fade frames
export const scenes: { d: number; el: React.ReactNode; name: string }[] = [
  { name: "Name", d: 120, el: <NameScene /> },
  { name: "Studio", d: 135, el: <StudioScene /> },
  { name: "Timeline", d: 150, el: <TimelineScene /> },
  ...projects.map((p, i) => ({ name: p.name, d: 75, el: <ProjectScene index={i} /> })),
  { name: "Stack", d: 105, el: <StackScene /> },
  { name: "End", d: 120, el: <EndScene /> },
];
export const totalFrames = scenes.reduce((a, s) => a + s.d, 0) - T * (scenes.length - 1);

export const Intro: React.FC = () => (
  <TransitionSeries>
    {scenes.flatMap((sc, i) => [
      ...(i > 0 ? [<TransitionSeries.Transition key={`t${i}`} presentation={fade()} timing={linearTiming({ durationInFrames: T })} />] : []),
      <TransitionSeries.Sequence key={sc.name} name={sc.name} durationInFrames={sc.d}>{sc.el}</TransitionSeries.Sequence>,
    ])}
  </TransitionSeries>
);
