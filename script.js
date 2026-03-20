gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// Custom Cursor Tracker
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0, ease: "none" });
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
});

// Hover state on buttons
document.querySelectorAll('button, a, .product').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
});

// Text Reveals (SplitType)
const reveals = document.querySelectorAll('.text-reveal');
reveals.forEach(rev => {
    const text = new SplitType(rev, { types: 'lines, words' });
    gsap.from(text.words, {
        scrollTrigger: { trigger: rev, start: "top 85%" },
        y: 30, opacity: 0, duration: 1, stagger: 0.05, ease: "power3.out"
    });
});

const heroTitle = new SplitType('.target-title', { types: 'words, chars' });
gsap.from(heroTitle.chars, { y: 100, opacity: 0, duration: 1.5, stagger: 0.02, ease: "power4.out", delay: 0.3 });
gsap.from('.cta-main, .scarcity-tag, .hero-subtext', { y: 20, opacity: 0, duration: 1.5, stagger: 0.2, delay: 1, ease: "power3.out" });

// Parallax Images
gsap.utils.toArray('[data-speed]').forEach(elem => {
    gsap.to(elem, {
        y: () => (elem.getAttribute('data-speed') - 1) * 300,
        ease: "none",
        scrollTrigger: { trigger: elem, start: "top bottom", end: "bottom top", scrub: true }
    });
});

// Horizontal Sticky Scroll for Products
const horizontalSection = document.querySelector('.horizontal-scroll-section');
const horizontalContainer = document.querySelector('.horizontal-container');

if(horizontalSection && horizontalContainer) {
    let scrollWidth = horizontalContainer.offsetWidth - window.innerWidth;
    gsap.to(horizontalContainer, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
            trigger: horizontalSection,
            pin: true,
            scrub: 1,
            start: "top top",
            end: () => "+=" + scrollWidth
        }
    });
}


// Fade Up Elements
gsap.utils.toArray('.fade-up').forEach(elem => {
    gsap.from(elem, {
        y: 60, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: elem, start: "top 85%" }
    });
});

// Sticky Cart Logic (Appears when scrolling past hero)
const stickyCart = document.querySelector('.sticky-cart');
ScrollTrigger.create({
    trigger: ".story-section",
    start: "top 50%",
    onEnter: () => stickyCart.classList.add('visible'),
    onLeaveBack: () => stickyCart.classList.remove('visible')
});
