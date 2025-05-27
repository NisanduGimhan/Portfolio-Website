import './styles/main.css';
import AOS from 'aos';
import Typed from 'typed.js';
import { initNavigation } from './scripts/navigation.js';
import { initSkills } from './scripts/skills.js';
import { initProjects } from './scripts/projects.js';
import { initContactForm } from './scripts/contact.js';
import { initParticles } from './scripts/particles.js';
import { initCustomCursor } from './scripts/cursor.js';
import { initThemeToggle } from './scripts/theme.js';

// Initialize AOS animation library
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: true,
  mirror: false
});

// Initialize typing animation
const typed = new Typed('#typing-text', {
  strings: [
    'Full-stack engineer in the making',
    'Curious about everything tech',
    'Building digital experiences',
    'Learning & creating every day'
  ],
  typeSpeed: 50,
  backSpeed: 30,
  backDelay: 2000,
  startDelay: 1000,
  loop: true
});

// DOM content loaded event
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initNavigation();
  initSkills();
  initProjects();
  initContactForm();
  initParticles();
  initCustomCursor();
  initThemeToggle();

  // Initialize scroll to top button
  const scrollToTopBtn = document.getElementById('scroll-to-top');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove('opacity-0');
      scrollToTopBtn.classList.add('opacity-100');
    } else {
      scrollToTopBtn.classList.remove('opacity-100');
      scrollToTopBtn.classList.add('opacity-0');
    }
  });
  
  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});