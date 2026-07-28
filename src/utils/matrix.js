export function matrixToPixels(matrix, prefix = "") {

  const pixels = [];

  matrix.forEach((row, y) => {

    row.forEach((value, x) => {

      pixels.push({

          //--------------------------------------------------
          // Identidad
          //--------------------------------------------------

          id: `${prefix}${x}-${y}`,

          active: Boolean(value),

          //--------------------------------------------------
          // Posición
          //--------------------------------------------------

          x,
          y,

          globalX: x,
          globalY: y,

          //--------------------------------------------------
          // Grafo
          //--------------------------------------------------

          neighbors: [],

          //--------------------------------------------------
          // Estado
          //--------------------------------------------------

          revealed: false,

          opacity: 0,
          scale: 0,
          rotation: 0,

          offsetX: 0,
          offsetY: 0,

          velocityX: 0,
          velocityY: 0

      });

    });

  });

  return pixels;

}