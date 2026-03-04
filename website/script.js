// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Animate stats on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const animateStats = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = stat.textContent;
                const isNumber = !isNaN(parseInt(target.replace(/[^0-9]/g, '')));
                
                if (isNumber) {
                    animateNumber(stat, target);
                }
            });
            observer.unobserve(entry.target);
        }
    });
};

const animateNumber = (element, target) => {
    const duration = 2000;
    const start = 0;
    const end = parseInt(target.replace(/[^0-9]/g, ''));
    const increment = end / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target.includes('+') ? '+' : '');
        }
    }, 16);
};

// Observe stats section
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver(animateStats, observerOptions);
    observer.observe(statsSection);
}

// Feature cards animation on scroll
const featureCards = document.querySelectorAll('.feature-card');
const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            featureObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

featureCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    featureObserver.observe(card);
});

// Console message for developers
console.log('%c🤖 AI Employee Project', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cBuilt with ❤️ for Personal AI Employee Hackathon', 'font-size: 14px; color: #6b7280;');
console.log('%cGold Tier: 100% Complete | Platinum Tier: In Progress', 'font-size: 14px; color: #10b981;');
console.log('%cCheck out the GitHub repo: https://github.com/AnasMehmood0/Persnoal-ai-employee-FTEs', 'font-size: 14px; color: #2563eb;');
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
