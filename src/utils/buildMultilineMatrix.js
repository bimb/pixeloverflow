import { buildWordMatrix } from "./buildWordMatrix";
import { PIXEL } from "../theme";

export function buildMultilineMatrix(lines = []) {

    if (!lines.length) return [];

    const matrices = lines.map(buildWordMatrix);

    const width = Math.max(
        ...matrices.map(matrix => matrix[0].length)
    );

    const result = [];

    matrices.forEach((matrix, index) => {

        matrix.forEach(row => {

            const paddingLeft = Math.floor(
                (width - row.length) / 2
            );

            const paddingRight =
                width - row.length - paddingLeft;

            result.push([
                ...new Array(paddingLeft).fill(0),
                ...row,
                ...new Array(paddingRight).fill(0)
            ]);

        });

        if (index < matrices.length - 1) {

            for (let i = 0; i < PIXEL.lineGap; i++) {

                result.push(
                    new Array(width).fill(0)
                );

            }

        }

    });

    return result;

}