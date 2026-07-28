import { useEffect, useRef } from "react";
import { useMenu } from "./MenuContext";

export default function MenuPixelModule({ pixel, size }) {

  const wrapperRef = useRef(null);
  const coreRef = useRef(null);

  const {
    registerPixel,
    unregisterPixel
  } = useMenu();

  useEffect(() => {

    if (!pixel.active || !coreRef.current) return;

    registerPixel(pixel.id, coreRef.current);

    return () => unregisterPixel(pixel.id);

  }, [pixel.id, pixel.active, registerPixel, unregisterPixel]);

  return (
    <div
      ref={wrapperRef}
      className="menu-pixel"
      style={{
        width: size,
        height: size,
      }}
    >
      {pixel.active && (
        <div
          ref={coreRef}
          className="menu-core"
        />
      )}
    </div>
  );
}