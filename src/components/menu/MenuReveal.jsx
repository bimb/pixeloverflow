import { useEffect } from "react";
import { useMenu } from "./MenuContext";
import {
  revealMenu,
  animateToClose,
  animateToMenu,
} from "./menuAnimations";

export default function MenuReveal({ open }) {

  const { getPixels } = useMenu();

  // Intro
  useEffect(() => {
    revealMenu(getPixels());
  }, []);

  // Morph
  useEffect(() => {

    const pixels = getPixels();

    if (open) {
      animateToClose(pixels);
    } else {
      animateToMenu(pixels);
    }

  }, [open]);

  return null;
}