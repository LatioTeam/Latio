import { Composition } from "remotion";
import { ChatGPTAdsVideo } from "./ChatGPTAdsVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChatGPTAdsVideo"
      component={ChatGPTAdsVideo}
      durationInFrames={72 * 30}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
