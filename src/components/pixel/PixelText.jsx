import PixelRenderer from "./PixelRenderer";
import { buildWordMatrix } from "../../utils/buildWordMatrix";

export default function PixelText({
  text,
  size = 12
}) {

  const matrix = buildWordMatrix(text);

  return (
    <PixelRenderer
      matrix={matrix}
      pixelSize={size}
    />
  );

}