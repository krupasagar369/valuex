/**
 * VALUEX INNOVATIONS - MAIN JAVASCRIPT
 * Interactive features, animations, and functionality
 */

'use strict';

// ===========================
// DOM ELEMENTS
// ===========================
const preloader = document.getElementById('preloader');
const navbar = document.getElementById('mainNav');
const backToTopBtn = document.getElementById('backToTop');
const counters = document.querySelectorAll('.counter');
const navLinks = document.querySelectorAll('.nav-link');
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

// ===========================
// PRELOADER
// ===========================
window.addEventListener('load', () => {
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('hidden');
        }
        // Initialize AOS after preloader
        AOS.init({
            duration: 100,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }, 500);
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
let lastScroll = 0;


window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add scrolled class for navbar background
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Show/hide back to top button
    if (currentScroll > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }

    lastScroll = currentScroll;
});

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if href is just "#"
        if (href === '#') return;

        e.preventDefault();

        const target = document.querySelector(href);
        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});

// ===========================
// ACTIVE NAVIGATION LINK
// ===========================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - navbar.offsetHeight - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}` ||
            (link.getAttribute('href') === 'index.html' && current === 'home')) {
            link.classList.add('active');
        }
    });
});

// ===========================
// BACK TO TOP BUTTON
// ===========================
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===========================
// COUNTER ANIMATION
// ===========================
const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.textContent = target;
        }
    };

    updateCounter();
};

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===========================
// NAVBAR MOBILE MENU CLOSE ON LINK CLICK
// ===========================
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Don't close if it's a dropdown toggle
        if (link.classList.contains('dropdown-toggle')) return;

        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    });
});

// ===========================
// FORM VALIDATION (For future contact forms)
// ===========================
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

const validatePhone = (phone) => {
    const re = /^[6-9]\d{9}$/;
    return re.test(String(phone));
};

// ===========================
// LAZY LOADING IMAGES
// ===========================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        }
    });
});

// Observe all images with data-src attribute
document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===========================
// MOUSE PARALLAX EFFECT FOR HERO SHAPES
// ===========================
const heroSection = document.querySelector('.hero-section');
const shapes = document.querySelectorAll('.shape');

if (heroSection && shapes.length > 0) {
    heroSection.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { width, height } = heroSection.getBoundingClientRect();

        const xPercent = (clientX / width - 0.5) * 2;
        const yPercent = (clientY / height - 0.5) * 2;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 5;
            const x = xPercent * speed;
            const y = yPercent * speed;

            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Reset on mouse leave
    heroSection.addEventListener('mouseleave', () => {
        shapes.forEach(shape => {
            shape.style.transform = 'translate(0, 0)';
        });
    });
}

// ===========================
// SERVICE CARD TILT EFFECT
// ===========================
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===========================
// STAT ITEMS HOVER EFFECT
// ===========================
const statItems = document.querySelectorAll('.stat-item');

statItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transition = 'all 0.3s ease';
    });
});

// ===========================
// SCROLL REVEAL ANIMATION
// ===========================
const revealElements = document.querySelectorAll('.service-card, .feature-item, .stat-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(element);
});

// ===========================
// TYPING EFFECT FOR HERO TITLE (Optional Enhancement)
// ===========================
const typeWriter = (element, words, speed = 100) => {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const type = () => {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            element.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = speed;

        if (isDeleting) {
            typeSpeed /= 2;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    };

    type();
};

// Optional: Uncomment to enable typing effect
// const dynamicText = document.querySelector('.dynamic-text');
// if (dynamicText) {
//     typeWriter(dynamicText, ['Innovation', 'Excellence', 'Success'], 150);
// }

// ===========================
// PROGRESS BAR ANIMATION
// ===========================
const animateProgressBars = () => {
    const progressBars = document.querySelectorAll('.progress-bar');

    progressBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
};

// Observe progress bars
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateProgressBars();
            progressObserver.unobserve(entry.target);
        }
    });
});

const progressSection = document.querySelector('.progress-section');
if (progressSection) {
    progressObserver.observe(progressSection);
}

// ===========================
// COOKIE CONSENT (Optional)
// ===========================
const showCookieConsent = () => {
    const cookieConsent = localStorage.getItem('cookieConsent');

    if (!cookieConsent) {
        // Create and show cookie banner
        const banner = document.createElement('div');
        banner.className = 'cookie-consent';
        banner.innerHTML = `
            <div class="cookie-content">
                <p>We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</p>
                <button class="btn btn-primary-custom btn-sm" id="acceptCookies">Accept</button>
            </div>
        `;
        document.body.appendChild(banner);

        document.getElementById('acceptCookies').addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'true');
            banner.remove();
        });
    }
};

