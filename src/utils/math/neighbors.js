export function getNeighbors(center, pixels) {

  return pixels.filter(pixel => {

    if (!pixel.active) return false;

    if (pixel.id === center.id) return false;

    const dx = Math.abs(pixel.x - center.x);
    const dy = Math.abs(pixel.y - center.y);

    return (
      dx <= 1 &&
      dy <= 1 &&
      (dx + dy > 0)
    );

  });

}