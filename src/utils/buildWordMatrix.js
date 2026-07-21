import { pixelFont } from "../data/pixelFont";
import { PIXEL } from "../theme";

export const FONT = {
    letterWidth: 8,
    letterHeight: 8
};

export function getWordColumns(text) {

    return (
        text.length * FONT.letterWidth +
        (text.length - 1) * PIXEL.letterGap
    );

}

export function buildWordMatrix(text) {

    const rows = Array.from(
        { length: FONT.letterHeight },
        () => []
    );

    [...text].forEach((character, index) => {

        const matrix =
            pixelFont[character] ??
            pixelFont["?"];

        matrix.forEach((row, y) => {

            rows[y].push(...row);

            if (index < text.length - 1) {

                rows[y].push(
                    ...Array(PIXEL.letterGap).fill(0)
                );

            }

        });

    });

    return rows;

}