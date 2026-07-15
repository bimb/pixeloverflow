import { useEffect } from "react";
import { useHero } from "./HeroProvider";
import PixelText from "../pixel/PixelText";

export default function PixelLogo() {
  const { finishRegistration } = useHero();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      finishRegistration();
    });

    return () => cancelAnimationFrame(frame);
  }, [finishRegistration]);

  return (
    <div className="pixel-logo">
      <PixelText
        text="pixeloverflow"
        size={12}
      />
    </div>
  );
}