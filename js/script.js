// script.js - Portfolio Interactivity

// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');
const backToTop = document.querySelector('.back-to-top');
const form = document.querySelector('.contact-form');

// Smooth Scrolling for Nav Links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: 'smooth' });
    setActiveNav(link);
    closeMobileMenu();
  });
});

// Mobile Menu Toggle
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking link
function closeMobileMenu() {
  navMenu.classList.remove('active');
}

// Set Active Nav Link on Scroll
function setActiveNav(activeLink) {
  navLinks.forEach(link => link.classList.remove('active'));
  activeLink.classList.add('active');
}

let currentSection = 'home';
window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      const sectionId = section.getAttribute('id');
      const activeLink = document.querySelector(`[href="#${sectionId}"]`);
      if (activeLink) setActiveNav(activeLink);
    }
  });

  // Back to top visibility
  if (scrollPos > 1000) {
    backToTop.style.opacity = '1';
    backToTop.style.visibility = 'visible';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
  }
});

// Scroll Reveal Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
    }
  });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Typing Effect for Hero Tagline
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      element.classList.remove('typing');
    }
  }
  type();
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', () => {
  const tagline = document.querySelector('.hero-tagline');
  const fullText = tagline.textContent;
  tagline.textContent = '';
  tagline.classList.add('typing');
  
  setTimeout(() => typeWriter(tagline, fullText), 500);

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    console.log('Contact Form Submitted:', data);
    alert('Thank you! Message sent. (Console for demo)');
    form.reset();
  });

  // Back to top
  backToTop.addEventListener('click', () => {
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
  });

  // Project card hover tilt (simple CSS handles, JS for advanced if needed)
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
  });
});

// Preload animations
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

