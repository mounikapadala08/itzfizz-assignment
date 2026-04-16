gsap.registerPlugin(ScrollTrigger);

// 🔹 Title animation
gsap.to(".title", {
  opacity: 1,
  y: -20,
  duration: 1,
  ease: "power2.out"
});

// 🔹 Stats animation
gsap.to(".stats div", {
  opacity: 1,
  y: -10,
  stagger: 0.3,
  delay: 0.5,
  ease: "power2.out"
});


let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.5
  }
});

// Step 1 → move right (straight)
tl.to(".car", {
  x: () => window.innerWidth - document.querySelector(".car").offsetWidth - 20,
  ease: "power1.out",
  duration: 1
})

// Step 2 → move down + fade
.to(".car", {
  y: 250,
  opacity: 0.3,
  ease: "power1.out",
  duration: 1
})

// Step 3 → fully disappear
.to(".car", {
  opacity: 0,
  duration: 0.5
});