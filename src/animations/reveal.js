import gsap from "gsap";

import { random, randomPoint } from "../utils/math/random";
import { randomSeeds } from "../utils/math/randomSeeds";

const TOTAL_REVEAL_TIME = 2.4;

const MOVE_DURATION = 0.45;
const ENERGY_DURATION = 0.12;
const CORE_DELAY = 0.08;

export function createRevealTimeline(pixels) {

  //----------------------------------------
  // Timeline
  //----------------------------------------

  const tl = gsap.timeline({
    delay: 0.2
  });

  //----------------------------------------
  // Píxeles activos
  //----------------------------------------

  const active = pixels.filter(pixel =>

    pixel.active &&
    pixel.wrapper &&
    pixel.energy &&
    pixel.core

  );

  if (!active.length) return tl;

  //----------------------------------------
  // Semillas
  //----------------------------------------

  const seeds = randomSeeds(active, 3);

  //----------------------------------------
  // Calcular orden de aparición
  //----------------------------------------

  const reveal = active.map(pixel => {

    const distance = Math.min(

      ...seeds.map(seed =>

        Math.hypot(

          pixel.globalX - seed.globalX,
          pixel.globalY - seed.globalY

        )

      )

    );

    return {

      pixel,

      value:

        distance +

        random(-1.5, 1.5)

    };

  });

  //----------------------------------------
  // Ordenar
  //----------------------------------------

  reveal.sort((a, b) => a.value - b.value);

  //----------------------------------------
  // Estado inicial
  //----------------------------------------

  reveal.forEach(({ pixel }) => {

    const point = randomPoint(18);

    gsap.set(pixel.wrapper, {

      x: point.x,
      y: point.y,

      rotation: random(-25, 25),

      scale: .25

    });

    gsap.set(pixel.energy, {

      opacity: 0,

      scale: .5

    });

    gsap.set(pixel.core, {

      opacity: 0,

      scale: 1

    });

  });

  //----------------------------------------
  // Timeline
  //----------------------------------------

  reveal.forEach(({ pixel }, index) => {

    const time =
      (index / reveal.length) *
      TOTAL_REVEAL_TIME;

    //------------------------------------
    // Energía
    //------------------------------------

    tl.fromTo(

      pixel.energy,

      {

        opacity: 0,

        scale: .5

      },

      {

        opacity: 1,

        scale: 1.3,

        duration: ENERGY_DURATION,

        ease: "power2.out",

        repeat: 1,

        yoyo: true

      },

      time

    );

    //------------------------------------
    // Movimiento
    //------------------------------------

    tl.to(

      pixel.wrapper,

      {

        x: 0,

        y: 0,

        rotation: 0,

        scale: 1,

        duration: MOVE_DURATION,

        ease: "expo.out"

      },

      time

    );

    //------------------------------------
    // Core
    //------------------------------------

    tl.to(

      pixel.core,

      {

        opacity: 1,

        duration: .04

      },

      time + CORE_DELAY

    );

    //------------------------------------
    // Bounce
    //------------------------------------

    tl.fromTo(

      pixel.core,

      {

        scale: 1.15

      },

      {

        scale: 1,

        duration: .18,

        ease: "back.out(2)"

      },

      time + CORE_DELAY

    );

  });

  return tl;

}