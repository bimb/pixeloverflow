import { useState } from "react";

import "../styles/designer.css";

import PixelGrid from "../components/designer/PixelGrid";
import Preview from "../components/designer/Preview";
import Toolbar from "../components/designer/Toolbar";

import usePixelGrid from "../hooks/usePixelGrid";

export default function Designer() {

  const rows = 8;
  const cols = 8;

  const [currentLetter, setCurrentLetter] = useState("p");

  const {
    grid,
    togglePixel,
    clearGrid
  } = usePixelGrid(rows, cols);

  function exportLetter() {

    const code = `${currentLetter}: ${JSON.stringify(grid, null, 2)},`;

    navigator.clipboard.writeText(code);

    console.log(code);

  }

  return (

    <main className="designer-page">

      <div className="designer-container">

        <h1>Pixel Font Designer</h1>

        <div className="designer-layout">

          <PixelGrid
            grid={grid}
            togglePixel={togglePixel}
            cols={cols}
          />

          <Preview matrix={grid} />

        </div>

        <Toolbar
          currentLetter={currentLetter}
          setCurrentLetter={setCurrentLetter}
          clearGrid={clearGrid}
          exportLetter={exportLetter}
        />

      </div>

    </main>

  );

}