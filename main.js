
// WEBD1000 Final Project
// Multi-page interactive portfolio

document.addEventListener('DOMContentLoaded', function () {

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );


    /* ========================================= */
    /* MOBILE NAVIGATION */
    /* ========================================= */

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    function setMenu(open) {

        hamburger.classList.toggle('open', open);
        mobileMenu.classList.toggle('open', open);

        hamburger.setAttribute('aria-expanded', String(open));

        hamburger.setAttribute(
            'aria-label',
            open ? 'Close navigation' : 'Open navigation'
        );

        mobileMenu.inert = !open;

    }

    hamburger.addEventListener('click', function () {

        setMenu(
            hamburger.getAttribute('aria-expanded') !== 'true'
        );

    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {

        link.addEventListener('click', function () {
            setMenu(false);
        });

    });

    document.addEventListener('keydown', function (event) {

        if (
            event.key === 'Escape' &&
            hamburger.classList.contains('open')
        ) {
            setMenu(false);
            hamburger.focus();
        }

    });

    window.matchMedia('(min-width: 600px)')
        .addEventListener('change', function () {
            setMenu(false);
        });

    document.addEventListener('click', function (event) {

        if (
            hamburger.classList.contains('open') &&
            !mobileMenu.contains(event.target) &&
            !hamburger.contains(event.target)
        ) {
            setMenu(false);
        }

    });


    /* ========================================= */
    /* SCROLL PROGRESS AND ACTIVE NAVIGATION */
    /* ========================================= */

    const progress = document.getElementById('scrollProgress');

    const navLinks = document.querySelectorAll(
        '#desktopMenu nav a, #mobileMenu a'
    );

    const page = document.body.dataset.page || 'home';

    const sections = Array.from(
        document.querySelectorAll('main section[id]')
    ).filter(function (section) {

        return Array.from(navLinks).some(function (link) {

            return page === 'home' &&
                link.getAttribute('href') === 'index.html#' + section.id;

        });

    });

    function updateScroll() {

        const max =
            document.documentElement.scrollHeight -
            window.innerHeight;

        progress.style.width = (
            max > 0
                ? Math.min(100, Math.max(0, window.scrollY / max * 100))
                : 0
        ) + '%';

        let active = sections[0];

        sections.forEach(function (section) {

            if (section.getBoundingClientRect().top <= 150) {
                active = section;
            }

        });

        if (
            page === 'home' &&
            max > 0 &&
            window.scrollY >= max - 4
        ) {
            active = sections[sections.length - 1];
        }

        navLinks.forEach(function (link) {

            const href = link.getAttribute('href');

            const selected = page === 'home'

                ? href === 'index.html#' + (active ? active.id : 'home')

                : href === page + '.html';

            link.classList.toggle('active', selected);

            if (selected) {

                link.setAttribute(
                    'aria-current',
                    page === 'home' ? 'location' : 'page'
                );

            } else {

                link.removeAttribute('aria-current');

            }

        });

    }

    let scheduled = false;

    window.addEventListener('scroll', function () {

        if (!scheduled) {

            scheduled = true;

            requestAnimationFrame(function () {

                updateScroll();
                scheduled = false;

            });

        }

    }, { passive: true });

    window.addEventListener('resize', updateScroll);

    updateScroll();


    /* ========================================= */
    /* CSS DATA PACKET EASTER EGG */
    /* ========================================= */

    const packet = document.getElementById('dataPacket');

    const trigger = document.getElementById('easterEggTrigger');

    if (trigger && packet) {

        trigger.addEventListener('click', function () {

            if (reducedMotion.matches) {
                return;
            }

            packet.classList.remove('animate-packet');

            void packet.offsetWidth;

            packet.classList.add('animate-packet');

        });

        packet.addEventListener('animationend', function () {

            packet.classList.remove('animate-packet');

        });

    }


    /* ========================================= */
    /* TERMINAL TYPING ANIMATION */
    /* ========================================= */

    const terminal = document.getElementById('terminalText');

    const message =
        '> whoami\n' +
        'Aryan Kapoor\n' +
        '> focus\n' +
        'Data analytics | Computer science\n' +
        '> status\n' +
        'Ready to learn, build and solve problems.';

    let index = 0;

    function typeTerminal() {

        if (reducedMotion.matches) {

            terminal.textContent = message;

            return;

        }

        terminal.textContent = message.slice(0, index++);

        if (index <= message.length) {

            setTimeout(typeTerminal, 24);

        }

    }

    if (terminal) {

        typeTerminal();

    }


    /* ========================================= */
    /* TERMINAL MODE ACROSS ALL PAGES */
    /* ========================================= */

    const themeButton = document.getElementById('terminalModeButton');

    function setTheme(active) {

        document.body.classList.toggle('terminal-mode', active);

        if (themeButton) {

            themeButton.setAttribute(
                'aria-pressed',
                String(active)
            );

            themeButton.textContent = active

                ? '>_ Exit Terminal'

                : '>_ Terminal Mode';

        }

    }

    try {

        setTheme(
            sessionStorage.getItem('portfolio-theme') === 'terminal'
        );

    } catch (error) {

        setTheme(false);

    }

    if (themeButton) {

        themeButton.addEventListener('click', function () {

            const active =
                !document.body.classList.contains('terminal-mode');

            setTheme(active);

            try {

                sessionStorage.setItem(
                    'portfolio-theme',
                    active ? 'terminal' : 'default'
                );

            } catch (error) {

                // Theme still works on the current page.

            }

        });

    }


    /* ========================================= */
    /* SCROLL REVEAL ANIMATIONS */
    /* ========================================= */

    if (
        'IntersectionObserver' in window &&
        !reducedMotion.matches
    ) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('reveal-visible');

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0,
                rootMargin: '0px 0px -35px 0px'
            }

        );

        document.body.classList.add('js-ready');

        document.querySelectorAll('.reveal')
            .forEach(function (section) {

                observer.observe(section);

            });

    }


    /* ========================================= */
    /* CURSOR GLOW */
    /* ========================================= */

    const glow = document.getElementById('cursorGlow');

    document.addEventListener('pointermove', function (event) {

        if (
            event.pointerType !== 'mouse' ||
            reducedMotion.matches
        ) {
            return;
        }

        glow.style.left = event.clientX + 'px';

        glow.style.top = event.clientY + 'px';

        glow.style.opacity = '1';

    });

    document.addEventListener('pointerleave', function () {

        glow.style.opacity = '0';

    });


    /* ========================================= */
    /* PROJECT FILTERS */
    /* ========================================= */

    const filters = document.querySelectorAll('[data-filter]');

    const projectCards = document.querySelectorAll('.project-card');

    const projectCount = document.getElementById('projectCount');

    filters.forEach(function (button) {

        button.addEventListener('click', function () {

            const category = button.dataset.filter;

            let count = 0;

            projectCards.forEach(function (card) {

                card.hidden =
                    category !== 'all' &&
                    card.dataset.category !== category;

                if (!card.hidden) {
                    count++;
                }

            });

            filters.forEach(function (filter) {

                filter.setAttribute(
                    'aria-pressed',
                    String(filter === button)
                );

            });

            if (projectCount) {

                projectCount.textContent =
                    count + (count === 1 ? ' project' : ' projects');

            }

            updateScroll();

        });

    });


    /* ========================================= */
    /* INTERACTIVE DATA ANALYTICS DASHBOARD */
    /* Fictional sample data */
    /* ========================================= */

    const metrics = {

        orders: [35, 55, 70, 70],

        visits: [120, 90, 180, 150]

    };

    const metricSelect = document.getElementById('metricSelect');

    const chart = document.getElementById('demoChart');

    function updateChart() {

        const metric = metricSelect.value;

        const values = metrics[metric];

        const max = Math.max(...values);

        chart.querySelectorAll('.chart-col')
            .forEach(function (column, i) {

                column.querySelector('.chart-value')
                    .textContent = values[i];

                column.querySelector('.chart-bar')
                    .style.setProperty(
                        '--bar',
                        values[i] / max * 100 + '%'
                    );

            });

        document.getElementById('demoTotal').textContent =
            values.reduce(function (total, value) {

                return total + value;

            }, 0);

        document.getElementById('demoLabel').textContent =
            metric === 'orders'
                ? ' total orders'
                : ' total website visits';

        chart.setAttribute(
            'aria-label',
            'Monthly sample ' + metric
        );

    }

    if (metricSelect && chart) {

        metricSelect.addEventListener('change', updateChart);

        updateChart();

    }


    /* ========================================= */
    /* CERTIFICATE GALLERY AND LIGHTBOX */
    /* ========================================= */

    const certificates = document.querySelectorAll('.certification-card');

    const dialog = document.getElementById('certificateModal');

    const modalImage = document.getElementById('certificateModalImage');

    const imageButton = document.getElementById('certificateImageButton');

    const missing = document.getElementById('certificateMissing');

    const closeButton = document.getElementById('closeCertificateModal');

    let activeCard = null;

    let request = 0;


    /* SUPPORT BOTH CERTIFICATE FOLDER SPELLINGS */

    function alternatePath(path) {

        return path.includes('/certifcates/')

            ? path.replace('/certifcates/', '/certificates/')

            : path.replace('/certificates/', '/certifcates/');

    }


    /* CERTIFICATE THUMBNAILS */

    certificates.forEach(function (card) {

        const thumb = card.querySelector('.certificate-thumb');

        function fallback() {

            if (thumb.dataset.retried) {
                return;
            }

            thumb.dataset.retried = 'true';

            thumb.src = alternatePath(card.dataset.certificate);

        }

        thumb.addEventListener('error', fallback);

        if (
            thumb.complete &&
            thumb.naturalWidth === 0
        ) {
            fallback();
        }


        /* OPEN CERTIFICATE */

        card.addEventListener('click', function () {

            activeCard = card;

            const current = ++request;

            document.getElementById('certificateModalTitle')
                .textContent = card.dataset.title;

            modalImage.alt =
                card.dataset.title + ' — enlarged certificate';

            imageButton.hidden = true;

            missing.hidden = true;

            document.body.style.overflow = 'hidden';

            dialog.showModal();

            closeButton.focus();


            /* LOAD ORIGINAL CERTIFICATE IMAGE */

            const loader = new Image();

            let retried = false;

            loader.onload = function () {

                if (
                    current !== request ||
                    !dialog.open
                ) {
                    return;
                }

                modalImage.src = loader.src;

                imageButton.hidden = false;

            };


            /* RETRY ALTERNATIVE IMAGE PATH */

            loader.onerror = function () {

                if (
                    current !== request ||
                    !dialog.open
                ) {
                    return;
                }

                if (!retried) {

                    retried = true;

                    loader.src = alternatePath(card.dataset.certificate);

                } else {

                    missing.hidden = false;

                }

            };

            loader.src = card.dataset.certificate;

        });

    });


    /* ========================================= */
    /* CLOSE CERTIFICATE LIGHTBOX */
    /* ========================================= */

    if (dialog && closeButton && imageButton) {

        closeButton.addEventListener('click', function () {

            dialog.close();

        });

        imageButton.addEventListener('click', function () {

            dialog.close();

        });

        dialog.addEventListener('click', function (event) {

            if (event.target === dialog) {

                dialog.close();

            }

        });

        dialog.addEventListener('close', function () {

            request++;

            document.body.style.overflow = '';

            if (activeCard) {

                activeCard.focus({
                    preventScroll: true
                });

            }

        });

    }

});



