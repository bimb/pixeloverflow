import PixelRenderer from "./PixelRenderer";

import { buildWordMatrix } from "../../utils/buildWordMatrix";
import { buildMultilineMatrix } from "../../utils/buildMultilineMatrix";

export default function PixelText({

    text,

    lines,

    size = 12

}) {

    const matrix = lines
        ? buildMultilineMatrix(lines)
        : buildWordMatrix(text);

    return (

        <PixelRenderer
            matrix={matrix}
            pixelSize={size}
        />

    );

}