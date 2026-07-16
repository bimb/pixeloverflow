export function matrixToPixels(matrix) {

  const pixels = [];

  matrix.forEach((row, y) => {

    row.forEach((value, x) => {

      pixels.push({

        id: `${x}-${y}`,

        x,
        y,

        globalX: x,
        globalY: y,

        active: Boolean(value),

        neighbors: [],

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