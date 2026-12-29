
function Contact() {
  const email = "swapniladlinge07@gmail.com";

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <span className="section-label">
          05 / GET IN TOUCH
        </span>

        <div className="contact-heading">
          <h2>
            Have an idea?
            <br />
            <span>Let's build something great.</span>
          </h2>

          <p>
            I'm always open to discussing new opportunities,
            innovative projects, collaborations, and meaningful
            conversations around technology.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-info">
            <span className="contact-tag">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>Let's start a conversation.</h3>

            <p>
              Whether it's an internship opportunity, a project,
              or just a tech discussion, feel free to reach out.
            </p>

            <a
              href={`mailto:${email}`}
              className="contact-email"
            >
              {email} ↗
            </a>
          </div>

          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/swapnil-adlinge"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span>↗</span>
            </a>

            <a
              href="https://github.com/swapnil395"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <span>↗</span>
            </a>

            <a href={`mailto:${email}`}>
              Send an Email <span>↗</span>
            </a>
          </div>
        </div>

        <div className="contact-footer">
          <span>OPEN TO OPPORTUNITIES</span>
          <span>Let's connect and create something meaningful.</span>
        </div>
      </div>
    </section>
  );
}

export default Contact;
