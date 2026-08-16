export function initSkills() {
  const skillsContainer = document.querySelector("#skills-grid");
  const filterButtons = document.querySelectorAll(".skill-filter-btn");

  if (!skillsContainer) return;

  // Technical Competencies data without percentage metrics
  const skills = [
    // Backend & AI
    { name: "Microservices Architecture", icon: "fas fa-cubes", category: "backend" },
    { name: "Spring Boot", icon: "fas fa-leaf", category: "backend" },
    { name: "NestJS", icon: "fab fa-node-js", category: "backend" },
    { name: "Java", icon: "fab fa-java", category: "backend" },
    { name: "TypeScript", icon: "fas fa-code", category: "backend" },
    { name: "Python / LangChain", icon: "fab fa-python", category: "ai" },
    { name: "Vector RAG & AI Workflows", icon: "fas fa-brain", category: "ai" },

    // Databases & Search
    { name: "PostgreSQL", icon: "fas fa-database", category: "database" },
    { name: "MySQL", icon: "fas fa-database", category: "database" },
    { name: "Elasticsearch", icon: "fas fa-search", category: "database" },
    { name: "Vector Search", icon: "fas fa-network-wired", category: "database" },

    // Cloud, DevOps & Observability
    { name: "Docker", icon: "fab fa-docker", category: "devops" },
    { name: "AWS (S3/EC2)", icon: "fab fa-aws", category: "devops" },
    { name: "GitOps & CI/CD", icon: "fas fa-sync-alt", category: "devops" },
    { name: "OpenTelemetry", icon: "fas fa-chart-line", category: "devops" },
    { name: "Prometheus & Grafana", icon: "fas fa-tachometer-alt", category: "devops" },
    { name: "Git & Version Control", icon: "fab fa-git-alt", category: "devops" },

    // Frontend & UI
    { name: "React", icon: "fab fa-react", category: "frontend" },
    { name: "Next.js", icon: "fas fa-layer-group", category: "frontend" },
    { name: "Angular 17", icon: "fab fa-angular", category: "frontend" },
    { name: "Tailwind CSS & Shadcn", icon: "fab fa-css3-alt", category: "frontend" },
    { name: "RTK Query", icon: "fas fa-project-diagram", category: "frontend" },
    { name: "Figma UI/UX", icon: "fab fa-figma", category: "frontend" }
  ];

  function renderSkills(category = "all") {
    skillsContainer.innerHTML = "";

    const filteredSkills = category === "all" 
      ? skills 
      : skills.filter(s => s.category === category);

    filteredSkills.forEach((skill, index) => {
      const skillCard = document.createElement("div");
      skillCard.className = "skill-card group hover:border-primary-500/50 transition-all duration-300 transform hover:-translate-y-2 shadow-sm hover:shadow-lg p-5 rounded-2xl bg-white dark:bg-dark-700 border border-gray-100 dark:border-dark-600 flex flex-col items-center justify-center text-center";
      skillCard.setAttribute("data-aos", "fade-up");
      skillCard.setAttribute("data-aos-delay", (index * 30).toString());

      skillCard.innerHTML = `
        <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 bg-gray-50 dark:bg-dark-600/80 group-hover:scale-110 transition-transform text-gray-800 dark:text-gray-100 shadow-sm border border-gray-100 dark:border-dark-500">
          <i class="${skill.icon} text-2xl"></i>
        </div>
        <h3 class="text-sm font-bold text-gray-800 dark:text-gray-200 leading-snug">${skill.name}</h3>
      `;

      skillsContainer.appendChild(skillCard);
    });
  }

  renderSkills();

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const category = btn.getAttribute("data-skill-filter");
      renderSkills(category);
    });
  });
}
