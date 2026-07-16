import { pixelFont } from "../data/pixelFont";

const LETTER_WIDTH = 8;
const LETTER_GAP = 1;
const LETTER_HEIGHT = 8;

export function buildWordMatrix(text) {

  const rows = Array.from(
    { length: LETTER_HEIGHT },
    () => []
  );

  [...text].forEach((character, index) => {

    const matrix =
      pixelFont[character] ||
      pixelFont["?"];

    matrix.forEach((row, y) => {

      // Agregar la letra
      rows[y].push(...row);

      // Espacio entre letras
      if (index < text.length - 1) {

        rows[y].push(
          ...Array(LETTER_GAP).fill(0)
        );

      }

    });

  });

  

  return rows;

}