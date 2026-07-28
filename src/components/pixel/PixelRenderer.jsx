import HeroPixelModule from "./HeroPixelModule";
import { matrixToPixels } from "../../utils/matrix";
import { useMemo } from "react";

export default function PixelRenderer({
  matrix = [],
  pixelSize = 8,
  Module = HeroPixelModule,
  idPrefix = "",
}) {

  if (!matrix.length) return null;

  const cols = matrix[0].length;

const pixels = useMemo(
    () => matrixToPixels(matrix, idPrefix),
    [matrix, idPrefix]
);

  return (

    <div
        className="pixel-renderer"
        style={{
            gridTemplateColumns: `repeat(${cols}, ${pixelSize}px)`,
            gridAutoRows: `${pixelSize}px`
        }}
    >

      {pixels.map(pixel => (

        <Module
            key={`${pixel.id}-${cols}-${matrix.length}`}
            pixel={pixel}
            size={pixelSize}
        />

      ))}

    </div>

  );

}