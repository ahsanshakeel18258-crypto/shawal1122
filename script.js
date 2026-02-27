// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Animation using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Stop observing once it's visible
        }
    });
}, observerOptions);

// Elements to animate
document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.fade-up, .fade-in-left, .fade-in-right');
    hiddenElements.forEach((el) => observer.observe(el));
});

// Simple cart increment logic for demo
const cartIcon = document.querySelector('.icon:nth-of-type(2)');
const cartCount = document.querySelector('.cart-count');
let count = 0;

cartIcon.addEventListener('click', () => {
    count++;
    cartCount.textContent = count;
    // Add a tiny bump animation
    cartCount.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
});
