/* ════════════════════════════════════════════════════
   $VOID — animations.js
   
   ANIMATION SEQUENCE (matching reference video):
   ─────────────────────────────────────────────────
   0.0s  Loader shows with fill bar
   1.65s Loader fades out
   1.75s Vortex scales up from 0 + fades in (1.1s)
   2.00s HYPER slams down from top (power4, 0.9s)
   2.55s VOID slams down (power4, 0.9s)
   2.85s RUGPROOF badge bounces in (back.out, 0.6s)
   3.10s JOIN THE CULT slides right-in (0.5s)
   3.25s Description fades up (0.7s)
   3.50s BUY NOW button appears (0.6s)
   3.65s STAKE button appears (0.6s)
   3.40s Left coin slides in from left (1.0s)
   3.55s Right coin slides in from right (1.0s)
   3.80s Clouds fade up (1.2s)
   
   ONGOING:
   - Vortex: slow 30s rotation + breathe scale
   - Clouds: gentle 8-10s yoyo drift
   - Coins: 4-5s float up/down + subtle rotate
   - Particles: rising acid dots in hero
   - Mouse parallax: vortex / coins / clouds depth
   - Magnetic buttons: push/pull on hover
   - Scramble: card title text on hover
   - Tilt: 3D tilt on explore cards (desktop)
   - Glitch: subtle hero title glitch every 3.5s
════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined") {
    console.warn("GSAP not loaded");
    return;
  }
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Perf tweak
  if (window.innerWidth <= 375)      gsap.globalTimeline.timeScale(0.87);
  else if (window.innerWidth <= 768) gsap.globalTimeline.timeScale(0.94);

  // Run all
  runVortex();
  runClouds();
  runCoins();
  runParticles();
  runEntrance();          // big sequenced intro
  runMouseParallax();
  runMagnetic();
  runScramble();
  runTilt();
  runGlitch();
  runScrollReveal();
});

/* ════════════════════════════
   VORTEX — rotation + breathe
════════════════════════════ */
function runVortex() {

    const img = document.getElementById("vortexImg");
    if (!img) return;

    // Rotate right 5s → left 5s → repeat
    gsap.to(img, {
        rotation: 25,
        duration: 20,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
    });

    // Breathing scale
    gsap.to(img, {
        scale: 2.00,
        duration: 5,
        ease: "sine.inOut",
        repeat: 0,
        yoyo: true
    });

}

/* ════════════════════════════
   CLOUDS — ambient drift
════════════════════════════ */
function runClouds() {
  const cl = document.getElementById("clLeft");
  const cr = document.getElementById("clRight");
  if (cl) gsap.to(cl, { y: -30, x: 18,  duration: 9,   repeat: -1, yoyo: true, ease: "sine.inOut" });
  if (cr) gsap.to(cr, { y: -24, x: -16, duration: 10.5,repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.3 });
}


