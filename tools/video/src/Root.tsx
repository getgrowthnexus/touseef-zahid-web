import { Composition } from "remotion";
import { Intro, totalFrames } from "./Intro";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="TouseefZahidIntro" component={Intro} width={1920} height={1080} fps={30} durationInFrames={totalFrames} />
    <Composition id="TouseefZahidIntroCard" component={Intro} width={1620} height={1080} fps={30} durationInFrames={totalFrames} />
    <Composition id="TouseefZahidIntroVertical" component={Intro} width={1080} height={1920} fps={30} durationInFrames={totalFrames} />
  </>
);
