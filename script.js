/* ==========================================================================
   PERSONAL PORTFOLIO JAVASCRIPT
   Developer: Shivam Bulbule
   Features: Mobile Nav, Active Section Scroll, Reveal Animation, Back To Top
   ========================================================================== */

// Wait until the DOM content is fully loaded before running script
document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------------------------
    // 1. MOBILE HAMBURGER MENU TOGGLE
    // ----------------------------------------------------------------------
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('nav ul li a');

    // Toggle mobile menu open/closed when hamburger button is clicked
    if (hamburgerMenu && navMenu) {
        hamburgerMenu.addEventListener('click', () => {
            hamburgerMenu.classList.toggle('active');
            navMenu.classList.toggle('nav-active');
        });
    }

    // Close mobile menu automatically when any navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburgerMenu && navMenu) {
                hamburgerMenu.classList.remove('active');
                navMenu.classList.remove('nav-active');
            }
        });
    });

    // ----------------------------------------------------------------------
    // 2. ACTIVE NAVBAR LINK HIGHLIGHT ON SCROLL
    // ----------------------------------------------------------------------
    const sections = document.querySelectorAll('section');

    function highlightActiveNavLink() {
        let scrollPosition = window.scrollY + 200; // Offset for sticky navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }

    // Listen for window scrolling to update active link
    window.addEventListener('scroll', highlightActiveNavLink);
    // Run once on initial page load
    highlightActiveNavLink();

    // ----------------------------------------------------------------------
    // 3. REVEAL-ON-SCROLL ANIMATION FOR SECTIONS
    // ----------------------------------------------------------------------
    // Add the 'reveal' class to all section elements for animation
    sections.forEach(section => {
        section.classList.add('reveal');
    });

    // Use IntersectionObserver to animate sections as they enter the viewport
    const revealObserverOptions = {
        threshold: 0.15 // Trigger when 15% of section is visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once revealed, stop observing for performance
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    sections.forEach(section => {
        revealObserver.observe(section);
    });

    // ----------------------------------------------------------------------
    // 4. BACK-TO-TOP BUTTON FUNCTIONALITY
    // ----------------------------------------------------------------------
    const backToTopBtn = document.getElementById('backToTop');

    if (backToTopBtn) {
        // Show button when scrolled down more than 300px, hide otherwise
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        // Smooth scroll to top when clicked
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
