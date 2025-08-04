let swiperInstance = null; // Variable to hold the Swiper instance

/**
 * Initializes the Swiper carousel with specific settings.
 * Destroys any existing instance before creating a new one.
 */
function initializeSwiper() {
    // Destroy existing instance if it exists to prevent re-initialization issues
    if (swiperInstance) {
        swiperInstance.destroy(true, true);
        swiperInstance = null;
    }

    // Initialize Swiper targeting the main container ID
    swiperInstance = new Swiper('.swiperNumbers', {
        slidesPerView: 1,      // Show only 1 slide at a time
        initialSlide: 1,       // Start on the second slide (index 1)
        spaceBetween: 30,      // Space between slides
        freeMode: false,        // Allows dragging and stopping anywhere
        grabCursor: true,      // Shows a grab cursor
        loop: false,           // No infinite looping
        centeredSlides: false, // Do not center the active slide

        // Disable all controls (navigation, pagination, scrollbar)
        navigation: {
            nextEl: null,
            prevEl: null,
        },
        pagination: {
            el: null,
        },
        scrollbar: {
            el: null,
        },
    });
}

/**
 * Destroys the Swiper instance if it exists.
 */
function destroySwiper() {
    if (swiperInstance) {
        swiperInstance.destroy(true, true); // Destroy Swiper instance and remove all event listeners
        swiperInstance = null;
    }
}

/**
 * Checks the window width and initializes or destroys the Swiper accordingly.
 * Swiper is active only when window width is less than 600px.
 */
function checkSwiperInitialization() {
    const windowWidth = window.innerWidth;

    if (windowWidth < 767) {
        // If window is narrow and Swiper is not initialized, initialize it
        if (!swiperInstance) {
            initializeSwiper();
        }
    } else {
        // If window is wide and Swiper is initialized, destroy it
        if (swiperInstance) {
            destroySwiper();
        }
    }
}

// Initial check when the page loads
window.onload = function () {
    checkSwiperInitialization();
    window.addEventListener('resize', checkSwiperInitialization);
};

const teamSwiper = new Swiper('.swiperTeam', {
    slidesPerView: "auto",
    spaceBetween: 24,
    loop: false,
    autoplay: false,
    allowTouchMove: true,
    centeredSlides: false,
    freeMode: false,
    grabCursor: false,
    initialSlide: 0,
    slidesPerGroup: 1,
    mousewheel: {
        forceToAxis: true,
        releaseOnEdges: true,
        sensitivity: 1,
    },
    pagination: {
        el: '.swiperDots', clickable: true,
    },
    navigation: {
        nextEl: '.teamPrev',
        prevEl: '.teamNext',
    },
    on: {
        slideChangeTransitionStart: function () {
            const transitioningSlide = this.slides[this.activeIndex];
            transitioningSlide.classList.add('tlSliding');
        },
        slideChangeTransitionEnd: function () {
            const transitioningSlide = this.slides[this.activeIndex];
            transitioningSlide.classList.remove('tlSliding');
        },
    },
});