import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const CircularText = ({ color = "white" }) => {
  const textRef = useRef(null);

  useGSAP(() => {
    gsap.to(textRef.current, {
      rotate: 360,
      duration: 20,
      repeat: -1,
      ease: "linear",
      transformOrigin: "center center",
    });
  });

  return (
    <div className="flex items-center w-[50%] justify-center">
      <svg
        ref={textRef}
        width="350"
        height="350"
        viewBox="0 0 250 250"
      >
        <defs>
          <path
            id="circlePath"
            d="
              M 125,125
              m -80,0
              a 80,80 0 1,1 160,0
              a 80,80 0 1,1 -160,0
            "
          />
        </defs>

        <text
          fill={color}
          fontSize="14"
          letterSpacing="3"
        >
          <textPath
            href="#circlePath"
            startOffset="50%"
            textAnchor="middle"
          >
            — FOR ALL THINGS DIGITAL PRODUCTION — THIRTYSIXSTUDIO —
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default CircularText;