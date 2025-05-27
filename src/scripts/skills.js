export function initSkills() {
  const skillsContainer = document.querySelector("#skills .grid");

  // Skills data
  const skills = [
    {
      name: "HTML",
      icon: "fab fa-html5",
      color: "#e34f26",
      level: 90,
    },
    {
      name: "CSS",
      icon: "fab fa-css3-alt",
      color: "#1572b6",
      level: 85,
    },
    {
      name: "JavaScript",
      icon: "fab fa-js",
      color: "#f7df1e",
      level: 70,
    },
    // {
    //   name: "React",
    //   icon: "fab fa-react",
    //   color: "#61dafb",
    //   level: 75,
    // },
    {
      name: "Node.js",
      icon: "fab fa-node-js",
      color: "#339933",
      level: 50,
    },
    
    {
      name: "Java",
      icon: "fab fa-java",
      color: "#007396",
      level: 70,
    },
    {
      name: "Spring Boot",
      icon: "fas fa-leaf",
      color: "#6db33f",
      level: 55,
    },
    {
      name: "MySQL",
      icon: "fas fa-database",
      color: "#4479a1",
      level: 70,
    },
    {
      name: "MongoDB",
      icon: "fas fa-database",
      color: "#47a248",
      level: 50,
    },
    {
      name: "Git",
      icon: "fab fa-git-alt",
      color: "#f05032",
      level: 50,
    },
    {
      name: "Docker",
      icon: "fab fa-docker",
      color: "#2496ed",
      level: 40,
    },
  ];

  // Generate skill cards
  skills.forEach((skill) => {
    const skillCard = document.createElement("div");
    skillCard.className = "skill-card";
    skillCard.setAttribute("data-aos", "fade-up");

    const progressCircle = createProgressCircle(skill.level, skill.color);

    skillCard.innerHTML = `
      <i class="${skill.icon} skill-icon" style="color: ${skill.color}"></i>
      <h3 class="text-lg font-semibold mb-2">${skill.name}</h3>
      <div class="progress-container">
        ${progressCircle}
      </div>
    `;

    skillsContainer.appendChild(skillCard);

    // Animate progress circle on scroll
    setTimeout(() => {
      const circle = skillCard.querySelector("circle:last-child");
      const circumference = 2 * Math.PI * 40;
      const offset = circumference - (skill.level / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    }, 500);
  });
}

// Create SVG progress circle
function createProgressCircle(percentage, color) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return `
    <svg width="100" height="100" viewBox="0 0 100 100" class="mt-2">
      <circle cx="50" cy="50" r="${radius}" fill="none" stroke="#e6e6e6" stroke-width="8" />
      <circle 
        cx="50" 
        cy="50" 
        r="${radius}" 
        fill="none" 
        stroke="${color}" 
        stroke-width="8" 
        stroke-dasharray="${circumference}" 
        stroke-dashoffset="${circumference}"
        transform="rotate(-90 50 50)" 
        style="transition: stroke-dashoffset 1s ease-in-out"
      />
      <text x="50" y="55" text-anchor="middle" font-size="16" font-weight="bold" fill="currentColor">${percentage}%</text>
    </svg>
  `;
}
