export function propagate(seeds) {

  const queue = [...seeds];

  const visited = new Set();

  const waves = new Map();

  seeds.forEach(seed => {

    visited.add(seed.id);

    waves.set(seed.id, {
      level: 0,
      parent: null
    });

  });

  while (queue.length) {

    const pixel = queue.shift();

    const { level } = waves.get(pixel.id);

    pixel.neighbors.forEach(neighbor => {

      if (visited.has(neighbor.id)) return;

      visited.add(neighbor.id);

      waves.set(neighbor.id, {
        level: level + 1,
        parent: pixel
      });

      queue.push(neighbor);

    });

  }

  return waves;

}