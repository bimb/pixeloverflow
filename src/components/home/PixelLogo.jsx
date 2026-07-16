import { useEffect, useState } from "react";
import { useHero } from "./HeroProvider";
import PixelText from "../pixel/PixelText";

const LETTER_WIDTH = 8;
const LETTER_GAP = 1;
const MAX_PIXEL_SIZE = 12;
const MIN_PIXEL_SIZE = 4;

export default function PixelLogo() {

  const { finishRegistration } = useHero();

  const text = "pixeloverflow";

  const [pixelSize, setPixelSize] = useState(MAX_PIXEL_SIZE);

  useEffect(() => {

    const updateSize = () => {

      const availableWidth = window.innerWidth * 0.9;

      const totalColumns =
        (text.length * LETTER_WIDTH) +
        ((text.length - 1) * LETTER_GAP);

      const size = Math.floor(
        availableWidth / totalColumns
      );

      setPixelSize(
        Math.max(
          MIN_PIXEL_SIZE,
          Math.min(MAX_PIXEL_SIZE, size)
        )
      );

    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () =>
      window.removeEventListener("resize", updateSize);

  }, []);

  useEffect(() => {

    const frame = requestAnimationFrame(() => {
      finishRegistration();
    });

    return () => cancelAnimationFrame(frame);

  }, [finishRegistration]);

  return (
    <div className="pixel-logo">
      <PixelText
        text={text}
        size={pixelSize}
      />
    </div>
  );

}