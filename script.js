// Advanced Webflow-style interactions and animations
document.addEventListener('DOMContentLoaded', function() {
    // Page loader
    const pageLoader = document.querySelector('.page-loader');
    const scrollProgress = document.querySelector('.scroll-progress');
    
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            pageLoader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }, 1000);
    });
    
    // Scroll progress bar
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    
    // Section navigation functionality
    const sections = document.querySelectorAll('section, .footer');
    const navDots = document.querySelectorAll('.nav-dot');
    let currentSection = 0;
    let isScrolling = false;
    
    // Update active navigation dot
    function updateActiveNavDot(index) {
        navDots.forEach(dot => dot.classList.remove('active'));
        if (navDots[index]) {
            navDots[index].classList.add('active');
        }
    }
    
    // Navigate to section
    function navigateToSection(index, smooth = true) {
        if (index >= 0 && index < sections.length && !isScrolling) {
            isScrolling = true;
            currentSection = index;
            
            const targetSection = sections[index];
            targetSection.scrollIntoView({ 
                behavior: smooth ? 'smooth' : 'auto',
                block: 'start'
            });
            
            updateActiveNavDot(index);
            
            // Reset scrolling flag after animation
            setTimeout(() => {
                isScrolling = false;
            }, 1000);
        }
    }
    
    // Navigation dot click handlers
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            navigateToSection(index);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            if (currentSection < sections.length - 1) {
                navigateToSection(currentSection + 1);
            }
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            if (currentSection > 0) {
                navigateToSection(currentSection - 1);
            }
        } else if (e.key === 'Home') {
            e.preventDefault();
            navigateToSection(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            navigateToSection(sections.length - 1);
        }
    });
    
    // Wheel event for section navigation
    let wheelTimeout;
    document.addEventListener('wheel', (e) => {
        if (isScrolling) return;
        
        clearTimeout(wheelTimeout);
        wheelTimeout = setTimeout(() => {
            if (e.deltaY > 0 && currentSection < sections.length - 1) {
                // Scroll down
                navigateToSection(currentSection + 1);
            } else if (e.deltaY < 0 && currentSection > 0) {
                // Scroll up
                navigateToSection(currentSection - 1);
            }
        }, 50);
    }, { passive: true });
    
    // Touch/swipe support for mobile
    let touchStartY = 0;
    let touchEndY = 0;
    
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    document.addEventListener('touchend', (e) => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold && !isScrolling) {
            if (diff > 0 && currentSection < sections.length - 1) {
                // Swipe up - go to next section
                navigateToSection(currentSection + 1);
            } else if (diff < 0 && currentSection > 0) {
                // Swipe down - go to previous section
                navigateToSection(currentSection - 1);
            }
        }
    }
    
    // Intersection Observer to update current section
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                const sectionIndex = Array.from(sections).indexOf(entry.target);
                if (sectionIndex !== -1 && !isScrolling) {
                    currentSection = sectionIndex;
                    updateActiveNavDot(sectionIndex);
                }
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '-10% 0px -10% 0px'
    });
    
    // Observe all sections
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    // Navigation smooth scrolling (updated for section navigation)
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const sectionIndex = Array.from(sections).findIndex(section => 
                section.id === targetId || section.classList.contains(targetId)
            );
            
            if (sectionIndex !== -1) {
                navigateToSection(sectionIndex);
            }
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.15)';
            navbar.style.backdropFilter = 'blur(25px)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.1)';
            navbar.style.backdropFilter = 'blur(20px)';
        }
    });
    
    // Advanced Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add section transition effect
                if (entry.target.classList.contains('section-transition')) {
                    entry.target.classList.add('in-view');
                }
                
                // Stagger animation for feature cards
                if (entry.target.classList.contains('features-grid')) {
                    const cards = entry.target.querySelectorAll('.feature-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `slideInUp 0.8s ease forwards`;
                            card.style.animationDelay = `${index * 0.2}s`;
                        }, index * 100);
                    });
                }
                
                // Animate stats counters
                if (entry.target.classList.contains('stats')) {
                    animateCounters(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature-card, .features-grid, .about-text, .about-visual, .tokenomics h2, .tokenomics-chart, .stats, .section-transition');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Basic mascot hover interaction (enhanced version below)
    const mascotBasic = document.querySelector('.mascot');
    if (mascotBasic) {
        mascotBasic.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        mascotBasic.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Enhanced parallax effect with performance optimization
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Hero parallax elements
        const parallaxElements = document.querySelectorAll('.mushroom, .vine');
        parallaxElements.forEach((element, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
        
        // Floating particles parallax
        const particles = document.querySelector('.floating-particles');
        if (particles) {
            const yPos = -(scrolled * 0.2);
            particles.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }
        
        // Mascot subtle parallax
        const mascot = document.querySelector('.mascot');
        if (mascot && scrolled < window.innerHeight) {
            const yPos = scrolled * 0.1;
            mascot.style.transform = `translate3d(0, ${yPos}px, 0)`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        updateScrollProgress();
        
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
    
    // Feature cards stagger animation
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Tokenomics chart animation trigger
    const pieChart = document.querySelector('.pie-chart');
    if (pieChart) {
        const chartObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.5 });
        
        chartObserver.observe(pieChart);
    }
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .feature-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add ripple effect to buttons
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Enhanced stats counter animation
    function animateCounters(statsContainer) {
        const stats = statsContainer.querySelectorAll('.stat h3');
        
        stats.forEach((stat, index) => {
            const finalValue = stat.textContent;
            const numericValue = parseInt(finalValue.replace(/\D/g, ''));
            const suffix = finalValue.replace(/[\d]/g, '');
            
            setTimeout(() => {
                let current = 0;
                const increment = numericValue / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= numericValue) {
                        current = numericValue;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(current) + suffix;
                    
                    // Add pulsing effect during counting
                    stat.style.transform = `scale(${1 + Math.sin(current / 10) * 0.05})`;
                }, 50);
            }, index * 200);
        });
    }
    
    // Mobile menu toggle (for future mobile optimization)
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.classList.add('mobile-menu-toggle');
    mobileMenuToggle.innerHTML = '☰';
    mobileMenuToggle.style.display = 'none';
    
    // Add mobile menu functionality for smaller screens
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            mobileMenuToggle.style.display = 'block';
            document.querySelector('.nav-menu').style.display = 'none';
        } else {
            mobileMenuToggle.style.display = 'none';
            document.querySelector('.nav-menu').style.display = 'flex';
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
    
    // Advanced interactive elements
    
    // Magnetic effect for buttons
    const magneticElements = document.querySelectorAll('.btn-primary, .btn-secondary, .feature-btn');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0px, 0px) scale(1)';
        });
    });
    
    // Enhanced mascot interactions
    const mascot = document.querySelector('.mascot');
    if (mascot) {
        let isAnimating = false;
        
        mascot.addEventListener('click', function() {
            if (!isAnimating) {
                isAnimating = true;
                this.style.animation = 'bounce 0.6s ease-in-out, pulse 0.6s ease-in-out';
                
                // Create sparkle effect
                createSparkles(this);
                
                setTimeout(() => {
                    this.style.animation = 'bounce 3s ease-in-out infinite';
                    isAnimating = false;
                }, 600);
            }
        });
    }
    
    // Sparkle effect function
    function createSparkles(element) {
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '4px';
            sparkle.style.height = '4px';
            sparkle.style.background = '#ff6b6b';
            sparkle.style.borderRadius = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            
            const rect = element.getBoundingClientRect();
            sparkle.style.left = (rect.left + rect.width / 2) + 'px';
            sparkle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(sparkle);
            
            const angle = (i / 8) * Math.PI * 2;
            const distance = 50 + Math.random() * 30;
            const duration = 800 + Math.random() * 400;
            
            sparkle.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: duration,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => sparkle.remove();
        }
    }
    
    // Enhanced logo easter egg
    let clickCount = 0;
    const logo = document.querySelector('.nav-logo h2');
    if (logo) {
        logo.addEventListener('click', function() {
            clickCount++;
            
            // Visual feedback for each click
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            if (clickCount >= 5) {
                // Enhanced easter egg
                const mushrooms = document.querySelectorAll('.mushroom');
                const vines = document.querySelectorAll('.vine');
                
                mushrooms.forEach((mushroom, index) => {
                    setTimeout(() => {
                        mushroom.style.animation = 'bounce 0.5s ease-in-out infinite';
                        mushroom.style.filter = 'hue-rotate(90deg) brightness(1.2)';
                    }, index * 100);
                });
                
                vines.forEach((vine, index) => {
                    setTimeout(() => {
                        vine.style.animation = 'sway 0.3s ease-in-out infinite';
                    }, index * 50);
                });
                
                // Reset after 3 seconds
                setTimeout(() => {
                    mushrooms.forEach(mushroom => {
                        mushroom.style.animation = 'float 6s ease-in-out infinite';
                        mushroom.style.filter = 'none';
                    });
                    vines.forEach(vine => {
                        vine.style.animation = 'sway 4s ease-in-out infinite';
                    });
                }, 3000);
                
                clickCount = 0;
            }
        });
    }
    
    // Floating Zubbie interaction
    const floatingZubbie = document.querySelector('.floating-zubbie');
    if (floatingZubbie) {
        floatingZubbie.addEventListener('click', function() {
            this.style.animation = 'float 1s ease-in-out, morphing 2s ease-in-out';
            createSparkles(this);
            
            setTimeout(() => {
                this.style.animation = 'float 4s ease-in-out infinite, morphing 8s ease-in-out infinite';
            }, 2000);
        });
    }
});

// Add CSS for animations that need to be triggered by JavaScript
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .feature-card,
    .about-text,
    .about-visual,
    .tokenomics h2,
    .tokenomics-chart {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .section-title {
        text-align: center;
        font-size: 2.5rem;
        color: white;
        margin-bottom: 50px;
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    
    .section-title.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .mobile-menu-toggle {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 10px;
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.15);
            backdrop-filter: blur(25px);
            flex-direction: column;
            padding: 20px;
            border-radius: 0 0 20px 20px;
        }
        
        .nav-menu.show {
            display: flex !important;
        }
        
        .scroll-progress {
            height: 3px;
        }
        
        .page-loader {
            backdrop-filter: blur(10px);
        }
    }
    
    /* Smooth transitions for all interactive elements */
    * {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
`;
document.head.appendChild(style);
