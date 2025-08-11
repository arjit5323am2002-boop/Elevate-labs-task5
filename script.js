// Add class to detect JS enabled
document.documentElement.classList.add('js-enabled');

// Show current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.1});
reveals.forEach(el => observer.observe(el));

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('primaryNav');
navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});
