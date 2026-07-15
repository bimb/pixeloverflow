export function matrixToPixels(
  matrix,
  characterIndex,
  offsetX = 0,
  offsetY = 0
) {

  const pixels = [];

  matrix.forEach((row, y) => {

    row.forEach((value, x) => {

      pixels.push({

        id: `${characterIndex}-${x}-${y}`,

        // Coordenadas locales
        x,
        y,

        // Coordenadas globales dentro de la palabra
        globalX: x + offsetX,
        globalY: y + offsetY,

        active: Boolean(value),

        neighbors: [],

        revealed: false,
        delay: 0,

        opacity: 0,
        scale: 0,
        rotation: 0,

        offsetX: 0,
        offsetY: 0,

        velocityX: 0,
        velocityY: 0,

      });

    });

  });

  return pixels;

}