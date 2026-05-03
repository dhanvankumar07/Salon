// script.js - All interactive features (no frameworks)
// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
    }
  });
});

// Smooth Scroll for navigation links
function smoothScroll(targetId) {
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const hash = anchor.getAttribute('href');
    if (hash === "#" || hash === "") return;
    const target = hash.substring(1);
    if (document.getElementById(target)) {
      e.preventDefault();
      smoothScroll(target);
    }
  });
});

// Hero "Book Appointment" button
const bookHeroBtn = document.getElementById('bookHeroBtn');
if (bookHeroBtn) {
  bookHeroBtn.addEventListener('click', () => smoothScroll('appointment'));
}

// --- Appointment Form Validation & Success Popup ---
const bookingForm = document.getElementById('bookingForm');

function showPopupMessage(message, isError = false) {
  const popup = document.createElement('div');
  popup.innerText = message;
  popup.style.position = 'fixed';
  popup.style.bottom = '30px';
  popup.style.left = '50%';
  popup.style.transform = 'translateX(-50%)';
  popup.style.backgroundColor = isError ? '#b91c1c' : '#D4AF37';
  popup.style.color = isError ? '#fff' : '#000';
  popup.style.padding = '14px 28px';
  popup.style.borderRadius = '60px';
  popup.style.fontWeight = 'bold';
  popup.style.zIndex = '3000';
  popup.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
  popup.style.fontFamily = "'Inter', sans-serif";
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 3200);
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!name || !phone || !service || !date || !time) {
      showPopupMessage('❌ Please fill all booking fields.', true);
      return;
    }
    // Simple phone validation
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!phoneRegex.test(phone) && phone.length < 8) {
      showPopupMessage('📱 Please enter a valid phone number.', true);
      return;
    }
    showPopupMessage(`✨ Thank you ${name}! Your ${service} is booked for ${date} at ${time}. We'll confirm shortly.`);
    bookingForm.reset();
  });
}

// --- Lightbox Gallery ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.querySelector('.close-lightbox');

document.querySelectorAll('.gallery-item img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('active');
  });
});

if (closeLightbox) {
  closeLightbox.addEventListener('click', () => lightbox.classList.remove('active'));
}
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}

// --- Contact Form Validation ---
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMsg').value.trim();
    if (!name || !email || !message) {
      showPopupMessage('Please fill name, email and message.', true);
    } else if (!email.includes('@') || !email.includes('.')) {
      showPopupMessage('Enter a valid email address.', true);
    } else {
      showPopupMessage(`📧 Thanks ${name}! We'll reach out soon.`);
      contactForm.reset();
    }
  });
}

// --- Testimonial Auto-sliding Carousel with Dots ---
const slides = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('dotsContainer');
let currentSlide = 0;
let slideInterval;

if (slides.length > 0 && dotsContainer) {
  // Create dots
  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === currentSlide) dot.classList.add('active-dot');
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(idx);
      startAutoSlide();
    });
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active-dot', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    goToSlide(next);
  }

  function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  startAutoSlide();
}

// --- Intersection Observer for Scroll Fade-in Animations ---
const fadeElements = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Stop observing once visible
    }
  });
}, { threshold: 0.15 });

fadeElements.forEach(el => observer.observe(el));

// Also observe additional dynamic sections that may not have fade-up class but needed
document.querySelectorAll('.service-card, .gallery-grid, .testimonial-slider, .form-container, .about-card, #contact .fade-up').forEach(el => {
  if (!el.classList.contains('fade-up')) {
    el.classList.add('fade-up');
    observer.observe(el);
  }
});

// --- Set Minimum Date for Appointment Date Picker ---
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

// --- Initial visibility check for elements already in view on load ---
window.addEventListener('load', () => {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
      observer.unobserve(el);
    }
  });
  // Force hero section to have any needed background
});

// Optional: smooth handling for any hash in URL on page load
if (window.location.hash) {
  const targetId = window.location.hash.substring(1);
  setTimeout(() => {
    const targetElement = document.getElementById(targetId);
    if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}