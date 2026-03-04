/**
 * Pixel-Perfect Navbar - Enhanced JavaScript
 * Professional navigation with smooth interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar Elements
    const navbar = document.querySelector('.navbar');
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarNav = document.querySelector('.navbar-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburgerLines = document.querySelectorAll('.hamburger-line');
    
    // Mobile Menu Toggle
    if (navbarToggle && navbarNav) {
        navbarToggle.addEventListener('click', function() {
            const isActive = navbarNav.classList.toggle('active');
            this.setAttribute('aria-expanded', isActive);
            
            // Animate hamburger
            hamburgerLines.forEach((line, index) => {
                if (isActive) {
                    line.style.transform = index === 0 
                        ? 'translateY(8px) rotate(45deg)' 
                        : index === 1 
                        ? 'scale(0)' 
                        : 'translateY(-8px) rotate(-45deg)';
                } else {
                    line.style.transform = 'none';
                }
            });
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = isActive ? 'hidden' : '';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navbar.contains(event.target) && navbarNav.classList.contains('active')) {
                navbarNav.classList.remove('active');
                navbarToggle.setAttribute('aria-expanded', 'false');
                hamburgerLines.forEach(line => line.style.transform = 'none');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navbarNav.classList.contains('active')) {
                navbarNav.classList.remove('active');
                navbarToggle.setAttribute('aria-expanded', 'false');
                hamburgerLines.forEach(line => line.style.transform = 'none');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarNav && navbarNav.classList.contains('active')) {
                navbarNav.classList.remove('active');
                if (navbarToggle) {
                    navbarToggle.setAttribute('aria-expanded', 'false');
                }
                hamburgerLines.forEach(line => line.style.transform = 'none');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Active Link Highlighting with Scroll Spy
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', () => {
        highlightNavLink();
        
        // Navbar scroll effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Smooth Scrolling with Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Keyboard Navigation
    navLinks.forEach((link, index) => {
        link.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowRight') {
                const nextLink = navLinks[index + 1] || navLinks[0];
                nextLink.focus();
            } else if (e.key === 'ArrowLeft') {
                const prevLink = navLinks[index - 1] || navLinks[navLinks.length - 1];
                prevLink.focus();
            }
        });
    });
    
    // Handle initial page load with hash
    const hash = window.location.hash;
    if (hash) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
            setTimeout(() => {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'auto'
                });
            }, 100);
        }
    }
    
    // Performance: Debounce scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    const debouncedScrollHandler = debounce(() => {
        highlightNavLink();
    }, 10);
    
    window.addEventListener('scroll', debouncedScrollHandler);
    
    // Console Message
    console.log('%c🤖 AI Employee - Professional Navbar', 'font-size: 18px; font-weight: bold; color: #2563eb;');
    console.log('%c✨ Pixel-perfect alignment & spacing', 'font-size: 14px; color: #64748b;');
    
});

// Handle resize events
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const navbarNav = document.querySelector('.navbar-nav');
        const navbarToggle = document.querySelector('.navbar-toggle');
        
        // Reset menu state on resize to desktop
        if (window.innerWidth > 768 && navbarNav && navbarNav.classList.contains('active')) {
            navbarNav.classList.remove('active');
            if (navbarToggle) {
                navbarToggle.setAttribute('aria-expanded', 'false');
            }
            document.querySelectorAll('.hamburger-line').forEach(line => {
                line.style.transform = 'none';
            });
            document.body.style.overflow = '';
        }
    }, 250);
});
