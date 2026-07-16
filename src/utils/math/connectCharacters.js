export function connectCharacters(pixels) {

  const characters = new Map();

  pixels.forEach(pixel => {

    const character = Number(
      pixel.id.split("-")[0]
    );

    if (!characters.has(character)) {
      characters.set(character, []);
    }

    characters.get(character).push(pixel);

  });

  const groups = [...characters.values()];

  for (let i = 0; i < groups.length - 1; i++) {

    const current = groups[i];
    const next = groups[i + 1];

    //------------------------------------
    // Más a la derecha
    //------------------------------------

    const right = current.reduce((best, pixel) => {

      if (!best) return pixel;

      if (pixel.globalX > best.globalX) return pixel;

      return best;

    }, null);

    //------------------------------------
    // Más a la izquierda
    //------------------------------------

    const left = next.reduce((best, pixel) => {

      if (!best) return pixel;

      if (pixel.globalX < best.globalX) return pixel;

      return best;

    }, null);

    //------------------------------------

    if (!right || !left) continue;

    right.neighbors.push(left);
    left.neighbors.push(right);

  }

}