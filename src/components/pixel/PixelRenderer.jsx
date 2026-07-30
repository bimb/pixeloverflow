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

const pixels = useMemo(() => {

  if (!matrix?.length) return [];

  // Ya es un layout de píxeles
  if (matrix[0]?.id) {
    return matrix;
  }

  // Es una matriz tradicional (Hero)
  return matrixToPixels(matrix, idPrefix);

}, [matrix, idPrefix]);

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

    key={pixel.id}

    pixel={pixel}

    size={pixelSize}

/>

      ))}

    </div>

  );

}