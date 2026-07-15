export function distance(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;

  return Math.sqrt(dx * dx + dy * dy);
}

export function closestSeed(pixel, seeds) {

  let min = Infinity;

  for (const seed of seeds) {

    const d = distance(pixel, seed);

    if (d < min) {
      min = d;
    }

  }

  return min;

}