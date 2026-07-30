import { menuLines, menuClose } from "./menuData";
import MenuReveal from "./MenuReveal";
import PixelRenderer from "../pixel/PixelRenderer";
import MenuPixelModule from "./MenuPixelModule";

export default function MenuIcon({ open }) {

  return (
    <div className="menu-icon">

      <div className="menu-state menu-state-menu">
        {menuLines.map((matrix, index) => (
<PixelRenderer
  key={`menu-${index}`}
  matrix={matrix}
  pixelSize={4}
  Module={MenuPixelModule}
  idPrefix={`menu-${index}`}
/>
        ))}
      </div>

      <div className="menu-state menu-state-close">
        {menuClose.map((matrix, index) => (
<PixelRenderer
  key={`close-${index}`}
  matrix={matrix}
  pixelSize={4}
  Module={MenuPixelModule}
  idPrefix={`close-${index}`}
/>
        ))}
      </div>

      <MenuReveal open={open} />

    </div>
  );
}