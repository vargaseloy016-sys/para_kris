import { useState } from "react";

/**
 * Provides subtle pointer-based 3D tilt for paper cards on non-touch devices.
 */
export function usePaperTilt(maxTilt = 4) {
  const [tiltStyle, setTiltStyle] = useState({});

  const handleMouseMove = (event) => {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = (x * maxTilt * 2).toFixed(2);
    const rotateX = (-y * maxTilt * 2).toFixed(2);

    setTiltStyle({
      "--tilt-x": `${rotateX}deg`,
      "--tilt-y": `${rotateY}deg`,
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      "--tilt-x": "0deg",
      "--tilt-y": "0deg",
    });
  };

  return {
    tiltStyle,
    tiltHandlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