// Uncomment to enable cookie consent
// showCookieConsent();

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Debounce function for scroll events
const debounce = (func, wait = 10) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function for resize events
const throttle = (func, limit = 100) => {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ===========================
// WINDOW RESIZE HANDLER
// ===========================
const handleResize = throttle(() => {
    // Reset any viewport-dependent calculations
    if (window.innerWidth > 991) {
        // Desktop specific code
        if (navbarCollapse.classList.contains('show')) {
            navbarToggler.click();
        }
    }
}, 250);

window.addEventListener('resize', handleResize);

// ===========================
// ACCESSIBILITY IMPROVEMENTS
// ===========================

// Focus trap for mobile menu
const trapFocus = (element) => {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }

        if (e.key === 'Escape') {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
};

if (navbarCollapse) {
    trapFocus(navbarCollapse);
}

// ===========================
// MOBILE DROPDOWN MENU HANDLER
// ===========================
let mobileDropdownInitialized = false;

const initMobileDropdownHandler = () => {
    // Prevent double initialization
    if (mobileDropdownInitialized) return;
    mobileDropdownInitialized = true;

    // Directly bind click handlers to dropdown toggles (Business Portfolio)
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.onclick = function (e) {
            // Only handle on mobile
            if (window.innerWidth > 991) return;

            e.preventDefault();
            e.stopPropagation();

            const menu = this.nextElementSibling;
            if (menu && menu.classList.contains('dropdown-menu')) {
                // Close all other menus
                document.querySelectorAll('.dropdown-menu.show').forEach(m => {
                    if (m !== menu) m.classList.remove('show');
                });
                // Toggle this menu
                menu.classList.toggle('show');
            }
        };
    });

    // Mobile submenu headers have inline onclick handlers in HTML - no need to bind here


    // Close dropdown menu when clicking outside
    document.addEventListener('click', function (e) {
        if (window.innerWidth > 991) return;

        // Don't close if clicking on menu items
        if (e.target.closest('.dropdown-toggle') || e.target.closest('.mobile-submenu-header') ||
            e.target.closest('.mega-menu-list') || e.target.closest('.mobile-submenu-content')) {
            return;
        }

        if (!e.target.closest('.dropdown') && !e.target.closest('.nav-item')) {
            document.querySelectorAll('.dropdown-menu.show').forEach(m => {
                m.classList.remove('show');
            });
        }
    });
};

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initMobileDropdownHandler);

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search (future implementation)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Trigger search modal or input focus
        console.log('Search triggered');
    }

    // Home key to scroll to top
    if (e.key === 'Home' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // End key to scroll to bottom
    if (e.key === 'End' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
});

// ===========================
// PRINT OPTIMIZATION
// ===========================
window.addEventListener('beforeprint', () => {
    // Expand all collapsed elements for printing
    document.querySelectorAll('.collapse').forEach(element => {
        element.classList.add('show');
    });
});

window.addEventListener('afterprint', () => {
    // Restore collapsed state
    document.querySelectorAll('.collapse').forEach(element => {
        if (!element.classList.contains('show-permanently')) {
            element.classList.remove('show');
        }
    });
});

// ===========================
// ERROR HANDLING
// ===========================
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    // Could send error to analytics or logging service
});

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log('%cValuex Innovations', 'color: #06b6d4; font-size: 24px; font-weight: bold;');
console.log('%cTech Journey Starts Here', 'color: #fb923c; font-size: 14px;');
console.log('%cWebsite by Valuex Innovations - https://www.valuexinnovations.com', 'color: #4b5563; font-size: 12px;');

// ===========================
// SERVICE WORKER (for PWA - Optional)
// ===========================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => {
        //         console.log('ServiceWorker registered:', registration);
        //     })
        //     .catch(error => {
        //         console.log('ServiceWorker registration failed:', error);
        //     });
    });
}

// ===========================
// ANALYTICS TRACKING (Google Analytics - Optional)
// ===========================
const trackEvent = (category, action, label = null, value = null) => {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value
        });
    }
};

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function () {
        const buttonText = this.textContent.trim();
        trackEvent('Button', 'Click', buttonText);
    });
});

