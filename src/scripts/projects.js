export function initProjects() {
  const projectsContainer = document.querySelector('.projects-container');
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  
  // Projects data
  const projects = [
    {
      title: 'Café Oasis',
      description: 'A full-featured e-commerce platform with product catalog, cart, and checkout functionality.',
      image: 'img/cafe.png',
      tags: ['Angular', 'Tailwind CSS','Spring Boot', 'MySQL', 'PayHere','JWT'],
      category: 'fullstack',
      github: 'https://github.com/NisanduGimhan/cafe-oasis-Backend',
      demo: '#'
    },
    {
      title: 'Moss Burger',
      description: 'Irestaurant management system with basic CRUD operations for menu items, customers and orders.',
      image: 'img/moss.png',
      tags: ['HTML', 'CSS', 'JavaScript','Spring Boot','MySQL','Google Guice'],
      category: 'fullstack',
      github: 'https://github.com/NisanduGimhan/mosburger_frontend',
      demo: '#'
    },
    {
      title: 'Library Managment system ',
      description: 'Built a standalone library system with layered architecture and Hibernate ORM.',
      image: 'img/library.png',
      tags: ['Java', 'JavaFX', 'MySQL', 'CSS','JasperReports','Jasypt','AnimateFX','Hibernate'],
      category: 'backend',
      github: 'https://github.com/NisanduGimhan/LibraryFx',
      demo: '#'
    },
    {
      title: 'Virtual 3D Art Exhibition - Art Gallery',
      description: 'Created an immersive virtual art exhibition experience, allowing users to explore artworks in realistic 3D environments.',
      image: 'img/art.png',
      tags: ['Three.js', 'JavaScript', 'HTML UI','CSS'],
      category: 'frontend',
      github: 'https://github.com/NisanduGimhan/3D_Art_Exhibitionn',
      demo: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio website showcasing projects and skills using modern web technologies.',
      image: 'img/cv.png',
      tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      category: 'frontend',
      github: '#',
      demo: '#'
    },
    {
      title: 'Data Analysis Tool',
      description: 'A backend service for data processing and analysis with visualization endpoints.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      tags: ['hon', 'Flask', 'Pandas', 'NumPy'],
      category: 'backend',
      github: '#',
      demo: '#'
    }
  ];
  
  // Generate project cards
  function generateProjects(filter = 'all') {
    // Clear existing projects
    projectsContainer.innerHTML = '';
    
    // Filter projects
    const filteredProjects = filter === 'all' 
      ? projects 
      : projects.filter(project => project.category === filter);
    
    // Create project cards
    filteredProjects.forEach((project, index) => {
      const projectCard = document.createElement('div');
      projectCard.className = 'project-card';
      projectCard.setAttribute('data-aos', 'fade-up');
      projectCard.setAttribute('data-aos-delay', (index * 100).toString());
      
      projectCard.innerHTML = `
        <div class="project-img">
          <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover">
        </div>
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="text-gray-600 dark:text-gray-300">${project.description}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.github}" class="project-link" target="_blank">
              <i class="fab fa-github mr-2"></i> View Code
            </a>
            <a href="${project.demo}" class="project-link" target="_blank">
              <i class="fas fa-external-link-alt mr-2"></i> Live Demo
            </a>
          </div>
        </div>
      `;
      
      projectsContainer.appendChild(projectCard);
    });
  }
  
  // Initialize projects
  generateProjects();
  
  // Handle filter buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      button.classList.add('active');
      
      // Get filter value
      const filter = button.getAttribute('data-filter');
      
      // Generate filtered projects
      generateProjects(filter);
    });
  });
}