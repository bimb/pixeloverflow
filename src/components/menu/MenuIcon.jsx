import MenuLine from "./MenuLine";
import { menuLines } from "./menuData";
import MenuReveal from "./MenuReveal";

export default function MenuIcon({ open }) {
  return (
    <div className={`menu-icon ${open ? "is-open" : ""}`}>

      <MenuReveal />

{menuLines.map((matrix, index) => (
  <MenuLine
    key={index}
    matrix={matrix}
    idPrefix={`line-${index}-`}
  />
))}

    </div>
  );
}