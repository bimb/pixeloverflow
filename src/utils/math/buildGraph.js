export function buildGraph(pixels) {

  const active = pixels.filter(pixel => pixel.active);

  const grid = new Map();

  //----------------------------------------
  // Índice global
  //----------------------------------------

  active.forEach(pixel => {

    pixel.neighbors = [];

    grid.set(
      `${pixel.globalX},${pixel.globalY}`,
      pixel
    );

  });

  //----------------------------------------
  // Vecindad (8 direcciones)
  //----------------------------------------

  const directions = [
    [-1, 0],
    [ 1, 0],
    [ 0,-1],
    [ 0, 1],

    [-1,-1],
    [ 1,-1],
    [-1, 1],
    [ 1, 1],
  ];

  //----------------------------------------
  // Conectar
  //----------------------------------------

  active.forEach(pixel => {

    directions.forEach(([dx, dy]) => {

      const neighbor = grid.get(
        `${pixel.globalX + dx},${pixel.globalY + dy}`
      );

      if (neighbor) {
        pixel.neighbors.push(neighbor);
      }

    });

  });

  connectCharacters(active);

  return active;

}

import { connectCharacters } from "./connectCharacters";