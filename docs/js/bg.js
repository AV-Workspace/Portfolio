tsParticles.load("particles-js", {
  background: {
    color: "transparent",
  },
  particles: {
    number: {
      value: 120,
      density: {
        enable: true,
        area: 1000,
      },
    },
    color: {
      value: ["#00ffcc", "#00ccff", "#9900ff", "#ff33cc"],
    },
    shape: {
      type: "star",
    },
    opacity: {
      value: 0.5,
      random: {
        enable: true,
        minimumValue: 0.2,
      },
      animation: {
        enable: true,
        speed: 0.5,
        minimumValue: 0.1,
        sync: false,
      },
    },
    size: {
      value: { min: 2, max: 4 },
      animation: {
        enable: true,
        speed: 2,
        minimumValue: 1,
        sync: false,
      },
    },
    move: {
      enable: true,
      speed: 1,
      direction: "top",
      random: true,
      straight: false,
    },
    links: {
      enable: true,
      distance: 80, // how far apart particles can be and still connect
      color: "random", // line color
      opacity: 0.4, // line transparency
      width: 2, // line thickness
    },
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: ["bubble", "grab"],
      },
      onClick: {
        enable: false,
      },
      resize: true,
    },
    modes: {
      bubble: {
        distance: 250,
        size: 8,
        duration: 2,
        opacity: 0.8,
        speed: 2,
      },
      grab: {
        distance: 150,
        links: {
          opacity: 0.5,
        },
      },
    },
  },
  detectRetina: true,
});
