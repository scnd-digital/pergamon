/* MOBILE TOGGLE */
document.addEventListener('DOMContentLoaded', function () {
    const togglerElements = document.querySelectorAll('.menu__toggler');
    const mobtoggleElements = document.querySelectorAll('.mobtoggle');
    const body = document.body;
    const menuWrapper = document.querySelector('.menu__wrapper');

    togglerElements.forEach(function (toggler) {
        toggler.addEventListener('click', function () {
            const isActive = this.classList.contains('mobmenuActive');
            mobtoggleElements.forEach(el => el.classList.remove('mobmenuActive'));
            if (isActive) {
                this.classList.remove('mobmenuActive');
                body.classList.remove('mobmenuActive');
                togglerElements.forEach(el => el.classList.remove('mobmenuActive'));
                if (menuWrapper) menuWrapper.classList.remove('mobmenuActive');
            } else {
                this.classList.add('mobmenuActive');
                body.classList.add('mobmenuActive');
                togglerElements.forEach(el => el.classList.add('mobmenuActive'));
                if (menuWrapper) menuWrapper.classList.add('mobmenuActive');
            }
        });
    });
});

/*SCROLLING DETECTION*/
/*SCROLLING DETECTION*/
document.addEventListener('DOMContentLoaded', function () {
    let lastScrollTop = 0;
    const delta = 5;
    const navbar = document.querySelector('header');
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    let didScroll = false;

    window.addEventListener('scroll', function () {
        didScroll = true;

        const scroll = window.scrollY;

        // Top edge detection
        if (scroll <= 84) {
            document.body.classList.add('topEdge');
        } else {
            document.body.classList.remove('topEdge');
        }

        // Bottom of page detection
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight) {
            document.querySelectorAll('.fixedBtnRight').forEach(el => el.classList.add('bottomActive'));
        } else {
            document.querySelectorAll('.fixedBtnRight').forEach(el => el.classList.remove('bottomActive'));
        }

        // Add totopActive when scrolling past 500px
        if (scroll >= 500) {
            document.body.classList.add('totopActive');
        } else {
            document.body.classList.remove('totopActive');
        }
    });

    setInterval(function () {
        if (didScroll) {
            hasScrolled();
            didScroll = false;
        }
    }, 250);

    function hasScrolled() {
        const st = window.scrollY;

        if (Math.abs(lastScrollTop - st) <= delta) return;

        if (st > lastScrollTop && st > navbarHeight) {
            // Scrolling Down
            document.body.classList.remove('scroll-down');
            document.body.classList.add('scroll-up');
        } else {
            // Scrolling Up
            if (st + window.innerHeight < document.documentElement.scrollHeight) {
                document.body.classList.remove('scroll-up');
                document.body.classList.add('scroll-down');
            }
        }

        lastScrollTop = st;
    }
});


/*DOTS ANIMATION*/
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('dots-container');

    if (container) {
        const numDots = 15;
        const minDistance = 30;
        const dotSize = 8;
        const placedDots = [];

        function getRandomPosition() {
            const containerRect = container.getBoundingClientRect();
            const x = Math.random() * (containerRect.width - dotSize);
            const y = Math.random() * (containerRect.height - dotSize);
            return { x, y };
        }

        function isFarEnough(x, y) {
            return placedDots.every(dot => {
                const dx = dot.x - x;
                const dy = dot.y - y;
                return Math.sqrt(dx * dx + dy * dy) >= minDistance;
            });
        }

        function createDot() {
            let tries = 0;
            let position;
            do {
                position = getRandomPosition();
                tries++;
            } while (!isFarEnough(position.x, position.y) && tries < 100);

            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.style.left = `${position.x}px`;
            dot.style.top = `${position.y}px`;
            dot.style.animationDelay = `${Math.random() * 2}s`;

            container.appendChild(dot);
            placedDots.push(position);
        }

        for (let i = 0; i < numDots; i++) {
            createDot();
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scroll on click
    document.querySelectorAll('a.smooth[href^="#"], .smoothLinks a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetEl = document.querySelector(targetId);

            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });

                // Optionally update the URL hash without jumping
                history.pushState(null, null, targetId);
            }
        });
    });

    // Smooth scroll if page loads with a hash
    if (window.location.hash) {
        const targetEl = document.querySelector(window.location.hash);
        if (targetEl) {
            setTimeout(function () {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }, 100); // Slight delay to allow layout to settle
        }
    }
});


document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.accItem h4');

    items.forEach(header => {
        header.addEventListener('click', function () {
            const accItem = this.parentElement;
            const isOpen = accItem.classList.contains('active');

            // Close all
            document.querySelectorAll('.accItem.active').forEach(item => {
                item.classList.remove('active');
            });

            // If not already open, open this one
            if (!isOpen) {
                accItem.classList.add('active');
            }
        });
    });

    // 👉 Auto-open the first item in the left column on load
    const firstLeft = document.querySelector('.faqLeft .accItem');
    if (firstLeft) {
        firstLeft.classList.add('active');
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const singleContent = document.getElementById('singleContent');
    const contentNav = document.getElementById('contentNav');

    if (singleContent && contentNav) {
        const sections = singleContent.querySelectorAll('section[id]');
        const ul = document.createElement('ul');

        sections.forEach(section => {
            const sectionId = section.id;
            const h3 = section.querySelector('h3');

            if (h3) {
                const linkText = h3.textContent;
                const li = document.createElement('li');
                const a = document.createElement('a');

                a.href = `#${sectionId}`;
                a.textContent = linkText;
                a.classList.add('smooth'); // Add the 'smooth' class for smooth scrolling

                li.appendChild(a);
                ul.appendChild(li);
            }
        });

        contentNav.appendChild(ul);
    }
});




document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('.brxe-filter-select');
    if (!select) return;

    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    wrapper.style.position = 'relative';

    // Create trigger
    const trigger = document.createElement('div');
    trigger.className = 'custom-select-trigger';
    trigger.textContent = select.options[select.selectedIndex]?.text || 'Select';
    wrapper.appendChild(trigger);

    // Create dropdown list
    const dropdown = document.createElement('div');
    dropdown.className = 'custom-select-options';
    dropdown.style.display = 'none';

    Array.from(select.options).forEach(option => {
        const item = document.createElement('div');
        item.className = 'custom-select-option';
        item.textContent = option.textContent;
        item.dataset.value = option.value;
        if (option.disabled) {
            item.classList.add('disabled');
        }
        dropdown.appendChild(item);
    });

    wrapper.appendChild(dropdown);
    select.parentNode.insertBefore(wrapper, select.nextSibling);

    // Show/hide dropdown
    trigger.addEventListener('click', () => {
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        wrapper.classList.toggle('open');
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
        if (!wrapper.contains(e.target)) {
            dropdown.style.display = 'none';
            wrapper.classList.remove('open');
        }
    });

    // Handle option click
    dropdown.addEventListener('click', (e) => {
        if (e.target.classList.contains('custom-select-option') && !e.target.classList.contains('disabled')) {
            const value = e.target.dataset.value;
            trigger.textContent = e.target.textContent;
            select.value = value;

            // Trigger native change event for Bricks filter
            const event = new Event('change', { bubbles: true });
            select.dispatchEvent(event);

            dropdown.style.display = 'none';
            wrapper.classList.remove('open');
        }
    });
});