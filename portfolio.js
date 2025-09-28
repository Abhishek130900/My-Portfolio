/**
 * Complete Portfolio JavaScript
 * Handles navigation, portfolio carousel, mobile menu, and animations
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ELEMENT SELECTORS =====
    const navLinks = document.querySelectorAll('header nav a');
    const logoLink = document.querySelector('.logo');
    const sections = document.querySelectorAll('section');
    const menuIcon = document.querySelector('#menu-icon');
    const navBar = document.querySelector('header nav');
    const header = document.querySelector('header');
    const barBox = document.querySelector('.bar-box');
    
    // Portfolio Elements
    const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
    const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left');
    const portfolioCarousel = document.querySelector('.portfolio-carousel');
    const imgSlide = document.querySelector('.img-slide');
    const portfolioDetails = document.querySelectorAll('.portfolio-detail');
    
    // Resume Elements
    const resumeBtns = document.querySelectorAll('.resume-btn');
    const resumeDetails = document.querySelectorAll('.resume-detail');
    
    // Contact Form
    const contactForm = document.querySelector('.contact form');
    
    // Portfolio Configuration
    let portfolioIndex = 0;
    const totalPortfolioItems = portfolioDetails.length || 4;
    
    // Auto-play Configuration
    let autoPlayInterval;
    const autoPlayDelay = 5000; // 5 seconds
    
    // Touch/Swipe Variables
    let startX = 0;
    let endX = 0;
    const swipeThreshold = 50;
    
    // ===== UTILITY FUNCTIONS =====
    
    /**
     * Add delay utility
     */
    const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
    
    /**
     * Debounce function for performance
     */
    const debounce = (func, wait) => {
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
    
    // ===== NAVIGATION FUNCTIONS =====
    
    /**
     * Activate page transition animations
     */
    const activePage = () => {
        // Remove active class from header
        if (header) {
            header.classList.remove('active');
            setTimeout(() => {
                header.classList.add('active');
            }, 1100);
        }
        
        // Remove active class from nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Handle bar box animation
        if (barBox) {
            barBox.classList.remove('active');
            setTimeout(() => {
                barBox.classList.add('active');
            }, 1100);
        }
        
        // Remove active class from all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Close mobile menu
        closeMobileMenu();
    };
    
    /**
     * Close mobile menu
     */
    const closeMobileMenu = () => {
        if (menuIcon && navBar) {
            menuIcon.classList.remove('bx-x');
            navBar.classList.remove('active');
        }
    };
    
    /**
     * Open mobile menu
     */
    const toggleMobileMenu = () => {
        if (menuIcon && navBar) {
            menuIcon.classList.toggle('bx-x');
            navBar.classList.toggle('active');
        }
    };
    
    // ===== PORTFOLIO FUNCTIONS =====
    
    /**
     * Update portfolio display
     */
    const updatePortfolio = () => {
        // Update image slide position
        if (imgSlide) {
            imgSlide.style.transform = `translateX(calc(${portfolioIndex * -100}% - ${portfolioIndex * 2}rem))`;
        }
        
        // Update portfolio details
        portfolioDetails.forEach((detail, index) => {
            detail.classList.toggle('active', index === portfolioIndex);
        });
        
        // Update navigation button states
        updatePortfolioNavigation();
    };
    
    /**
     * Update portfolio navigation buttons
     */
    const updatePortfolioNavigation = () => {
        if (arrowLeft) {
            arrowLeft.classList.toggle('disabled', portfolioIndex === 0);
        }
        
        if (arrowRight) {
            arrowRight.classList.toggle('disabled', portfolioIndex === totalPortfolioItems - 1);
        }
    };
    
    /**
     * Go to next portfolio item
     */
    const nextPortfolio = () => {
        if (portfolioIndex < totalPortfolioItems - 1) {
            portfolioIndex++;
            updatePortfolio();
        }
    };
    
    /**
     * Go to previous portfolio item
     */
    const prevPortfolio = () => {
        if (portfolioIndex > 0) {
            portfolioIndex--;
            updatePortfolio();
        }
    };
    
    /**
     * Go to specific portfolio item
     */
    const goToPortfolio = (index) => {
        if (index >= 0 && index < totalPortfolioItems) {
            portfolioIndex = index;
            updatePortfolio();
        }
    };
    
    /**
     * Handle swipe gesture
     */
    const handleSwipe = () => {
        const diff = startX - endX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                nextPortfolio();
            } else {
                // Swipe right - previous slide
                prevPortfolio();
            }
        }
    };
    
    // ===== AUTO-PLAY FUNCTIONS =====
    
    /**
     * Start auto-play
     */
    const startAutoPlay = () => {
        if (totalPortfolioItems > 1) {
            autoPlayInterval = setInterval(() => {
                if (portfolioIndex < totalPortfolioItems - 1) {
                    nextPortfolio();
                } else {
                    goToPortfolio(0);
                }
            }, autoPlayDelay);
        }
    };
    
    /**
     * Stop auto-play
     */
    const stopAutoPlay = () => {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    };
    
    // ===== RESUME FUNCTIONS =====
    
    /**
     * Update resume section
     */
    const updateResume = (activeIndex) => {
        // Update resume buttons
        resumeBtns.forEach((btn, index) => {
            btn.classList.toggle('active', index === activeIndex);
        });
        
        // Update resume details
        resumeDetails.forEach((detail, index) => {
            detail.classList.toggle('active', index === activeIndex);
        });
    };
    
    // ===== ANIMATION FUNCTIONS =====
    
    /**
     * Animate elements on scroll
     */
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animated');
            }
        });
    };
    
    /**
     * Typing animation
     */
    const initTypingAnimation = () => {
        const typingText = document.querySelector('.typing-text');
        if (!typingText) return;
        
        const textArray = ['Web Developer', 'AI Enthusiast', 'Full Stack Developer', 'Problem Solver'];
        let textIndex = 0;
        let charIndex = 0;
        let currentText = '';
        let isDeleting = false;
        
        const typeText = () => {
            if (isDeleting) {
                currentText = textArray[textIndex].substring(0, charIndex - 1);
                charIndex--;
            } else {
                currentText = textArray[textIndex].substring(0, charIndex + 1);
                charIndex++;
            }
            
            typingText.textContent = currentText;
            
            let typeSpeed = isDeleting ? 100 : 200;
            
            if (!isDeleting && charIndex === textArray[textIndex].length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % textArray.length;
                typeSpeed = 500;
            }
            
            setTimeout(typeText, typeSpeed);
        };
        
        typeText();
    };
    
    // ===== EVENT LISTENERS =====
    
    // Mobile Menu Toggle
    if (menuIcon) {
        menuIcon.addEventListener('click', toggleMobileMenu);
    }
    
    // Navigation Links
    navLinks.forEach((link, idx) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (!link.classList.contains('active')) {
                activePage();
                link.classList.add('active');
                
                setTimeout(() => {
                    if (sections[idx]) {
                        sections[idx].classList.add('active');
                    }
                }, 1100);
            }
        });
    });
    
    // Logo Click
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (navLinks[0] && !navLinks[0].classList.contains('active')) {
                activePage();
                navLinks[0].classList.add('active');
                
                setTimeout(() => {
                    if (sections[0]) {
                        sections[0].classList.add('active');
                    }
                }, 1100);
            }
        });
    }
    
    // Portfolio Navigation
    if (arrowRight) {
        arrowRight.addEventListener('click', nextPortfolio);
    }
    
    if (arrowLeft) {
        arrowLeft.addEventListener('click', prevPortfolio);
    }
    
    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'ArrowRight':
                nextPortfolio();
                break;
            case 'ArrowLeft':
                prevPortfolio();
                break;
            case 'Escape':
                closeMobileMenu();
                break;
        }
    });
    
    // Touch/Swipe Events
    if (portfolioCarousel) {
        portfolioCarousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        portfolioCarousel.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        }, { passive: true });
        
        // Mouse events for desktop drag
        portfolioCarousel.addEventListener('mousedown', (e) => {
            startX = e.clientX;
        });
        
        portfolioCarousel.addEventListener('mouseup', (e) => {
            endX = e.clientX;
            handleSwipe();
        });
    }
    
    // Resume Buttons
    resumeBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            updateResume(idx);
        });
    });
    
    // Contact Form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const formObject = {};
            
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Log form data (replace with actual submission logic)
            console.log('Form submitted:', formObject);
            
            // Show success message
            alert('Message sent successfully! I will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Auto-play Control
    const portfolioContainer = document.querySelector('.portfolio-container');
    if (portfolioContainer) {
        portfolioContainer.addEventListener('mouseenter', stopAutoPlay);
        portfolioContainer.addEventListener('mouseleave', startAutoPlay);
    }
    
    // Scroll Events
    window.addEventListener('scroll', debounce(animateOnScroll, 100));
    
    // Resize Events
    window.addEventListener('resize', debounce(() => {
        updatePortfolio();
    }, 250));
    
    // ===== INITIALIZATION =====
    
    /**
     * Initialize portfolio
     */
    const initPortfolio = () => {
        if (totalPortfolioItems > 0) {
            updatePortfolio();
        }
    };
    
    /**
     * Initialize navigation
     */
    const initNavigation = () => {
        if (navLinks.length > 0 && sections.length > 0) {
            if (!window.location.hash) {
                navLinks[0].classList.add('active');
                sections[0].classList.add('active');
            }
        }
    };
    
    /**
     * Initialize resume section
     */
    const initResume = () => {
        if (resumeBtns.length > 0) {
            updateResume(0);
        }
    };
    
    /**
     * Main initialization function
     */
    const init = () => {
        initNavigation();
        initPortfolio();
        initResume();
        initTypingAnimation();
        animateOnScroll();
        
        // Start auto-play (uncomment if needed)
        // startAutoPlay();
        
        console.log('Portfolio JavaScript initialized successfully!');
    };
    
    // Initialize everything
    init();
    
    // ===== PUBLIC API (for external use) =====
    
    // Expose functions for external use
    window.portfolioAPI = {
        goToPortfolio,
        nextPortfolio,
        prevPortfolio,
        startAutoPlay,
        stopAutoPlay,
        updateResume,
        closeMobileMenu
    };
    
});
function openCertificate(certId) {
    // Updated certificate URLs with actual Google Drive links
    const certificates = {
        'salesforce-agentblazer': 'https://drive.google.com/file/d/1UkUwMjOoGEu42tlMZRsCI7mqg5f5qS_5/view?usp=drive_link',
        'aws-generative-ai': 'https://drive.google.com/file/d/1xMRMaBvEgkXoJM6OwFSPP4EtvorSop5k/view?usp=drive_link',
        'aws-devops': 'https://drive.google.com/file/d/YOUR_AWS_DEVOPS_FILE_ID/view?usp=sharing',
        'aws-cloud-practitioner': 'https://drive.google.com/file/d/YOUR_AWS_CLOUD_FILE_ID/view?usp=sharing',
        'tata-data-visualization': 'https://drive.google.com/file/d/YOUR_TATA_FILE_ID/view?usp=sharing',
        'accenture-data-analytics': 'https://drive.google.com/file/d/YOUR_ACCENTURE_FILE_ID/view?usp=sharing',
        'cisco-data-science': 'https://drive.google.com/file/d/YOUR_CISCO_FILE_ID/view?usp=sharing',
        'google-cloud-gemini': 'https://www.cloudskillsboost.google/public_profiles/65aba8db-7f6f-4924-94e7-1ea0250f96e6/badges/14928650?utm_medium=social&utm_source=linkedin&utm_campaign=ql-social-share',
        'google-cloud-gen-ai': 'https://drive.google.com/file/d/1df_dRQCSWc-F-D-MqNcMjAZtlfZgex9k/view?usp=drive_link',
        'aws-codeguru': 'https://drive.google.com/file/d/YOUR_AWS_CODEGURU_FILE_ID/view?usp=sharing',
        'aws-testing': 'https://drive.google.com/file/d/YOUR_AWS_TESTING_FILE_ID/view?usp=sharing',
        'aws-cli': 'https://drive.google.com/file/d/1xQT1sH-BJopji_5XfoPKDFO6eTdHyHB8/view?usp=drive_link',
        'aws-serverless': 'https://drive.google.com/file/d/1WIIN0uCNMt-EFeg_B6oRfK6qL45kVFZ8/view?usp=drive_link'
    };
    
    if (certificates[certId]) {
        // Open certificate in new tab
        window.open(certificates[certId], '_blank');
    } else {
        alert('Certificate link not available yet. Please contact for more details.');
    }
}