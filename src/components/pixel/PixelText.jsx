import PixelCharacter from "./PixelCharacter";

const LETTER_WIDTH = 8;
const LETTER_GAP = 1;

export default function PixelText({
  text,
  size = 12
}) {

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      {[...text].map((letter, index) => (

        <PixelCharacter
          key={index}

          character={letter}

          characterIndex={index}

          offsetX={index * (LETTER_WIDTH + LETTER_GAP)}
          offsetY={0}

          size={size}
        />

      ))}
    </div>
  );

}