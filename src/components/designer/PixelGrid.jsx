import PixelCell from "./PixelCell";

export default function PixelGrid({

    grid,

    togglePixel

}) {

    return (

        <div className="pixel-grid">

            {grid.map((row,rowIndex)=>

                row.map((active,colIndex)=>

                    <PixelCell
                        key={`${rowIndex}-${colIndex}`}
                        active={active}
                        onToggle={()=>togglePixel(rowIndex,colIndex)}
                    />

                )

            )}

        </div>

    );

}