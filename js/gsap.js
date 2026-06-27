/* ==========================================
   GSAP INITIALIZATION
========================================== */

gsap.registerPlugin(ScrollTrigger);

/* ==========================================
   PAGE LOAD ANIMATION
========================================== */

const heroTimeline = gsap.timeline();

heroTimeline

.from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
})

.from(".ticker", {
    y: -50,
    opacity: 0,
    duration: 0.8
}, "-=0.7")

.from(".hero-title", {
    y: 150,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
}, "-=0.4")

.from(".hero-description", {
    y: 50,
    opacity: 0,
    duration: 1
}, "-=1")

.from(".primary-btn", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8
}, "-=0.5")

.from(".secondary-btn", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8
}, "-=0.7")

.from(".coin-left", {
    x: -300,
    rotation: -180,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)"
}, "-=1.2")

.from(".coin-right", {
    x: 300,
    rotation: 180,
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)"
}, "-=1.5");


/* ==========================================
   CONTINUOUS COIN FLOAT
========================================== */

gsap.to(".coin-left", {
    y: -25,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".coin-right", {
    y: 25,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


/* ==========================================
   COIN ROTATION
========================================== */

gsap.to(".coin-left", {
    rotation: 15,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "none"
});

gsap.to(".coin-right", {
    rotation: -15,
    duration: 6,
    repeat: -1,
    yoyo: true,
    ease: "none"
});


/* ==========================================
   VORTEX ROTATION
========================================== */

gsap.to(".vortex", {
    rotation: 360,
    duration: 25,
    repeat: -1,
    ease: "none"
});


/* ==========================================
   HERO PARALLAX
========================================== */

document.addEventListener("mousemove", (e) => {

    let x =
        (e.clientX / window.innerWidth - 0.5) * 40;

    let y =
        (e.clientY / window.innerHeight - 0.5) * 40;

    gsap.to(".coin-left", {
        x,
        y,
        duration: 1
    });

    gsap.to(".coin-right", {
        x: -x,
        y: -y,
        duration: 1
    });

    gsap.to(".hero-title", {
        x: x * 0.1,
        y: y * 0.1,
        duration: 1
    });

});


/* ==========================================
   STATS SECTION
========================================== */

gsap.from(".stat-card", {

    scrollTrigger: {
        trigger: ".stats-section",
        start: "top 80%"
    },

    y: 80,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out"

});


/* ==========================================
   EXPLORE CARDS
========================================== */

gsap.from(".explore-card", {

    scrollTrigger: {
        trigger: ".explore-section",
        start: "top 75%"
    },

    y: 120,
    opacity: 0,
    stagger: 0.25,
    duration: 1.2,
    ease: "power4.out"

});


/* ==========================================
   TEXT REVEAL
========================================== */

gsap.utils.toArray(".section-title").forEach(title => {

    gsap.from(title, {

        scrollTrigger: {
            trigger: title,
            start: "top 85%"
        },

        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out"

    });

});


/* ==========================================
   IMAGE REVEAL
========================================== */

gsap.utils.toArray(".image-reveal").forEach(img => {

    gsap.from(img, {

        scrollTrigger: {
            trigger: img,
            start: "top 85%"
        },

        scale: 1.2,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out"

    });

});


/* ==========================================
   BUTTON GLOW PULSE
========================================== */

gsap.to(".primary-btn", {

    boxShadow: "0 0 25px #d9ff00",

    duration: 1.5,

    repeat: -1,

    yoyo: true,

    ease: "power1.inOut"

});


/* ==========================================
   MARQUEE SPEED CHANGE ON HOVER
========================================== */

const tickerTrack =
document.querySelector(".ticker-track");

if(tickerTrack){

tickerTrack.addEventListener("mouseenter",()=>{

    gsap.to(tickerTrack,{
        timeScale:0.3
    });

});

tickerTrack.addEventListener("mouseleave",()=>{

    gsap.to(tickerTrack,{
        timeScale:1
    });

});

}


/* ==========================================
   FOOTER REVEAL
========================================== */

gsap.from(".footer", {

    scrollTrigger: {
        trigger: ".footer",
        start: "top 90%"
    },

    y: 100,
    opacity: 0,
    duration: 1.2

});


/* ==========================================
   MOBILE OPTIMIZATION
========================================== */

if (window.innerWidth <= 768) {

    gsap.set(".hero-title", {
        scale: 0.9
    });

    gsap.set(".coin-left", {
        scale: 0.7
    });

    gsap.set(".coin-right", {
        scale: 0.7
    });

}


/* ==========================================
   IPHONE 13 MINI
========================================== */

if (window.innerWidth <= 375) {

    gsap.set(".hero-title", {
        scale: 0.82
    });

    gsap.set(".coin-left", {
        scale: 0.55
    });

    gsap.set(".coin-right", {
        scale: 0.55
    });

}