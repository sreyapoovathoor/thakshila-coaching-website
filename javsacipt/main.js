// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling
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

// Button click handlers
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        console.log('Button clicked: ' + this.textContent);
        // Add your custom functionality here
    });
});

// Navbar sticky effect on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
    }
});

// Contact icon functionality
const phoneIcon = document.querySelector('.phone-icon');
const whatsappIcon = document.querySelector('.whatsapp-icon');

phoneIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Phone icon clicked');
    // Add your phone contact logic here
});

whatsappIcon.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('WhatsApp icon clicked');
    // Add your WhatsApp logic here
});

// Carousel navigation
const carouselTrack = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (carouselTrack && prevBtn && nextBtn) {
    const card = carouselTrack.querySelector('.carousel-card');
    const cardWidth = card ? card.clientWidth + 16 : 320;

    prevBtn.addEventListener('click', () => {
        carouselTrack.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        carouselTrack.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });
}

