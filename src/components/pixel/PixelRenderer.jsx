import PixelModule from "./PixelModule";
import { matrixToPixels } from "../../utils/matrix";

export default function PixelRenderer({
  matrix = [],
  pixelSize = 8,
  characterIndex,

  offsetX = 0,
  offsetY = 0,

}) {

  if (!matrix.length) return null;

  const cols = matrix[0].length;

  const pixels = matrixToPixels(
    matrix,
    characterIndex,
    offsetX,
    offsetY
  );

  return (
    <div
      className="pixel-renderer"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${pixelSize}px)`,
      }}
    >
      {pixels.map(pixel => (

        <PixelModule
          key={pixel.id}
          pixel={pixel}
          size={pixelSize}
        />

      ))}
    </div>
  );

}