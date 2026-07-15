import { useLayoutEffect } from "react";
import { useHero } from "./HeroProvider";
import { createRevealTimeline } from "../../animations/reveal";

export default function PixelReveal() {

  const {
    ready,
    getPixels
  } = useHero();

  useLayoutEffect(() => {

    if (!ready) return;

    const pixels = getPixels();

    if (pixels.length === 0) return;

    const active = pixels.filter(p => p.active);

    if (active.length === 0) return;

    const tl = createRevealTimeline(pixels);

    return () => tl.kill();

  }, [ready, getPixels]);

  return null;

}