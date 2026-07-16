
const DIRECTIONS = [
  [-1, 0],
  [ 1, 0],
  [ 0,-1],
  [ 0, 1],

  // Diagonales
  [-1,-1],
  [ 1,-1],
  [-1, 1],
  [ 1, 1],
];

export function buildGraph(pixels) {

  const active = pixels.filter(pixel => pixel.active);

  const grid = new Map();

  //----------------------------------------
  // Índice
  //----------------------------------------

  active.forEach(pixel => {

    pixel.neighbors = [];

    grid.set(
      `${pixel.globalX},${pixel.globalY}`,
      pixel
    );

  });

//----------------------------------------
// Conectar por distancia
//----------------------------------------

const MAX_DISTANCE = 1.5;

active.forEach(pixel => {

  pixel.neighbors = [];

  active.forEach(other => {

    if (pixel === other) return;

    const distance = Math.hypot(
      pixel.globalX - other.globalX,
      pixel.globalY - other.globalY
    );

    if (distance <= MAX_DISTANCE) {
      pixel.neighbors.push(other);
    }

  });

});

  //----------------------------------------
  // Puentes entre letras
  //----------------------------------------

  let edges = 0;

active.forEach(pixel => {
  edges += pixel.neighbors.length;
});



  return active;



}