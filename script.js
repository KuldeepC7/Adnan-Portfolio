// Navigation Scroll Logic
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('py-4');
        nav.firstElementChild.classList.add('shadow-2xl', 'bg-slate-950/80');
    } else {
        nav.classList.remove('py-4');
        nav.firstElementChild.classList.remove('shadow-2xl', 'bg-slate-950/80');
    }
});

// Scroll Reveal Observer
const observerOptions = {
    threshold: 0.15,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize reveal animations
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('section, .reveal');
    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
});

// Modern Cursor Trail if it was fancy, or just smooth interactions
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        // Subtle scale-up of anything interactive
    });
});

// High Tech Log
console.log('%c ADNANODDIN SYSTEM ARCHITECT ', 'background: #38bdf8; color: #000; font-weight: bold; padding: 5px; border-radius: 3px;');
console.log('%c INITIALIZING MODULES... OK ', 'color: #38bdf8;');
console.log('%c CORE NODE: HYDERABAD ', 'color: #6366f1;');
