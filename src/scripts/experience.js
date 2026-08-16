export function initExperience() {
  const experienceContainer = document.getElementById('experience-container');
  if (!experienceContainer) return;

  const experiences = [
    {
      role: "Associate Software Engineer",
      company: "Helixz Solutions (Pvt) Ltd",
      location: "Colombo, Sri Lanka",
      period: "06/2025 – Present",
      isCurrent: true,
      summary: "Spearheading backend microservices architecture, agentic AI workflows, vector RAG pipelines, cloud deployment, and system reliability across high performance enterprise systems.",
      highlights: [
        {
          title: "Backend & Microservices",
          icon: "fas fa-server",
          color: "text-primary-500",
          desc: "Engineered secure, distributed Spring Boot and NestJS microservices that process multi party payouts with 100% data consistency across high performance enterprise systems."
        },
        {
          title: "AI & Intelligent Systems",
          icon: "fas fa-brain",
          color: "text-accent-500",
          desc: "Built production ready LangChain and LangGraph agentic AI workflows, improving semantic retrieval accuracy via specialized vector RAG pipelines."
        },
        {
          title: "Cloud & DevOps",
          icon: "fas fa-cloud",
          color: "text-primary-400",
          desc: "Architected and deployed containerized workloads across multi-node clusters using Docker and AWS, establishing highly automated GitOps CI/CD pipelines."
        },
        {
          title: "Search & Data Engineering",
          icon: "fas fa-database",
          color: "text-accent-600",
          desc: "Optimized PostgreSQL, Elasticsearch, and vector search indexing pipelines, reducing high volume data retrieval times down to sub second thresholds."
        },
        {
          title: "System Reliability",
          icon: "fas fa-shield-alt",
          color: "text-primary-600",
          desc: "Spearheaded zero trust observability architectures integrating OpenTelemetry, Prometheus, and Grafana to achieve real time distributed tracking across live cloud."
        }
      ],
      technologies: [
        "Spring Boot", "NestJS", "LangChain", "LangGraph", "Vector RAG",
        "PostgreSQL", "Elasticsearch", "Docker", "AWS", "GitOps",
        "OpenTelemetry", "Prometheus", "Grafana"
      ]
    }
  ];

  experienceContainer.innerHTML = experiences.map((exp, index) => `
    <div class="relative pl-6 md:pl-10 border-l-2 border-primary-500/40 dark:border-primary-400/40" data-aos="fade-up">
      <!-- Dot indicator -->
      <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary-500 shadow-lg shadow-primary-500/50 flex items-center justify-center">
        <span class="w-2 h-2 rounded-full bg-white animate-ping"></span>
      </div>

      <!-- Experience Header Card -->
      <div class="bg-white dark:bg-dark-700 p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-dark-600 transition-all duration-300 hover:shadow-2xl hover:border-primary-500/30">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div class="flex items-center gap-3 flex-wrap">
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white">${exp.role}</h3>
              <span class="px-3 py-1 text-xs font-semibold rounded-full bg-accent-100 dark:bg-accent-950/50 text-accent-600 dark:text-accent-400 border border-accent-300/40">
                ${exp.isCurrent ? 'Present Role' : exp.period}
              </span>
            </div>
            <p class="text-lg font-medium text-primary-500 dark:text-primary-400 mt-1">
              <i class="fas fa-building mr-2"></i>${exp.company}
              <span class="text-gray-400 dark:text-gray-500 text-sm ml-2 font-normal"><i class="fas fa-map-marker-alt mr-1"></i>${exp.location}</span>
            </p>
          </div>
          <span class="inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold bg-gray-100 dark:bg-dark-600 text-secondary-600 dark:text-secondary-300">
            <i class="far fa-calendar-alt mr-2 text-primary-500"></i>${exp.period}
          </span>
        </div>

        <p class="text-gray-600 dark:text-gray-300 mb-6 text-base leading-relaxed">
          ${exp.summary}
        </p>

        <!-- Highlights Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          ${exp.highlights.map(h => `
            <div class="p-4 rounded-xl bg-gray-50 dark:bg-dark-600/70 border border-gray-100 dark:border-dark-500 hover:border-primary-500/40 transition-all duration-300 hover:-translate-y-1">
              <div class="flex items-center gap-3 mb-2">
                <div class="w-9 h-9 rounded-lg bg-white dark:bg-dark-700 shadow-sm flex items-center justify-center ${h.color}">
                  <i class="${h.icon} text-lg"></i>
                </div>
                <h4 class="font-bold text-gray-800 dark:text-gray-100 text-sm">${h.title}</h4>
              </div>
              <p class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">${h.desc}</p>
            </div>
          `).join('')}
        </div>

        <!-- Tech Stack Badges -->
        <div>
          <h4 class="text-xs font-bold uppercase tracking-wider text-secondary-500 dark:text-secondary-400 mb-3">Core Technical Stack</h4>
          <div class="flex flex-wrap gap-2">
            ${exp.technologies.map(tech => `
              <span class="px-3 py-1 text-xs font-medium rounded-lg bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-300 border border-primary-200/50 dark:border-primary-800/40">
                ${tech}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}
