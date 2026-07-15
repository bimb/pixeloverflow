export function graphLevels(active, waves) {

  const levels = new Map();

  active.forEach(pixel => {

    const level =
      waves.get(pixel.id)?.level ?? 0;

    if (!levels.has(level)) {
      levels.set(level, []);
    }

    levels.get(level).push(pixel);

  });

  return [...levels.entries()]
    .sort((a,b)=>a[0]-b[0]);

}