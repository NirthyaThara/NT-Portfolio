import { useEffect } from "react";

export default function ClickSpark() {

  useEffect(() => {

    const createSpark = (x, y) => {

      for (let i = 0; i < 12; i++) {

        const spark = document.createElement("span");

        spark.className = "spark";

        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;

        const angle = (Math.PI * 2 * i) / 12;
        const distance = 60;

        spark.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
        spark.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

        document.body.appendChild(spark);

        setTimeout(() => {
          spark.remove();
        }, 700);
      }
    };

    const handleClick = (e) => {
      createSpark(e.clientX, e.clientY);
    };

    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("click", handleClick);
    };

  }, []);

  return null;
}