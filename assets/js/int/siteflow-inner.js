(function () {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.clearScrollMemory("manual");
    window.history.scrollRestoration = "manual";
    ScrollTrigger.defaults({ scroller: document.querySelector("body") });

    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    function animateFrame(time) {
        lenis.raf(time);
        ScrollTrigger.update();
        requestAnimationFrame(animateFrame);
    }
    requestAnimationFrame(animateFrame);

    gsap.utils.toArray("section[id]").forEach(section => {
        gsap.to(section, {
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                toggleClass: {
                    targets: "body",
                    className: `sec${section.id}`
                }
            }
        });
    });

    let scrollTriggerInstance; // Variable to store the ScrollTrigger instance

    function initializeScrollTrigger() {
        if (window.innerWidth > 767) {
            // Select ALL elements with the class 'fixedHeading'
            const fixedHeadingSections = document.querySelectorAll('.fixedHeading');

            // Loop through each found fixedHeading section
            fixedHeadingSections.forEach(section => {
                // Find the 'hFixed' element *within the current section*
                const fixHeading = section.querySelector('.hFixed');

                // Ensure both the section and the pin element exist
                if (section && fixHeading) {
                    // Check if a ScrollTrigger instance is already associated with this specific section
                    // This prevents re-initialization if the function is called multiple times
                    // and avoids creating a global variable conflict.
                    // We'll store the instance directly on the DOM element for easy access.
                    if (!section._scrollTriggerInstance) { // Use a unique property on the element
                        section._scrollTriggerInstance = ScrollTrigger.create({
                            trigger: section, // Use the current 'section' as the trigger
                            start: 'top top',
                            end: 'bottom top+=10',
                            pin: fixHeading, // Pin the 'hFixed' element found within *this* section
                            pinSpacing: true,
                            onEnter: () => {
                                // gsap.to(fixHeading, { translateX: -200 });
                            },
                            onLeaveBack: () => {
                                // gsap.to(fixHeading, { x: 0, opacity: 1, duration: 0.5 });
                            },
                            // Optional: Add onKill or cleanup if you re-initialize on resize, etc.
                            // onKill: () => { delete section._scrollTriggerInstance; }
                        });
                    }
                }
            });
        }
    }

    // Initial call to set up ScrollTrigger
    initializeScrollTrigger();

    // Reinitialize on resize
    window.addEventListener('resize', () => {
        // Check if an instance exists and kill it if necessary
        if (scrollTriggerInstance) {
            scrollTriggerInstance.kill();
            scrollTriggerInstance = null; // Reset the instance variable
        }
        initializeScrollTrigger(); // Reinitialize if width condition is met
    });


    /*TRAIL EFFECT*/
    const trailContainer = document.querySelector(".trail");
    const trailLength = 50; // Adjust as needed
    const dots = [];
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let idleTimeout;
    let isIdle = true;
    const idleDelay = 1000; // Time before fading
    const fadeDuration = 500; // Milliseconds for smooth fade

    // Create dot elements
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement("div");
        const t = i / (trailLength - 1);

        const size = 4 - t * 2; // From 4px → 2px
        const opacity = 1 - t * 0.6;

        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.position = "fixed";
        dot.style.top = "0";
        dot.style.left = "0";
        dot.style.background = "#1bdbcf";
        dot.style.borderRadius = "50%";
        dot.style.opacity = opacity.toFixed(2);
        dot.style.pointerEvents = "none";
        dot.style.zIndex = "9999";
        dot.style.willChange = "transform, opacity";
        dot.dataset.originalOpacity = opacity.toFixed(2);
        dot.style.transition = `opacity ${fadeDuration}ms ease`;

        trailContainer.appendChild(dot);
        dots.push({ el: dot, x: mouse.x, y: mouse.y });
    }

    // Show trail & reset fade
    function showTrail() {
        if (isIdle) {
            dots.forEach((dot, i) => {
                const opacity = parseFloat(dot.el.dataset.originalOpacity);
                dot.el.style.opacity = opacity;
            });
            isIdle = false;
        }

        clearTimeout(idleTimeout);
        idleTimeout = setTimeout(() => {
            // Smooth fade out
            dots.forEach(dot => {
                dot.el.style.opacity = 0;
            });
            isIdle = true;
        }, idleDelay);
    }

    // Track mouse
    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        showTrail();
    });

    // Animate dots to follow cursor
    gsap.ticker.add(() => {
        if (isIdle) return;

        dots.forEach((dot, i) => {
            const prev = i === 0 ? mouse : dots[i - 1];
            dot.x += (prev.x - dot.x) * 0.4;
            dot.y += (prev.y - dot.y) * 0.4;

            dot.el.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
        });
    });


    /*PRELOADER
    document.addEventListener("DOMContentLoaded", function () {
        const progressBar = document.querySelector(".c-preloader__progress");
        const countText = document.querySelector(".c-preloader__count");
        const preloader = document.querySelector(".c-preloader");
        const pageContent = document.querySelector("#brx-content");

        const imgLoad = imagesLoaded(document.body);
        const totalImages = imgLoad.images.length;
        let loadedImages = 0;

        imgLoad.on('progress', function () {
            loadedImages++;
            const progress = loadedImages / totalImages;
            const percent = Math.floor(progress * 100);

            // Animate the progress bar and count
            gsap.to(progressBar, { width: `${percent}%`, duration: 0.3, ease: "power1.out" });
            countText.textContent = `${percent}%`;
        });

        imgLoad.on('always', function () {
            // Animate preloader out, content in
            gsap.timeline()
                .to(countText, { autoAlpha: 0, duration: 0.3 })
                .to(preloader, {
                    opacity: 0,
                    filter: "blur(10px)",
                    duration: 0.6,
                    ease: "power2.inOut"
                })
                .set(preloader, { display: "none" })
                .set(pageContent, { visibility: "visible" })
                .from("#brx-content", {
                    autoAlpha: 0,
                    duration: 0.5,
                    ease: "power2.out"
                });
        });

    });*/

})();
