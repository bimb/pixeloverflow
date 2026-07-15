import gsap from "gsap";

import { random, randomPoint } from "../utils/math/random";

import { buildGraph } from "../utils/math/buildGraph";
import { propagate } from "./bfs";
import { randomSeeds } from "../utils/math/randomSeeds";

export function createRevealTimeline(pixels) {

  const tl = gsap.timeline({
    delay: 0.2
  });

  //----------------------------------------
  // Activos
  //----------------------------------------

  const active = buildGraph(

    pixels.filter(pixel =>

      pixel.active &&
      pixel.wrapper &&
      pixel.core &&
      pixel.energy

    )

  );

  if (!active.length) return tl;

  //----------------------------------------
  // Semillas
  //----------------------------------------

  const seeds = randomSeeds(active, 3);

  //----------------------------------------
  // BFS
  //----------------------------------------

  const waves = propagate(seeds);

  //----------------------------------------
  // Estado inicial
  //----------------------------------------

  active.forEach(pixel => {

    const level = waves.get(pixel.id)?.level ?? 0;

    const point = randomPoint(
      18 + level * 1.5
    );

    gsap.set(pixel.wrapper, {

      x: point.x,
      y: point.y,

      rotation: random(-35, 35),

      scale: random(.2, .45)

    });

    gsap.set(pixel.energy, {

      opacity: 0,
      scale: .7

    });

    gsap.set(pixel.core, {

      opacity: 0,
      scale: 1

    });

  });

  //----------------------------------------
  // Reveal
  //----------------------------------------

  active.forEach(pixel => {

    const level = waves.get(pixel.id)?.level ?? 0;

    const time = level * .045;

    //------------------------------------
    // Vecinos
    //------------------------------------

    pixel.neighbors.forEach((neighbor, i) => {

      if (!neighbor.energy) return;

      tl.fromTo(

        neighbor.energy,

        {
          opacity: 0,
          scale: .6
        },

        {
          opacity: .45,
          scale: 1,
          duration: .05,
          repeat: 1,
          yoyo: true,
          ease: "power1.out"
        },

        time - .05 + i * .006

      );

    });

    //------------------------------------
    // Energía
    //------------------------------------

    tl.fromTo(

      pixel.energy,

      {
        opacity: 0,
        scale: .6
      },

      {
        opacity: 1,
        scale: 1.25,
        duration: .08,
        ease: "power2.out"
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

        duration: random(.35, .45),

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

      "<+=.08"

    );

    //------------------------------------
    // Apagar energía
    //------------------------------------

    tl.to(

      pixel.energy,

      {

        opacity: 0,

        duration: .08

      },

      "<"

    );

    //------------------------------------
    // Bounce
    //------------------------------------

    tl.to(

      pixel.core,

      {

        scale: 1.18,

        duration: .05,

        ease: "power2.out"

      },

      "<"

    );

    tl.to(

      pixel.core,

      {

        scale: 1,

        duration: .12,

        ease: "back.out(3)"

      }

    );

  });

  return tl;

}