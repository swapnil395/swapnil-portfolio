
import "./Leadership.css";

const experiences = [
  {
    number: "01",
    role: "Operation Director",
    organization: "TEDxPCU 2026",
    period: "2026",
    category: "Event Leadership",
    description:
      "Contributed to planning, coordinating, and managing event operations for TEDxPCU, helping bring ideas and people together."
  },
  {
    number: "02",
    role: "Managing Director",
    organization: "Tech-neon",
    period: "Techfest",
    category: "Leadership",
    description:
      "Contributed to managing the technology festival and coordinating activities, teams, and event execution."
  },
  {
    number: "03",
    role: "Technical Lead",
    organization: "IM3 Conference",
    period: "2026",
    category: "Technical Leadership",
    description:
      "Supported technical coordination and execution for conference-related activities."
  },
  {
    number: "04",
    role: "Organiser",
    organization: "GDG on Campus, PCU",
    period: "Ongoing",
    category: "Community",
    description:
      "Participate in campus technology community activities and help support learning and collaboration."
  },
  {
    number: "05",
    role: "Event Co-Lead",
    organization: "ANANTAM 2027",
    period: "2027",
    category: "Event Management",
    description:
      "Contribute to event planning, coordination, and team collaboration for the university's cultural activities."
  },
  {
    number: "06",
    role: "Vice President",
    organization: "University Clubs",
    period: "University",
    category: "Leadership",
    description:
      "Contribute to student club coordination, collaboration, and campus engagement."
  },
  {
    number: "07",
    role: "Core Committee",
    organization: "ANANTAM 2026",
    period: "2026",
    category: "Event Management",
    description:
      "Contributed as a core committee member in organizing and coordinating university cultural activities."
  }
];

function Leadership() {
  return (
    <section className="leadership-section" id="leadership">
      <div className="leadership-container">

        <div className="leadership-heading">
          <span className="section-label">03 / LEADERSHIP & EXPERIENCE</span>

          <h2>
            Beyond code.
            <span> Leading with purpose.</span>
          </h2>

          <p>
            Experiences that have shaped my leadership, teamwork,
            communication, and event management skills.
          </p>
        </div>

        <div className="leadership-grid">
          {experiences.map((item) => (
            <article className="leadership-card" key={item.number}>
              <div className="leadership-card-top">
                <span className="experience-number">{item.number}</span>
                <span className="experience-category">{item.category}</span>
              </div>

              <div className="experience-content">
                <span className="experience-period">{item.period}</span>

                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>

                <p>{item.description}</p>
              </div>

              <div className="experience-footer">
                <span>Leadership & Growth</span>
                <span className="experience-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Leadership;
