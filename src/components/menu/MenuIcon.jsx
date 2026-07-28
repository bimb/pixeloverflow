import MenuLine from "./MenuLine";
import { menuLines, menuClose } from "./menuData";
import MenuReveal from "./MenuReveal";

export default function MenuIcon({ open }) {

  const lines = open ? menuClose : menuLines;


  return (
<div
  key={open ? "close" : "menu"}
  className={`menu-icon ${open ? "is-open" : ""}`}
>
  <MenuReveal open={open} />

  {lines.map((line, index) => (
    <MenuLine
      key={index}
      matrix={line}
      idPrefix={`line-${index}-`}
    />
  ))}
</div>
  );
}