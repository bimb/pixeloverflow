import { useState } from "react";

function createEmptyGrid(rows, cols) {
  return Array.from(
    { length: rows },
    () => Array(cols).fill(false)
  );
}

export default function usePixelGrid(rows = 8, cols = 8) {
  const [grid, setGrid] = useState(() => createEmptyGrid(rows, cols));

  function togglePixel(row, col) {
    setGrid((previous) => {
      const next = previous.map((r) => [...r]);

      next[row][col] = !next[row][col];

      return next;
    });
  }

  function clearGrid() {
    setGrid(createEmptyGrid(rows, cols));
  }

  return {
    grid,
    togglePixel,
    clearGrid,
  };
}