export function randomSeeds(
  active,
  count = 3
) {

  const available = [...active];
  const seeds = [];

  while (
    available.length &&
    seeds.length < count
  ) {

    const index = Math.floor(
      Math.random() * available.length
    );

    seeds.push(
      available.splice(index, 1)[0]
    );

  }

  return seeds;

}