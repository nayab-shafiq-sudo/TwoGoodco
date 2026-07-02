// locomotive \\
function locomotivScrolltrigger() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("main"),
        smooth: true,
        lerp: 0.02,        // ← smoothness (0.01 = bahut smooth, 0.1 = fast)
        multiplier: 0.8    // ← scroll speed
    });

    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: document.querySelector("main").style.transform ? "transform" : "fixed"
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
    ScrollTrigger.refresh();
}
locomotivScrolltrigger();  

// nav animation \\
function navAnnimation() {
    gsap.to(".nav-left svg:first-child", {
        translateY: "-120%",
        scrollTrigger: {
            trigger: "nav",
            scroller: "main",
            // markers: true,
            start: "top 0",
            end: "top -5%",
            scrub: true
        }
    })
    gsap.to(".nav-right a",{
        transform: 'translatey(-100%)',
        opacity: 0,
        scrollTrigger: {
            trigger: "nav",
            scroller: "main",
            start: "top 0",
            end: "top -5%",
            scrub: true
        }
    })
    gsap.to(".nav-left svg:last-child", {
        opacity: 1,
        scrollTrigger: {
            trigger: "nav",
            scroller: "main",
            start: "top top",
            end: "top -10%",
            scrub: true
        }
    })
}
navAnnimation();

// loading animation \\
function loadingAnimi() {
    gsap.from(".pg1 h1 span", {
        y: 100,
        duration: .5,
        stagger: .2,
        opacity: 0,
        delay: .4
    })
    gsap.from(".video-container",{
        // y: 100,
        opacity: 0,
        duration: .7,
        scale: .9,
        delay: 1.5
    })
}
loadingAnimi()



