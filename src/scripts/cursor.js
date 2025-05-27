export function initCustomCursor() {
  // Only initialize on desktop devices
  if (window.innerWidth <= 768) return;
  
  // Create cursor element
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  
  // Update cursor position
  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });
  
  // Add hover effect to interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea');
  
  interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
    });
    
    element.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
    });
  });
  
  // Hide cursor when mouse leaves the window
  document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
  });
  
  // Show cursor when mouse enters the window
  document.addEventListener('mouseenter', () => {
    cursor.style.display = 'block';
  });
}