/* ════════════════════════════
   COINS — float + rotate
════════════════════════════ */
function runCoins() {
  const cl = document.getElementById("coinL");
  const cr = document.getElementById("coinR");
  if (cl) {
    gsap.to(cl, { y: -24, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to(cl, { rotation:  7, duration: 5.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }
  if (cr) {
    gsap.to(cr, { y: -20, duration: 5,   repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1 });
    gsap.to(cr, { rotation: -6, duration: 6.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }
}

/* ════════════════════════════
   PARTICLES — acid dots rise
════════════════════════════ */
function runParticles() {
  const hero = document.getElementById("hero");
  if (!hero) return;
  const count = window.innerWidth <= 375 ? 25 : (window.innerWidth <= 768 ? 40 : 60);

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    const sz = 1 + Math.random() * 2.5;
    Object.assign(p.style, {
      position: "absolute",
      width: sz + "px", height: sz + "px",
      borderRadius: "50%",
      background: "#d9ff00",
      pointerEvents: "none",
      left: Math.random() * 100 + "%",
      top:  (40 + Math.random() * 60) + "%",
      opacity: (0.2 + Math.random() * 0.65).toString(),
      zIndex: "4"
    });
    hero.appendChild(p);

    gsap.to(p, {
      y: -(90 + Math.random() * 130),
      x: (Math.random() - 0.5) * 55,
      opacity: 0,
      duration: 5 + Math.random() * 8,
      delay: Math.random() * 5,
      repeat: -1,
      ease: "none",
      onRepeat() {
        gsap.set(p, {
          left: Math.random() * 100 + "%",
          top: "100%",
          opacity: 0.2 + Math.random() * 0.65
        });
      }
    });
  }
}

/* ════════════════════════════
   HERO ENTRANCE SEQUENCE
   Matches video timing exactly
════════════════════════════ */
function runEntrance() {
  const vWrap   = document.getElementById("vortexWrap");
  const hyper   = document.getElementById("htHyper");
  const voidEl  = document.getElementById("htVoid");
  const rp      = document.getElementById("rp");
  const cult    = document.getElementById("cultRow");
  const desc    = document.getElementById("heroDesc");
  const btns    = document.getElementById("heroBtns");
  const coinL   = document.getElementById("coinL");
  const coinR   = document.getElementById("coinR");
  const clLeft  = document.getElementById("clLeft");
  const clRight = document.getElementById("clRight");

  // ── Set initial hidden states ──
  if (vWrap)  gsap.set(vWrap,  { scale: 0.55, opacity: 0 });
  if (hyper)  gsap.set(hyper,  { opacity: 0, y: -90, skewX: -4 });
  if (voidEl) gsap.set(voidEl, { opacity: 0, y: 90, skewX: 4 });
  if (rp)     gsap.set(rp,     { opacity: 0, scale: 0.4, rotation: 15 });
  if (cult)   gsap.set(cult,   { opacity: 0, x: 55 });
  if (desc)   gsap.set(desc,   { opacity: 0, y: 28 });
  const btnEls = btns ? btns.querySelectorAll("button") : [];
  btnEls.forEach(b => gsap.set(b, { opacity: 0, y: 28 }));
  if (coinL)  gsap.set(coinL,  { opacity: 0, x: -70, y: -20 });
  if (coinR)  gsap.set(coinR,  { opacity: 0, x: 70 });
  if (clLeft)  gsap.set(clLeft,  { opacity: 0 });
  if (clRight) gsap.set(clRight, { opacity: 0 });

  const delay = 1.75; // starts after loader fades

  const tl = gsap.timeline({ delay });

  // 1. Vortex materializes — scales up + fades
  tl.to(vWrap, {
    scale: 1, opacity: 1,
    duration: 1.1, ease: "power3.out"
  })

  // 2. HYPER slams down from top
  .to(hyper, {
    opacity: 1, y: 0, skewX: 0,
    duration: 0.85, ease: "power4.out"
  }, "-=0.55")

  // 3. VOID slams up from bottom
  .to(voidEl, {
    opacity: 1, y: 0, skewX: 0,
    duration: 0.85, ease: "power4.out"
  }, "-=0.62")

  // 4. Rugproof badge bounces in
  .to(rp, {
    opacity: 1, scale: 1, rotation: -5,
    duration: 0.58, ease: "back.out(2.8)"
  }, "-=0.45")

  // 5. JOIN THE CULT slides from right
  .to(cult, {
    opacity: 1, x: 0,
    duration: 0.50, ease: "power3.out"
  }, "-=0.30")

  // 6. Description fades up
  .to(desc, {
    opacity: 1, y: 0,
    duration: 0.68, ease: "power3.out"
  }, "-=0.20")

  // 7. Buttons stagger up
  .to(Array.from(btnEls), {
    opacity: 1, y: 0,
    duration: 0.58, stagger: 0.12, ease: "power3.out"
  }, "-=0.42")

  // 8. Coins slide in
  .to(coinL, {
    opacity: 1, x: 0, y: 0,
    duration: 0.95, ease: "power3.out"
  }, "-=0.85")
  .to(coinR, {
    opacity: 1, x: 0,
    duration: 0.95, ease: "power3.out"
  }, "-=0.78")

  // 9. Clouds fade up
  .to([clLeft, clRight], {
    opacity: 1,
    duration: 1.2, ease: "power2.out"
  }, "-=0.85");
}

/* ════════════════════════════
   MOUSE PARALLAX (desktop)
════════════════════════════ */
function runMouseParallax() {
  if (window.innerWidth <= 768) return;

  const vWrap  = document.getElementById("vortexWrap");
  const coinL  = document.getElementById("coinL");
  const coinR  = document.getElementById("coinR");
  const clLeft = document.getElementById("clLeft");
  const clRight= document.getElementById("clRight");
  const glow   = document.querySelector(".hero-bg-glow");

  document.addEventListener("mousemove", e => {
    const x = e.clientX / window.innerWidth  - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    if (vWrap)  gsap.to(vWrap,  { x: x * 24,  y: y * 18,  duration: 1.3, ease: "power1.out" });
    if (coinL)  gsap.to(coinL,  { x: x * 40,  y: y * 24,  duration: 1.0, ease: "power2.out" });
    if (coinR)  gsap.to(coinR,  { x: x * -38, y: y * -20, duration: 1.0, ease: "power2.out" });
    if (clLeft) gsap.to(clLeft, { x: x * 18,  y: y * 12,  duration: 1.6, ease: "power1.out" });
    if (clRight)gsap.to(clRight,{ x: x * -18, y: y * 12,  duration: 1.6, ease: "power1.out" });
    if (glow)   gsap.to(glow,   { x: x * 55,  y: y * 55,  duration: 2.0, ease: "power1.out" });
  });
}

/* ════════════════════════════
   MAGNETIC BUTTONS
════════════════════════════ */
function runMagnetic() {
  if (window.innerWidth <= 768) return;
  document.querySelectorAll(".btn-primary, .btn-secondary, .btn-connect").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width  / 2) * 0.30;
      const y = (e.clientY - r.top  - r.height / 2) * 0.30;
      gsap.to(btn, { x, y, duration: 0.35, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" });
    });
  });
}

/* ════════════════════════════
   TEXT SCRAMBLE on card hover
════════════════════════════ */
function runScramble() {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@!";
  document.querySelectorAll(".card-name").forEach(el => {
    const orig = el.innerText;
    let iv = null;
    el.closest(".card").addEventListener("mouseenter", () => {
      clearInterval(iv);
      let i = 0;
      iv = setInterval(() => {
        el.innerText = orig.split("").map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < i) return orig[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join("");
        i += 0.45;
        if (i >= orig.length) { el.innerText = orig; clearInterval(iv); }
      }, 38);
    });
  });
}

/* ════════════════════════════
   3D CARD TILT (desktop)
════════════════════════════ */
function runTilt() {
  if (window.innerWidth <= 768) return;
  document.querySelectorAll(".card").forEach(card => {
    card.style.transformStyle = "preserve-3d";
    card.addEventListener("mousemove", e => {
      const r  = card.getBoundingClientRect();
      const rx = -((e.clientY - r.top  - r.height / 2) / 17);
      const ry =  ((e.clientX - r.left - r.width  / 2) / 17);
      gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 850, duration: 0.38, ease: "power2.out" });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
    });
  });
}

/* ════════════════════════════
   HERO TITLE GLITCH
════════════════════════════ */
function runGlitch() {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  setInterval(() => {
    gsap.to(title, {
      x: (Math.random() - 0.5) * 5,
      skewX: (Math.random() - 0.5) * 2,
      duration: 0.05,
      ease: "none",
      onComplete: () => gsap.to(title, { x: 0, skewX: 0, duration: 0.12 })
    });
  }, 3600);
}

/* ════════════════════════════
   SCROLL REVEAL via GSAP
════════════════════════════ */
function runScrollReveal() {
  // Stats
  document.querySelectorAll(".stat").forEach((el, i) => {
    el.classList.add("rv");
    gsap.from(el, {
      opacity: 0, y: 50, duration: 0.85,
      delay: i * 0.10,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%" }
    });
  });

  // Explore title
  const ettl = document.getElementById("exploreTtl");
  if (ettl) {
    gsap.from(ettl, {
      opacity: 0, x: -60, duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: ettl, start: "top 90%" }
    });
  }

  // Cards stagger
  document.querySelectorAll(".card").forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 45, duration: 0.75,
      delay: (i % 3) * 0.10,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" }
    });
  });
}
