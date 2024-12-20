import BackgroundImage from "@/assets/code.jpg";
import { CSSProperties } from "react";

type CSSPropertiesWithVariables = CSSProperties & Record<`--${string}`, number | string>;

export const Splash = () => (
  <div
    style={{ "--image-url": `url(${BackgroundImage})` } as CSSPropertiesWithVariables}
    className="text-center bg-[image:var(--image-url)] bg-top border-white/25 border-b b-x"
  >
    <div className="w-full backdrop-blur-md bg-grey-950/30">
      <div className="w-full mx-auto max-w-screen-lg p-4">
        <div className="text-7xl md:text-8xl py-4">
          <h1 className="font-bold bg-gradient-to-r from-[#f12711] to-[#f5af19] inline-block text-transparent bg-clip-text">
            Hello
          </h1>
          &#128075;
        </div>
        <div className="">
          <h1 className="text-3xl md:text-4xl py-4 font-bold bg-gradient-to-r from-[#f12711] to-[#f5af19] inline-block text-transparent bg-clip-text">
            I'm a software engineer
          </h1>
        </div>
      </div>
    </div>
  </div>
);