// =================================================
// FUTURISTIC TECH CURSOR
// =================================================

document.addEventListener("DOMContentLoaded", function () {

    // Enable only for suitable mouse devices.

    const cursorSupported = window.matchMedia(

        "(hover: hover) and " +
        "(pointer: fine) and " +
        "(prefers-reduced-motion: no-preference)"

    );


    // Prevent duplicate cursor elements.

    if (document.getElementById("techCursorDot")) {

        return;

    }


    // =============================================
    // CREATE CURSOR ELEMENTS
    // =============================================

    const cursorDot = document.createElement("div");

    const cursorRing = document.createElement("div");


    cursorDot.id = "techCursorDot";

    cursorRing.id = "techCursorRing";


    cursorDot.setAttribute("aria-hidden", "true");

    cursorRing.setAttribute("aria-hidden", "true");


    document.body.appendChild(cursorDot);

    document.body.appendChild(cursorRing);


    // =============================================
    // CURSOR POSITION VARIABLES
    // =============================================

    let mouseX = 0;

    let mouseY = 0;

    let ringX = 0;

    let ringY = 0;

    let cursorVisible = false;

    let animationFrame = null;


    // =============================================
    // SMOOTH CURSOR FOLLOWING ANIMATION
    // =============================================

    function animateCursor() {

        animationFrame = null;

        if (!cursorVisible) {

            return;

        }


        // Smoothly move the ring toward the mouse.

        ringX += (mouseX - ringX) * 0.18;

        ringY += (mouseY - ringY) * 0.18;


        cursorRing.style.left = ringX + "px";

        cursorRing.style.top = ringY + "px";


        // Continue animation until the ring catches up.

        if (

            Math.abs(mouseX - ringX) > 0.1 ||

            Math.abs(mouseY - ringY) > 0.1

        ) {

            animationFrame =

                requestAnimationFrame(animateCursor);

        } else {

            ringX = mouseX;

            ringY = mouseY;

            cursorRing.style.left = ringX + "px";

            cursorRing.style.top = ringY + "px";

        }

    }


    // =============================================
    // HIDE CUSTOM CURSOR
    // =============================================

    function hideCursor() {

        cursorVisible = false;

        document.body.classList.remove(

            "tech-cursor-active",

            "tech-cursor-hover",

            "tech-cursor-click"

        );


        if (animationFrame !== null) {

            cancelAnimationFrame(animationFrame);

            animationFrame = null;

        }

    }


    // =============================================
    // TRACK MOUSE MOVEMENT
    // =============================================

    document.addEventListener("pointermove", function (event) {

        // Restore the standard cursor for touchscreens,
        // text fields, reduced motion and open dialogs.

        if (

            !cursorSupported.matches ||

            event.pointerType !== "mouse" ||

            !(event.target instanceof Element) ||

            event.target.closest(

                "input, textarea, select, [contenteditable]"

            ) ||

            document.querySelector("dialog[open]")

        ) {

            hideCursor();

            return;

        }


        mouseX = event.clientX;

        mouseY = event.clientY;


        // The centre dot follows the mouse immediately.

        cursorDot.style.left = mouseX + "px";

        cursorDot.style.top = mouseY + "px";


        // Set the starting position when first visible.

        if (!cursorVisible) {

            ringX = mouseX;

            ringY = mouseY;

            cursorRing.style.left = ringX + "px";

            cursorRing.style.top = ringY + "px";

            cursorVisible = true;

        }


        document.body.classList.add(

            "tech-cursor-active"

        );


        // Expand over interactive elements.

        const interactiveElement = event.target.closest(

            "a, button, summary, label, " +

            "[role='button'], .project-card, " +

            ".strength-detail, .journey-chapter, " +

            ".certification-card, img"

        );


        document.body.classList.toggle(

            "tech-cursor-hover",

            Boolean(interactiveElement)

        );


        // Start smooth ring movement.

        if (animationFrame === null) {

            animationFrame =

                requestAnimationFrame(animateCursor);

        }

    });


    // =============================================
    // CLICK ANIMATION
    // =============================================

    document.addEventListener("pointerdown", function (event) {

        if (cursorVisible && event.pointerType === "mouse") {

            document.body.classList.add(

                "tech-cursor-click"

            );

        }

    });


    window.addEventListener("pointerup", function () {

        document.body.classList.remove(

            "tech-cursor-click"

        );

    });


    window.addEventListener("pointercancel", hideCursor);


    // =============================================
    // CURSOR VISIBILITY
    // =============================================

    document.documentElement.addEventListener(

        "pointerleave",

        hideCursor

    );


    window.addEventListener("blur", hideCursor);


    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            hideCursor();

        }

    });


    // Restore standard behaviour for keyboard users.

    document.addEventListener("keydown", function (event) {

        if (event.key === "Tab" || event.key === "Escape") {

            hideCursor();

        }

    });


    // Respond to accessibility or device changes.

    cursorSupported.addEventListener("change", hideCursor);

});


// END OF FUTURISTIC TECH CURSOR
