import PixelRenderer from "../pixel/PixelRenderer";
import MenuPixelModule from "./MenuPixelModule";

export default function MenuLine({ matrix, idPrefix }) {
  return (
    <div className="menu-line">
<PixelRenderer
    matrix={matrix}
    pixelSize={4}
    Module={MenuPixelModule}
    idPrefix={idPrefix}
    stateKey={open ? "close" : "menu"}
/>
    </div>
  );
}