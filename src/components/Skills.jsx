
const skillGroups = [
  {
    number: "01",
    title: "Programming Languages",
    description: "Languages I use to develop logic and solve problems.",
    skills: ["Python", "C", "C++", "JavaScript"],
    icon: "⌘",
  },
  {
    number: "02",
    title: "Frontend Development",
    description: "Building responsive and interactive web experiences.",
    skills: ["HTML5", "CSS3", "JavaScript"],
    icon: "◈",
  },
  {
    number: "03",
    title: "Backend & Database",
    description: "Working with server-side development and data.",
    skills: ["Node.js", "SQL"],
    icon: "⌘",
  },
  {
    number: "04",
    title: "AI & Emerging Tech",
    description: "Exploring intelligent applications and modern AI tools.",
    skills: ["AI / LLM APIs", "Generative AI"],
    icon: "✳",
  },
  {
    number: "05",
    title: "Tools & Platforms",
    description: "Tools that support development and collaboration.",
    skills: ["Git", "GitHub", "Google Cloud"],
    icon: "⚙",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <div className="section-heading">
          <span className="section-label">02 / SKILLS</span>
          <h2>
            Technologies I <span>work with.</span>
          </h2>
          <p>
            A growing toolkit of technologies I use to build,
            experiment, and bring ideas to life.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span className="skill-number">{group.number}</span>
                <span className="skill-icon">{group.icon}</span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-bottom">
          <span className="skills-status-dot"></span>
          <p>
            Always learning. Always building. Always exploring.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;
