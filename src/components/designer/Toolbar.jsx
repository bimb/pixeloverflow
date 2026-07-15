export default function Toolbar({

    currentLetter,

    setCurrentLetter,

    clearGrid,

    exportLetter

}){

    return(

        <div className="toolbar">

            <label>

                Carácter

            </label>

            <input

                value={currentLetter}

                maxLength={1}

                onChange={(e)=>

                    setCurrentLetter(

                        e.target.value.toLowerCase()

                    )

                }

            />

            <button onClick={clearGrid}>

                Limpiar

            </button>

            <button onClick={exportLetter}>

                Exportar

            </button>

        </div>

    )

}