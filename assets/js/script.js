/* ================= MOBILE MENU & OVERLAY ================= */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.header__link');

// Create backdrop overlay element dynamically for a premium mobile experience
const navOverlay = document.createElement('div');
navOverlay.classList.add('nav__overlay');
document.body.appendChild(navOverlay);

// Modern toggle functionality
const toggleMenu = () => {
    navMenu.classList.toggle('show-menu');
    navOverlay.classList.toggle('show-overlay');
    
    // Toggle Icon animations
    const icon = navToggle.querySelector('i');
    if (navMenu.classList.contains('show-menu')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
        // Prevent background scrolling while menu is open
        document.body.style.overflow = 'hidden'; 
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
        document.body.style.overflow = '';
    }
};

// Event Listeners for Menu Toggle
if (navToggle) {
    navToggle.addEventListener('click', toggleMenu);
}

// Close menu when clicking on the dark overlay (Backdrop)
navOverlay.addEventListener('click', () => {
    if (navMenu.classList.contains('show-menu')) {
        toggleMenu();
    }
});

/* ================= SMOOTH SCROLL & CLOSE MENU ON LINK CLICK ================= */
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // If menu is open, elegantly close it
        if (navMenu.classList.contains('show-menu')) {
            toggleMenu();
        }
        
        // Advanced Smooth Scroll with precise header offset calculation
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId && targetId !== '#') {
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Get accurate header height to prevent overlapping content
                const headerOffset = document.getElementById('header').offsetHeight;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        }
    });
});

/* ================= CHANGE BACKGROUND HEADER ON SCROLL ================= */
const scrollHeader = () => {
    const header = document.getElementById('header');
    
    // Transform header dynamically when scrolling past 50vh
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
        document.body.classList.remove('hero-light-text');
    } else {
        header.classList.remove('scroll-header');
        document.body.classList.add('hero-light-text');
    }
};
window.addEventListener('scroll', scrollHeader);

// Setup correct header state immediately upon loading
document.body.classList.add('hero-light-text');
scrollHeader();

/* ================= SCROLL SECTIONS ACTIVE LINK (SCROLLSPY) ================= */
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120; // Extra offset for robust detection
        const sectionId = current.getAttribute('id');
        const sectionsClass = document.querySelector('.header__menu a[href*=' + sectionId + ']');

        if (sectionsClass) {
            // Apply active state dynamically as user scrolls
            if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active-link');
            } else {
                sectionsClass.classList.remove('active-link');
            }
        }
    });
};
window.addEventListener('scroll', scrollActive);

/* ================= SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER) ================= */
// Use modern IntersectionObserver API for performant fade+slide effects
const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Run animation only once
        }
    });
}, revealOptions);

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});

/* ================= FORM SIMULATION & UX ================= */
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulating UI loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processando...';
        submitBtn.disabled = true;

        // Simulate API call delay for realism
        setTimeout(() => {
            // Show clear success feedback
            contactMessage.innerHTML = '<span style="color: #28a745;"><i class="fa-solid fa-circle-check"></i> Solicitação enviada com sucesso! Nossa equipe entrará em contato em instantes.</span>';
            
            contactForm.reset();
            
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clean up message
            setTimeout(() => {
                contactMessage.innerHTML = '';
            }, 5000);
        }, 1500);
    });
}

/* ================= SHOW SCROLL TOP BUTTON ================= */
const scrollTop = () => {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (window.scrollY >= 560) {
        scrollTopBtn.classList.add('show-scroll');
    } else {
        scrollTopBtn.classList.remove('show-scroll');
    }
};
window.addEventListener('scroll', scrollTop);

/* Smooth scroll action for top button */
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
