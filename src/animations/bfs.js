export function propagate(seeds) {

  const queue = [...seeds];

  const visited = new Set();
  const waves = new Map();

  let maxLevel = 0;

  //----------------------------------------
  // Semillas
  //----------------------------------------

  seeds.forEach(seed => {

    visited.add(seed.id);

    waves.set(seed.id, {
      level: 0,
      parent: null
    });

  });

  //----------------------------------------
  // BFS
  //----------------------------------------

  while (queue.length) {

    const pixel = queue.shift();

    const current = waves.get(pixel.id);

    pixel.neighbors.forEach(neighbor => {

      if (visited.has(neighbor.id)) return;

      visited.add(neighbor.id);

      const level = current.level + 1;

      maxLevel = Math.max(maxLevel, level);

      waves.set(neighbor.id, {
        level,
        parent: pixel
      });

      queue.push(neighbor);

    });

  }

  return {
    waves,
    maxLevel
  };

}