import { useEffect, useRef } from "react";
import { useHero } from "../home/HeroProvider";

export default function HeroPixelModule({
  pixel,
  size = 12
}) {

  const wrapperRef = useRef(null);

  const energyRef = useRef(null);

  const coreRef = useRef(null);

  const {
    registerPixel,
    unregisterPixel
  } = useHero();

  useEffect(() => {

    registerPixel({

      ...pixel,

      wrapper: wrapperRef.current,

      energy: energyRef.current,

      core: coreRef.current

    });

    return () => unregisterPixel(pixel.id);

  }, []);

  return (

    <div
  ref={wrapperRef}
  className="pixel-module"
  style={{
    width: size,
    height: size
  }}
>

  {pixel.active && (
    <>
      <div
        ref={energyRef}
        className="pixel-energy"
      />

      <div
        ref={coreRef}
        className="pixel-core"
      />
    </>
  )}

</div>

  );

}