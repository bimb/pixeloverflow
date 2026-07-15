function distance(a, b) {
  return Math.hypot(
    a.globalX - b.globalX,
    a.globalY - b.globalY
  );
}

export function connectCharacters(pixels) {

  const characters = new Map();

  //----------------------------------
  // Agrupar por letra
  //----------------------------------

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

  //----------------------------------
  // Conectar letra con letra
  //----------------------------------

  for (let i = 0; i < groups.length - 1; i++) {

    const current = groups[i];
    const next = groups[i + 1];

    let bestA = null;
    let bestB = null;
    let bestDistance = Infinity;

    current.forEach(a => {

      next.forEach(b => {

        const d = distance(a, b);

        if (d < bestDistance) {

          bestDistance = d;

          bestA = a;
          bestB = b;

        }

      });

    });

    if (bestA && bestB) {

      bestA.neighbors.push(bestB);
      bestB.neighbors.push(bestA);

    }

  }

}