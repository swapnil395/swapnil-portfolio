
const projects = [
  {
    number: "01",
    category: "AI / RESEARCH",
    icon: "🛡️",
    title: "PhishGuard AI",
    description:
      "An AI-assisted phishing message detection project designed to identify potentially unsafe messages and help users recognize suspicious communication.",
    technologies: ["Python", "Groq API", "JavaScript", "AI"],
    image: "/images/projects/phishguard-ai.png",
    imageAlt: "PhishGuard AI application screenshot",
    github: "https://github.com/swapnil395/PhishGuard-AI",
    status: "REPOSITORY AVAILABLE",
  },
  {
    number: "02",
    category: "WEB DEVELOPMENT",
    icon: "🌤️",
    title: "Weather Forecasting System",
    description:
      "A responsive weather application that uses weather API data to present current conditions and forecast information in a simple interface.",
    technologies: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
    image: "/images/projects/weather-app.png",
    imageAlt: "Weather Forecasting System screenshot",
    github:
      "https://github.com/swapnil395/Weather-Forecasting-System",
    status: "REPOSITORY AVAILABLE",
  },
  {
    number: "03",
    category: "AI / FULL-STACK WEB APP",
    icon: "🎓",
    title: "CampusAI – Lost & Found Portal",
    description:
      "An AI-assisted campus lost and found management platform that helps students report misplaced belongings, discover potential matches, submit ownership claims, and track claim status through an administrative verification workflow.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "SQL",
      "Hatchable AI",
      "Email OTP",
    ],
    image: "/images/projects/campusai.png",
    imageAlt: "CampusAI Lost and Found Portal screenshot",
    github:
      "https://github.com/swapnil395/CampusAI-Lost-and-Found-Portal",
    status: "REPOSITORY AVAILABLE",
  },
  {
    number: "04",
    category: "INTERACTIVE WEB APP",
    icon: "🧩",
    title: "Riddle Game",
    description:
      "An interactive browser-based riddle game created to make logical thinking and problem-solving more engaging.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: null,
    imageAlt: "",
    github: null,
    status: "",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="section-heading">
          <span className="section-label">04 / SELECTED WORK</span>
          <h2>
            Projects that bring
            <span> ideas to life.</span>
          </h2>
          <p>
            A selection of projects where I explore technology,
            solve problems, and turn ideas into practical experiences.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-image"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="project-placeholder">
                    <span className="placeholder-icon">
                      {project.icon}
                    </span>
                    <span className="placeholder-title">
                      {project.title}
                    </span>
                  </div>
                )}

                <span className="preview-caption">
                  PROJECT PREVIEW
                </span>
              </div>

              <div className="project-content">
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-title-row">
                  <span className="project-icon">
                    {project.icon}
                  </span>

                  <h3>{project.title}</h3>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span className="tech-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.status && (
                  <span
                    className={`project-status ${
                      project.github ? "available" : "coming-soon"
                    }`}
                  >
                    {project.status}
                  </span>
                )}

                <div className="project-actions">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Explore on GitHub <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
