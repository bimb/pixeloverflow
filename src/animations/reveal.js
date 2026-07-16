import gsap from "gsap";

import { random, randomPoint } from "../utils/math/random";
import { buildGraph } from "../utils/math/buildGraph";
import { propagate } from "./bfs";
import { randomSeeds } from "../utils/math/randomSeeds";

const TOTAL_REVEAL_TIME = 0.35;

const MOVE_DURATION = 0.45;
const ENERGY_DURATION = 0.12;
const CORE_DELAY = 0.06;

export function createRevealTimeline(pixels) {

  //------------------------------------------
  // Timeline
  //------------------------------------------

  const tl = gsap.timeline({
    delay: 0.2
  });

  //------------------------------------------
  // Píxeles activos
  //------------------------------------------

  const active = buildGraph(

    pixels.filter(pixel =>

      pixel.active &&
      pixel.wrapper &&
      pixel.energy &&
      pixel.core

    )

  );

  if (!active.length) return tl;

  //------------------------------------------
  // Semilla
  //------------------------------------------

  const seeds = randomSeeds(active, 1);

  //------------------------------------------
  // BFS
  //------------------------------------------

const {
  waves,
  maxLevel
} = propagate(seeds);


  //------------------------------------------
  // Estado inicial
  //------------------------------------------

  active.forEach(pixel => {

    const point = randomPoint(16);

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

  //------------------------------------------
  // Reveal
  //------------------------------------------

  const unreachable = active.filter(
  pixel => !waves.has(pixel.id)
);

  active.forEach(pixel => {

    const level =
      waves.get(pixel.id)?.level ?? 0;

    const time =
      (level / maxLevel) *
      TOTAL_REVEAL_TIME;

    //--------------------------------------
    // Energía
    //--------------------------------------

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
        ease: "power2.out"
      },

      time

    );

    //--------------------------------------
    // Movimiento
    //--------------------------------------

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

    //--------------------------------------
    // Core
    //--------------------------------------

    tl.to(

      pixel.core,

      {

        opacity: 1,

        duration: .04

      },

      time + CORE_DELAY

    );

    //--------------------------------------
    // Apagar energía
    //--------------------------------------

    tl.to(

      pixel.energy,

      {

        opacity: 0,

        duration: .08

      },

      time + CORE_DELAY

    );

    //--------------------------------------
    // Bounce
    //--------------------------------------

    tl.to(

      pixel.core,

      {

        scale: 1.15,

        duration: .05,

        ease: "power2.out"

      },

      time + CORE_DELAY

    );

    tl.to(

      pixel.core,

      {

        scale: 1,

        duration: .12,

        ease: "back.out(2)"

      },

      time + CORE_DELAY + .05

    );

  });

  return tl;

}