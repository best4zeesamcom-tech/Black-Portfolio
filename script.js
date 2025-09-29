// Function to check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
    rect.bottom >= 0
    );
}

// Function to handle scroll animations
function handleScrollAnimations() {
    const elementsToAnimate = document.querySelectorAll('.hero-text, .hero img, .section-heading, .project-card, .about-image, .about-text, .contact-info, .contact-form, .footer-col');
    
    elementsToAnimate.forEach(element => {
    if (isInViewport(element)) {
        element.classList.add('animate');
        
        // Special handling for skill bars
        if (element.classList.contains('about-text')) {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
        }
    }
    });
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
    header.classList.add('scrolled');
    } else {
    header.classList.remove('scrolled');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initial check for elements already in viewport
    handleScrollAnimations();
    handleHeaderScroll();
    
    // Add event listeners
    window.addEventListener('scroll', handleScrollAnimations);
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 100,
            behavior: 'smooth'
        });
        }
    });
    });
});