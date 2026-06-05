// Custom cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  if (cursor) cursor.style.left = mx + 'px';
  if (cursor) cursor.style.top = my + 'px';
});

setInterval(function() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  if (ring) ring.style.left = rx + 'px';
  if (ring) ring.style.top = ry + 'px';
}, 16);

// Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
revealElements.forEach(el => observer.observe(el));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Set minimum dates for date inputs
const today = new Date().toISOString().split('T')[0];
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');
if (checkinInput) checkinInput.setAttribute('min', today);
if (checkoutInput) checkoutInput.setAttribute('min', today);