// Track external links
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.addEventListener('click', function () {
        trackEvent('External Link', 'Click', this.href);
    });
});

// Track phone clicks
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function () {
        trackEvent('Contact', 'Phone Click', this.href);
    });
});

// Track email clicks
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function () {
        trackEvent('Contact', 'Email Click', this.href);
    });
});

// Track WhatsApp clicks
document.querySelectorAll('.whatsapp-float').forEach(link => {
    link.addEventListener('click', function () {
        trackEvent('Contact', 'WhatsApp Click', 'Floating Button');
    });
});

// ===========================
// INITIALIZATION COMPLETE
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Valuex Innovations website loaded successfully!');

    // Add loaded class to body
    document.body.classList.add('loaded');

    // Trigger any initialization functions
    // initCustomFeatures();
});

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Format currency
const formatCurrency = (amount, currency = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0
    }).format(amount);
};

// Format date
const formatDate = (date, format = 'long') => {
    const options = format === 'long' ?
        { year: 'numeric', month: 'long', day: 'numeric' } :
        { year: 'numeric', month: 'short', day: 'numeric' };

    return new Intl.DateTimeFormat('en-IN', options).format(new Date(date));
};

// Scroll to element
const scrollToElement = (selector, offset = 100) => {
    const element = document.querySelector(selector);
    if (element) {
        const top = element.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
};

// Copy to clipboard
const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copied to clipboard:', text);
        // Could show a toast notification
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
};

// Get browser info
const getBrowserInfo = () => {
    const ua = navigator.userAgent;
    let browser = 'Unknown';

    if (ua.indexOf('Firefox') > -1) browser = 'Firefox';
    else if (ua.indexOf('Chrome') > -1) browser = 'Chrome';
    else if (ua.indexOf('Safari') > -1) browser = 'Safari';
    else if (ua.indexOf('Edge') > -1) browser = 'Edge';
    else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident/') > -1) browser = 'IE';

    return browser;
};

// Detect mobile device
const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// ===========================
// FOOTER COLLAPSIBLE SECTIONS
// ===========================
document.addEventListener('DOMContentLoaded', function () {
    // Toggle expand/collapse on mobile when clicking header
    document.querySelectorAll('.collapsible-header').forEach(function (header) {
        header.addEventListener('click', function () {
            if (window.innerWidth <= 991) {
                const section = this.closest('.collapsible-section');
                if (section) {
                    section.classList.toggle('expanded');
                }
            }
        });
    });
});

// ===========================
// MOBILE DROPDOWN FIX FOR BOOTSTRAP
// ===========================
// Enables manual dropdown toggling on mobile (for navbar dropdowns)
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.dropdown-toggle').forEach(function (toggle) {
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();

                const parent = this.closest('.dropdown');
                const menu = parent.querySelector('.dropdown-menu');
                const isShown = menu.classList.contains('show');

                // Hide other open dropdowns
                document.querySelectorAll('.dropdown-menu.show').forEach(function (openMenu) {
                    if (openMenu !== menu) openMenu.classList.remove('show');
                });

                // Toggle this dropdown
                menu.classList.toggle('show', !isShown);

                return false;
            }
        }, true);
    });

    // Hide dropdowns when clicking outside (mobile)
    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 991 && !e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu.show').forEach(function (menu) {
                menu.classList.remove('show');
            });
        }
    });
});

// ===========================
// MOBILE SUBMENU (Business Portfolio nested dropdowns)
// ===========================
document.addEventListener('DOMContentLoaded', function () {
    var submenuHeaders = document.querySelectorAll('.mobile-submenu-header');
    submenuHeaders.forEach(function (header) {
        header.onclick = function (e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                e.stopPropagation();
                var submenu = this.closest('.mobile-submenu');
                if (submenu) {
                    // Close all other submenus first
                    document.querySelectorAll('.mobile-submenu.expanded').forEach(function (s) {
                        if (s !== submenu) s.classList.remove('expanded');
                    });
                    // Toggle this one
                    submenu.classList.toggle('expanded');
                }
            }
        };
    });
});

// ===========================
// EXPORT FUNCTIONS (for potential module usage)
// ===========================
window.valuexUtils = {
    formatCurrency,
    formatDate,
    scrollToElement,
    copyToClipboard,
    getBrowserInfo,
    isMobile,
    trackEvent
};
