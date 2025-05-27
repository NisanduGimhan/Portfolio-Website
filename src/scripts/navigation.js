export function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  
  // Handle navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
    
    updateActiveNavLink();
  });
  
  // Mobile menu toggle
  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    
    // Toggle icon between bars and x
    const icon = mobileMenuButton.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
  
  // Handle navigation link clicks
  [...navLinks, ...mobileNavLinks].forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Hide mobile menu when a link is clicked
      if (!link.classList.contains('nav-link')) {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
      
      // Smooth scroll to section
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      window.scrollTo({
        top: targetSection.offsetTop - 100,
        behavior: 'smooth'
      });
      
      // Update active link
      updateActiveNavLink();
    });
  });
  
  // Update active navigation link based on scroll position
  function updateActiveNavLink() {
    const scrollPosition = window.scrollY;
    
    // Get all sections
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = `#${section.id}`;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
        });
        mobileNavLinks.forEach(link => {
          link.classList.remove('active');
        });
        
        // Add active class to corresponding links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
          }
        });
        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  // Initialize active link on page load
  updateActiveNavLink();
}