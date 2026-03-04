/**
 * AI Employee - Professional Website JavaScript
 * Enhanced with animations, counters, and interactive features
 */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Loading Animation
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 1000);
        });
    }
    
    // Smooth Scrolling for Navigation Links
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
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    // Animated Stats Counter
    const statCards = document.querySelectorAll('.stat-card');
    
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start).toLocaleString();
            }
        }, 16);
    };
    
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                const target = parseInt(card.getAttribute('data-target'));
                const countElement = card.querySelector('.count');
                
                if (countElement) {
                    animateCounter(countElement, target);
                }
                
                // Animate progress bar
                const progressBar = card.querySelector('.progress-bar');
                if (progressBar) {
                    const width = target >= 12 ? '100%' : `${(target / 12) * 100}%`;
                    progressBar.style.width = width;
                }
                
                statObserver.unobserve(card);
            }
        });
    }, { threshold: 0.5 });
    
    statCards.forEach(card => {
        statObserver.observe(card);
    });
    
    // Feature Cards Animation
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
    
    // Back to Top Button
    const backToTop = document.getElementById('backToTop');
    
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
    
    // Parallax Effect for Hero Section
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            
            if (heroContent && scrolled < hero.offsetHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight);
            }
        });
    }
    
    // Architecture Diagram Animation
    const diagramCards = document.querySelectorAll('.diagram-card');
    
    const diagramObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
                diagramObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    diagramCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = `translateX(${index % 2 === 0 ? '-50px' : '50px'})`;
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        diagramObserver.observe(card);
    });
    
    // Tech Stack Animation
    const techItems = document.querySelectorAll('.tech-item');
    
    const techObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 50);
                techObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    techItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        techObserver.observe(item);
    });
    
    // Console Message for Developers
    console.log('%c🤖 AI Employee Project', 'font-size: 24px; font-weight: bold; color: #2563eb;');
    console.log('%cBuilt with ❤️ for Personal AI Employee Hackathon', 'font-size: 16px; color: #64748b;');
    console.log('%cGold Tier: 100% Complete | Platinum Tier: In Progress', 'font-size: 16px; color: #10b981;');
    console.log('%cGitHub: https://github.com/AnasMehmood0/Persnoal-ai-employee-FTEs', 'font-size: 16px; color: #2563eb;');
    
});

// Add active class to current nav link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add loading state to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#' || !this.getAttribute('href')) {
            e.preventDefault();
            this.classList.add('loading');
            
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// Intersection Observer for fade-in animations
const fadeElements = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.classList.add('fade-in');
    fadeObserver.observe(el);
});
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
