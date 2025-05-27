export function initParticles() {
  const particlesContainer = document.getElementById('particles-container');
  const heroSection = document.getElementById('home');
  
  // Colors for particles
  const colors = [
    '#0891b2', // Primary
    '#7e22ce', // Secondary
    '#db2777', // Accent
  ];
  
  // Create particles
  for (let i = 0; i < 50; i++) {
    createParticle();
  }
  
  function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random size between 2-8px
    const size = Math.random() * 6 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    particle.style.left = `${x}%`;
    particle.style.top = `${y}%`;
    
    // Random color
    const colorIndex = Math.floor(Math.random() * colors.length);
    particle.style.backgroundColor = colors[colorIndex];
    
    // Random opacity
    particle.style.opacity = Math.random() * 0.6 + 0.2;
    
    // Add to container
    particlesContainer.appendChild(particle);
    
    // Animate
    animateParticle(particle);
  }
  
  function animateParticle(particle) {
    // Initial position
    const startX = parseFloat(particle.style.left);
    const startY = parseFloat(particle.style.top);
    
    // Random movement range
    const rangeX = Math.random() * 10 - 5;
    const rangeY = Math.random() * 10 - 5;
    
    // Random duration between 15-30s
    const duration = Math.random() * 15000 + 15000;
    
    // Start animation timestamp
    let startTime = null;
    
    // Animation loop
    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      
      // Calculate progress
      const progress = (timestamp - startTime) / duration;
      
      if (progress < 1) {
        // Calculate new position
        const x = startX + Math.sin(progress * 2 * Math.PI) * rangeX;
        const y = startY + Math.cos(progress * 2 * Math.PI) * rangeY;
        
        // Update position
        particle.style.left = `${x}%`;
        particle.style.top = `${y}%`;
        
        // Continue animation
        requestAnimationFrame(animate);
      } else {
        // Reset animation
        startTime = null;
        requestAnimationFrame(animate);
      }
    }
    
    // Start animation
    requestAnimationFrame(animate);
  }
  
  // Parallax effect on scroll
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    
    // Only apply parallax when hero section is visible
    if (scrollY <= heroHeight) {
      const yOffset = scrollY * 0.5;
      particlesContainer.style.transform = `translateY(${yOffset}px)`;
    }
  });
}