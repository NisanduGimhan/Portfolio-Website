export function initProjects() {
  const projectsContainer = document.querySelector('.projects-container');
  const filterButtons = document.querySelectorAll('.project-filter-btn');

  if (!projectsContainer) return;

  // Projects dataset with explicit Production vs Academic status & no GitHub links
  const projects = [
    {
      id: 'art-gallery',
      title: 'Art Gallery Platform',
      period: '11/2025 – Present',
      subtitle: 'Online Art Marketplace & Fintech Discovery Platform',
      description: 'This is a global online gallery built for one purpose: to give Sri Lankan art the authenticated, borderless marketplace it has never had. Every artwork carries a signed certificate and an onchain passport. Every collector, wherever they are, buys with confidence. Every artist gets a platform that treats their work and their income seriously.',
      image: 'img/Coconart.png',
      tags: ['NestJS', 'Next.js', 'Elasticsearch', 'BetterAuth', 'PostgreSQL', 'TanStack', 'AWS S3', 'Grafana', 'shadcn/ui'],
      category: 'featured',
      isProduction: true,
      demo: '#'
    },
    {
      id: 'echo-ai',
      title: 'Echo – AI Customer Support Agent',
      period: '09/2025 – 10/2025',
      subtitle: 'Voice Analysis & Agentic RAG Workflows',
      description: 'AI-powered customer support system analyzing voice interactions to extract intent and sentiment. Integrated vector search and semantic retrieval pipelines for automated context-aware support.',
      image: 'img/cho.jpg',
      tags: ['Python', 'LangChain', 'Vector DB', 'Speech Processing', 'Agentic AI', 'RAG'],
      category: 'ai',
      isProduction: true,
      demo: '#'
    },
    {
      id: 'pnyx-survey',
      title: 'PNYX Digital Survey Platform',
      period: '03/2025 – 09/2025',
      subtitle: 'Monetized & Anonymous Survey System',
      description: 'Contributed end-to-end frontend implementation and API integrations for Quick Survey and Anonymous Survey features. Enables respondents to earn rewards and surveyors to gather insights.',
      image: 'img/PNYX.png',
      tags: ['Spring Boot', 'React', 'RTK Query', 'MySQL', 'Figma', 'Docker', 'Swagger'],
      category: 'featured',
      isProduction: true,
      demo: '#'
    },
    {
      id: 'cafe-oasis',
      title: 'Café Oasis E-Commerce Platform',
      period: 'Academic Project',
      subtitle: 'Full-Stack Cafe Ordering & Admin Management',
      description: 'A full-featured cafe e-commerce app with cart functionality, PayHere payment integration, automated email receipts, and a real-time admin management dashboard.',
      image: 'img/cafe.png',
      tags: ['Angular 17', 'Spring Boot', 'Tailwind CSS', 'MySQL', 'PayHere', 'JWT'],
      category: 'fullstack',
      isProduction: false,
      demo: '#'
    },
    {
      id: 'moss-burger',
      title: 'Moss Burger POS & Admin System',
      period: 'Academic Project',
      subtitle: 'Restaurant Management & Order Processing',
      description: 'Restaurant management web system built with layered architecture for order placement, menu item management, customer tracking, and real-time inventory updates.',
      image: 'img/moss.png',
      tags: ['Spring Boot', 'HTML5', 'CSS3', 'JavaScript', 'MySQL', 'Google Guice'],
      category: 'backend',
      isProduction: false,
      demo: '#'
    },
    {
      id: 'library-fx',
      title: 'Library Management System',
      period: 'Academic Project',
      subtitle: 'Layered Desktop App with Hibernate ORM',
      description: 'Standalone library desktop application with layered architecture, Hibernate ORM, JasperReports integration for receipts/reports, and encrypted user auth.',
      image: 'img/library.png',
      tags: ['Java', 'JavaFX', 'Hibernate ORM', 'MySQL', 'JasperReports', 'Jasypt'],
      category: 'backend',
      isProduction: false,
      demo: '#'
    },
    {
      id: 'art-3d',
      title: 'Virtual 3D Art Exhibition',
      period: 'Academic Project',
      subtitle: 'Immersive WebGL Gallery Experience',
      description: 'An interactive virtual art exhibition platform created with Three.js, rendering realistic 3D gallery environments and interactive artwork inspect nodes in the browser.',
      image: 'img/art.png',
      tags: ['Three.js', 'JavaScript', 'HTML5 UI', 'CSS3', 'WebGL'],
      category: 'frontend',
      isProduction: false,
      demo: '#'
    }
  ];

  function generateProjects(filter = 'all') {
    projectsContainer.innerHTML = '';

    const filteredProjects = filter === 'all'
      ? projects
      : projects.filter(p => p.category === filter || (filter === 'featured' && (p.category === 'featured' || p.category === 'ai')));

    filteredProjects.forEach((project, index) => {
      const projectCard = document.createElement('div');
      projectCard.className = 'project-card group hover:border-primary-500/40 transition-all duration-300 transform hover:-translate-y-2';
      projectCard.setAttribute('data-aos', 'fade-up');
      projectCard.setAttribute('data-aos-delay', (index * 80).toString());

      projectCard.innerHTML = `
        <div class="project-img relative overflow-hidden h-52 bg-gray-200 dark:bg-dark-600">
          <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span class="text-xs font-semibold px-3 py-1 bg-primary-500 text-white rounded-full">
              <i class="far fa-calendar-alt mr-1"></i>${project.period}
            </span>
          </div>
        </div>
        <div class="project-content p-6 flex flex-col justify-between flex-grow">
          <div>
            <div class="flex items-center justify-between gap-2 mb-1">
              <h3 class="project-title text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">${project.title}</h3>
            </div>
            <p class="text-xs font-medium text-accent-500 dark:text-accent-400 mb-3">${project.subtitle}</p>
            <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">${project.description}</p>
          </div>
          <div>
            <div class="project-tags flex flex-wrap gap-1.5 mb-5">
              ${project.tags.map(tag => `<span class="px-2.5 py-1 text-xs rounded-md bg-gray-100 dark:bg-dark-600 text-gray-700 dark:text-gray-300 font-medium border border-gray-200 dark:border-dark-500">${tag}</span>`).join('')}
            </div>
            <div class="project-links flex items-center justify-between border-t border-gray-100 dark:border-dark-600 pt-4">
              ${project.isProduction ? `
                <span class="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 border border-accent-500/30">
                  <i class="fas fa-check-circle mr-1.5"></i> Production Level
                </span>
              ` : `
                <span class="inline-flex items-center text-xs font-bold px-3 py-1 rounded-full bg-secondary-500/10 text-secondary-600 dark:text-secondary-300 border border-secondary-500/30">
                  <i class="fas fa-graduation-cap mr-1.5"></i> Academic Project
                </span>
              `}
              
              ${project.demo && project.demo !== '#' ? `
                <a href="${project.demo}" class="inline-flex items-center text-sm font-semibold text-primary-500 hover:text-primary-600" target="_blank">
                  <i class="fas fa-external-link-alt mr-1.5"></i> View Details
                </a>
              ` : ''}
            </div>
          </div>
        </div>
      `;

      projectsContainer.appendChild(projectCard);
    });
  }

  generateProjects();

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      generateProjects(filter);
    });
  });
}