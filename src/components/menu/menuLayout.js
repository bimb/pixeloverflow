import { menuLines, menuClose } from "./menuData";

export function buildMenuLayout() {

  const pixels = [];

  const rows = Math.max(menuLines.length, menuClose.length);

  for (let y = 0; y < rows; y++) {

    const menuRow = menuLines[y]?.[0] ?? [];
    const closeRow = menuClose[y]?.[0] ?? [];

    const cols = Math.max(menuRow.length, closeRow.length);

    for (let x = 0; x < cols; x++) {

      pixels.push({

        id: `${x}-${y}`,

        // Estado inicial
        x,
        y,

        globalX: x,
        globalY: y,

        active: Boolean(menuRow[x]),

        // Destino
        menu: {
          x,
          y,
          active: Boolean(menuRow[x])
        },

        close: {
          x,
          y,
          active: Boolean(closeRow[x])
        }

      });

    }

  }

  return pixels;

}