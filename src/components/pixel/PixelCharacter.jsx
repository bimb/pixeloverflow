import PixelRenderer from "./PixelRenderer";
import { pixelFont } from "../../data/pixelFont";

export default function PixelCharacter({
  character,
  characterIndex,

  offsetX = 0,
  offsetY = 0,

  size = 12,
}) {

  const matrix =
    pixelFont[character] ||
    pixelFont["?"];

  if (!matrix) {
    return null;
  }

  return (
    <PixelRenderer
      matrix={matrix}
      pixelSize={size}
      characterIndex={characterIndex}
      offsetX={offsetX}
      offsetY={offsetY}
    />
  );
}