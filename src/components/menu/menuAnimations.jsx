import gsap from "gsap";

export function revealMenu(pixels) {

const tl = gsap.timeline();

tl.fromTo(
  pixels,
  {
    opacity: 0,
    x: () => gsap.utils.random(-20, 20),
    y: () => gsap.utils.random(-20, 20),
    scale: 0,
    rotation: () => gsap.utils.random(-180, 180),
    backgroundColor: "#25DFFA"
  },
  {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    backgroundColor: "#25DFFA",
    duration: 0.6,
    ease: "power2.out",
    stagger: {
      each: 0.015,
      from: "random"
    }
  }
);

// Mantener el azul un instante
tl.to({}, { duration: 0.2 });

tl.to(pixels, {
  backgroundColor: "#FF8ABD",
  duration: 0.2,
  stagger: 0.01
});

tl.to(pixels, {
  backgroundColor: "#000000",
  duration: 0.3,
  stagger: 0.01
});

}

export function animateToClose() {

  gsap.to(".menu-state-menu", {
    opacity: 0,
    scale: 0.75,
    rotation: -15,
    duration: 0.25,
    ease: "power2.out"
  });

  gsap.fromTo(
    ".menu-state-close",
    {
      opacity: 0,
      scale: 1.25,
      rotation: 15
    },
    {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.35,
      ease: "power2.out"
    }
  );

}

export function animateToMenu() {

  gsap.to(".menu-state-close", {
    opacity: 0,
    scale: 0.75,
    rotation: 15,
    duration: 0.25,
    ease: "power2.out"
  });

  gsap.fromTo(
    ".menu-state-menu",
    {
      opacity: 0,
      scale: 1.25,
      rotation: -15
    },
    {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.35,
      ease: "power2.out"
    }
  );

}