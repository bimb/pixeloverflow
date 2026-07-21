import { useMemo } from "react";

import useContainerSize from "./useContainerSize";

import { getWordColumns } from "../utils/buildWordMatrix";
import { PIXEL } from "../theme";

const PADDING = 0.9;
const MULTILINE_BREAKPOINT = 430;

export default function useResponsivePixelSize(
    ref,
    text
) {

    const { width } = useContainerSize(ref);

    return useMemo(() => {

        if (!width) {

            return {
                pixelSize: PIXEL.maxSize,
                multiline: false
            };

        }

        const columns = getWordColumns(text);

        const availableWidth = width * PADDING;

        const pixelSize = Math.floor(
            availableWidth / columns
        );

        return {

            pixelSize: Math.max(
                PIXEL.minSize,
                Math.min(
                    PIXEL.maxSize,
                    pixelSize
                )
            ),

            multiline:
                width < MULTILINE_BREAKPOINT

        };

    }, [width, text]);

}