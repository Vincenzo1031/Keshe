(() => {
  const stage = document.getElementById("stage");
  const openBtn = document.getElementById("openBtn");
  const replayBtn = document.getElementById("replayBtn");
  const letter = document.getElementById("letter");

  if (!stage || !openBtn || !letter) {
    console.error("Missing required elements. Check IDs: stage, openBtn, letter.");
    return;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let isAnimating = false;
  let isOpen = false;

  function openDoors() {
    if (isAnimating || isOpen) return;
    isAnimating = true;

    stage.classList.add("is-opening");

    if (prefersReduced) {
      stage.classList.add("doors-open", "show-letter");
      isOpen = true;
      isAnimating = false;
      openBtn.setAttribute("aria-expanded", "true");
      letter.focus({ preventScroll: true });
      return;
    }

    requestAnimationFrame(() => {
      stage.classList.add("doors-open");
    });

    // Reveal the letter after the doors are noticeably open (dramatic)
    setTimeout(() => {
      stage.classList.add("show-letter");
    }, 1200);

    // Finish animation state
    setTimeout(() => {
      isOpen = true;
      isAnimating = false;
      openBtn.setAttribute("aria-expanded", "true");
      letter.focus({ preventScroll: true });
      letter.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 1900);
  }

  function reset() {
    if (isAnimating) return;
    isAnimating = true;

    stage.classList.remove("show-letter", "doors-open", "is-opening");
    openBtn.setAttribute("aria-expanded", "false");

    setTimeout(() => {
      isOpen = false;
      isAnimating = false;
      openBtn.focus({ preventScroll: true });
      openBtn.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    }, prefersReduced ? 10 : 260);
  }

  openBtn.addEventListener("click", openDoors);

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      reset();
      setTimeout(openDoors, prefersReduced ? 20 : 380);
    });
  }

  /* Decorations */
  const petalsHost = document.querySelector(".petals");
  const sparklesHost = document.querySelector(".sparkles");

  const rand = (min, max) => Math.random() * (max - min) + min;

  function makePetals(count) {
    if (!petalsHost) return;
    petalsHost.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = `${rand(0, 100)}%`;
      p.style.width = `${rand(10, 22)}px`;
      p.style.height = `${rand(8, 18)}px`;
      p.style.animationDuration = `${rand(7, 16)}s`;
      p.style.animationDelay = `${rand(-16, 0)}s`;
      p.style.setProperty("--x", `${rand(-18, 18)}vw`);
      p.style.opacity = `${rand(0.55, 0.95)}`;
      petalsHost.appendChild(p);
    }
  }

  function makeSparkles(count) {
    if (!sparklesHost) return;
    sparklesHost.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      s.style.left = `${rand(2, 98)}%`;
      s.style.top = `${rand(5, 95)}%`;
      const size = rand(4, 7.5);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.animationDelay = `${rand(0, 2.8)}s`;
      s.style.animationDuration = `${rand(2.2, 4.2)}s`;
      s.style.opacity = `${rand(0.35, 0.9)}`;
      sparklesHost.appendChild(s);
    }
  }

  const prefersSmall = window.matchMedia("(max-width: 480px)").matches;
  makePetals(prefersReduced ? 12 : (prefersSmall ? 18 : 26));
  makeSparkles(prefersReduced ? 8 : (prefersSmall ? 12 : 18));

  let resizeT = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      const smallNow = window.matchMedia("(max-width: 480px)").matches;
      makePetals(prefersReduced ? 12 : (smallNow ? 18 : 26));
      makeSparkles(prefersReduced ? 8 : (smallNow ? 12 : 18));
    }, 160);
  });
})();
