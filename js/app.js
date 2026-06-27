/* ════════════════════════════════════════
   $VOID — app.js
════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavScroll();
  initBurger();
  initScrollReveal();
  initSmoothScroll();
  initCursor();
});

/* ── LOADER ── */
function initLoader() {
  const el = document.getElementById("loader");
  if (!el) return;
  window.addEventListener("load", () => {
    setTimeout(() => el.classList.add("gone"), 1650);
  });
  // fallback: remove after 3s regardless
  setTimeout(() => el && el.classList.add("gone"), 3000);
}

/* ── NAV SCROLL CLASS ── */
function initNavScroll() {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const check = () => nav.classList.toggle("scrolled", window.scrollY > 55);
  window.addEventListener("scroll", check, { passive: true });
  check();
}

/* ── BURGER / MOBILE MENU ── */
function initBurger() {
  const btn  = document.getElementById("burger");
  const drop = document.getElementById("mobileDrop");
  if (!btn || !drop) return;

  let open = false;
  btn.addEventListener("click", () => {
    open = !open;
    drop.classList.toggle("closed", !open);
    const s = btn.querySelectorAll("span");
    s[0].style.transform = open ? "translateY(7px) rotate(45deg)"  : "";
    s[1].style.opacity   = open ? "0" : "";
    s[2].style.transform = open ? "translateY(-7px) rotate(-45deg)" : "";
  });

  drop.querySelectorAll(".mdl").forEach(a => {
    a.addEventListener("click", () => {
      open = false;
      drop.classList.add("closed");
      const s = btn.querySelectorAll("span");
      s[0].style.transform = s[2].style.transform = "";
      s[1].style.opacity = "";
    });
  });
}

/* ── SCROLL REVEAL ── */
function initScrollReveal() {
  const items = document.querySelectorAll(".rv");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("on"); });
  }, { threshold: 0.11 });
  items.forEach(el => obs.observe(el));
}

/* ── SMOOTH SCROLL ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
    });
  });
}

/* ── CUSTOM CURSOR ── */
function initCursor() {
  const ring = document.getElementById("cRing");
  const dot  = document.getElementById("cDot");
  if (!ring || !dot || window.innerWidth <= 768) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let rx = mx, ry = my;

  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top  = my + "px";
  });

  (function loop() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    ring.style.left = rx + "px";
    ring.style.top  = ry + "px";
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("button, a, .card").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("big"));
    el.addEventListener("mouseleave", () => ring.classList.remove("big"));
  });
}
