import { useEffect, useRef } from "react";

export default function WaveBackground() {

  const pathRef = useRef(null);
  const path2Ref = useRef(null);

  useEffect(() => {

    let animationFrame;
    let time = 0;

    const animate = () => {

      const width = window.innerWidth;
      const height = window.innerHeight;

      // Primary wave
      let path = "";
      for (let x = 0; x <= width; x += 20) {
        const y =
          height / 2 +
          Math.sin(x * 0.01 + time) * 100;

        path +=
          x === 0
            ? `M ${x} ${y}`
            : ` L ${x} ${y}`;
      }

      if (pathRef.current) {
        pathRef.current.setAttribute("d", path);
      }

      // Secondary subtle wave (offset)
      let path2 = "";
      for (let x = 0; x <= width; x += 20) {
        const y =
          height / 2 +
          Math.sin(x * 0.008 + time * 0.7 + 1.5) * 60;

        path2 +=
          x === 0
            ? `M ${x} ${y}`
            : ` L ${x} ${y}`;
      }

      if (path2Ref.current) {
        path2Ref.current.setAttribute("d", path2);
      }

      time += 0.008;

      animationFrame =
        requestAnimationFrame(animate);
    };

    animate();

    return () =>
      cancelAnimationFrame(animationFrame);

  }, []);

  return (

    <svg
      className="
        absolute
        inset-0
        w-full
        h-full
        z-0
      "
    >

      <path
        ref={pathRef}
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="1"
        fill="none"
      />

      <path
        ref={path2Ref}
        stroke="rgba(0,0,0,0.06)"
        strokeWidth="0.8"
        fill="none"
      />

    </svg>

  );
}