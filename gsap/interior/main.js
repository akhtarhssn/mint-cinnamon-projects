document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    const video = document.getElementById("introVideo");

    const lenis = new Lenis({ smooth: true });

    function raf(time) {
        lenis.raf(time);
        ScrollTrigger.update();
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    video.addEventListener("loadedmetadata", () => {
        const duration = video.duration;

        gsap.to(video, {
            currentTime: duration,
            ease: "none",
            scrollTrigger: {
                trigger: ".video-intro",
                start: "top top",
                end: "+=300%",
                scrub: true,
                pin: true,
                anticipatePin: 1
            }
        });
    });

});
