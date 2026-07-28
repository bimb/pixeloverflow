import { useEffect } from "react";
import { useMenu } from "./MenuContext";
import { revealMenu } from "./menuAnimations";

export default function MenuReveal() {
  const { getPixels } = useMenu();

useEffect(() => {
  const timer = setTimeout(() => {
    revealMenu(getPixels());
  }, 100);

  return () => clearTimeout(timer);
}, [getPixels]);

  return null;
}